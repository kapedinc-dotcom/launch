import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { prisma } from "../prisma";
import { auth } from "../auth";
import { UpdateStatusSchema } from "../types";

const directoriesRouter = new Hono<{
  Variables: {
    user: typeof auth.$Infer.Session.user | null;
    session: typeof auth.$Infer.Session.session | null;
  };
}>();

// GET /api/directories - get all directories with user status
directoriesRouter.get("/", async (c) => {
  const user = c.get("user");
  if (!user) return c.json({ error: { message: "Unauthorized" } }, 401);

  const directories = await prisma.directory.findMany({
    orderBy: { name: "asc" },
    include: {
      userDirectories: {
        where: { userId: user.id },
      },
    },
  });

  const data = directories.map((dir) => ({
    ...dir,
    createdAt: dir.createdAt.toISOString(),
    updatedAt: dir.updatedAt.toISOString(),
    userDirectory: dir.userDirectories[0]
      ? {
          ...dir.userDirectories[0],
          createdAt: dir.userDirectories[0].createdAt.toISOString(),
          updatedAt: dir.userDirectories[0].updatedAt.toISOString(),
          submittedAt: dir.userDirectories[0].submittedAt?.toISOString() ?? null,
          listedAt: dir.userDirectories[0].listedAt?.toISOString() ?? null,
        }
      : null,
  }));

  return c.json({ data });
});

// PATCH /api/directories/:id/status - update user's status for a directory
directoriesRouter.patch(
  "/:id/status",
  zValidator("json", UpdateStatusSchema),
  async (c) => {
    const user = c.get("user");
    if (!user) return c.json({ error: { message: "Unauthorized" } }, 401);

    const { id } = c.req.param();
    const { status, notes } = c.req.valid("json");

    const now = new Date();
    const updateData: any = {
      status,
      notes: notes ?? null,
      updatedAt: now,
    };

    if (status === "submitted" || status === "pending") {
      updateData.submittedAt = now;
    }
    if (status === "listed") {
      updateData.listedAt = now;
    }

    const userDirectory = await prisma.userDirectory.upsert({
      where: {
        userId_directoryId: {
          userId: user.id,
          directoryId: id,
        },
      },
      update: updateData,
      create: {
        userId: user.id,
        directoryId: id,
        status,
        notes: notes ?? null,
        submittedAt: status === "submitted" || status === "pending" ? now : null,
        listedAt: status === "listed" ? now : null,
      },
    });

    return c.json({
      data: {
        ...userDirectory,
        createdAt: userDirectory.createdAt.toISOString(),
        updatedAt: userDirectory.updatedAt.toISOString(),
        submittedAt: userDirectory.submittedAt?.toISOString() ?? null,
        listedAt: userDirectory.listedAt?.toISOString() ?? null,
      },
    });
  }
);

export { directoriesRouter };
