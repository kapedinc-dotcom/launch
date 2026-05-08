import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { prisma } from "../prisma";
import { auth } from "../auth";
import { CreateBadgeSchema, UpdateBadgeSchema, UpdateBadgeWallStyleSchema, ReorderBadgesSchema } from "../types";

const badgesRouter = new Hono<{
  Variables: {
    user: typeof auth.$Infer.Session.user | null;
    session: typeof auth.$Infer.Session.session | null;
  };
}>();

// GET /api/badges/public/:userId - public badge data (no auth required)
badgesRouter.get("/public/:userId", async (c) => {
  c.header("Access-Control-Allow-Origin", "*");
  const { userId } = c.req.param();

  const badges = await prisma.badge.findMany({
    where: { userId, isHidden: false },
    orderBy: { displayOrder: "asc" },
  });

  return c.json({
    data: badges.map((b) => ({
      ...b,
      createdAt: b.createdAt.toISOString(),
      updatedAt: b.updatedAt.toISOString(),
    })),
  });
});

// GET /api/badges/widget/:userId - JavaScript widget (no auth required)
badgesRouter.get("/widget/:userId", async (c) => {
  c.header("Access-Control-Allow-Origin", "*");
  c.header("Content-Type", "application/javascript");

  const { userId } = c.req.param();
  const origin = new URL(c.req.url).origin;

  // Get user's style preferences
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { badgeWallStyle: true, badgeWallHeaderStyle: true },
  });

  const wallStyle = user?.badgeWallStyle || "grid";
  const headerStyle = user?.badgeWallHeaderStyle || "simple";

  // Style configurations for different wall styles
  const wallStyles: Record<string, string> = {
    grid: "display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:16px;",
    list: "display:flex;flex-direction:column;gap:12px;",
    compact: "display:flex;flex-wrap:wrap;gap:8px;",
    masonry: "columns:3;column-gap:16px;",
  };

  // Badge item styles for different wall styles
  const badgeItemStyles: Record<string, string> = {
    grid: "display:flex;flex-direction:column;align-items:center;justify-content:center;padding:12px;background:#f9fafb;border-radius:8px;border:1px solid #e5e7eb;",
    list: "display:flex;align-items:center;gap:12px;padding:12px;background:#f9fafb;border-radius:8px;border:1px solid #e5e7eb;",
    compact: "display:inline-flex;align-items:center;padding:6px 10px;background:#f9fafb;border-radius:6px;border:1px solid #e5e7eb;",
    masonry: "break-inside:avoid;margin-bottom:16px;padding:12px;background:#f9fafb;border-radius:8px;border:1px solid #e5e7eb;",
  };

  // Header styles
  const headerStyles: Record<string, string> = {
    simple: "font-size:18px;font-weight:600;color:#111827;margin-bottom:16px;font-family:system-ui,-apple-system,sans-serif;",
    gradient: "font-size:20px;font-weight:700;background:linear-gradient(90deg,#6366f1,#8b5cf6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:16px;font-family:system-ui,-apple-system,sans-serif;",
    minimal: "font-size:14px;font-weight:500;color:#6b7280;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:12px;font-family:system-ui,-apple-system,sans-serif;",
    bold: "font-size:24px;font-weight:800;color:#111827;margin-bottom:20px;font-family:system-ui,-apple-system,sans-serif;",
  };

  const containerStyle = wallStyles[wallStyle] || wallStyles.grid;
  const itemStyle = badgeItemStyles[wallStyle] || badgeItemStyles.grid;
  const hStyle = headerStyles[headerStyle] || headerStyles.simple;

  const js = `(function(){
var s=document.currentScript;
var wrapper=document.createElement("div");
wrapper.style.cssText="width:100%;";
var header=document.createElement("div");
header.textContent="Badges";
header.style.cssText="${hStyle}";
wrapper.appendChild(header);
var c=document.createElement("div");
c.style.cssText="${containerStyle}";
wrapper.appendChild(c);
s.parentNode.insertBefore(wrapper,s);
fetch("https://startup.tavalabs.app/api/badges/public/${userId}").then(function(r){return r.json()}).then(function(res){
if(!res.data||res.data.length===0){
var empty=document.createElement("div");
empty.textContent="No badges yet";
empty.style.cssText="color:#9ca3af;font-style:italic;";
c.appendChild(empty);
return;
}
res.data.forEach(function(b){
var item=document.createElement("div");
item.style.cssText="${itemStyle}";
var el;
if(b.badgeHtml){
var t=document.createElement("div");
t.innerHTML=b.badgeHtml;
el=t.firstChild;
}else if(b.badgeImageUrl){
var img=document.createElement("img");
img.src=b.badgeImageUrl;
img.alt=b.name;
img.style.height="40px";
if(b.websiteUrl){
var a=document.createElement("a");
a.href=b.websiteUrl;
a.target="_blank";
a.appendChild(img);
el=a;
}else{
el=img;
}
}else{
var sp=document.createElement("span");
sp.textContent=b.name;
sp.style.cssText="font-weight:500;color:#374151;";
el=sp;
}
if(el)item.appendChild(el);
c.appendChild(item);
});
});
})();`;

  return c.body(js);
});

// GET /api/badges - get user's badges
badgesRouter.get("/", async (c) => {
  const user = c.get("user");
  if (!user) return c.json({ error: { message: "Unauthorized" } }, 401);

  const badges = await prisma.badge.findMany({
    where: { userId: user.id },
    orderBy: { displayOrder: "asc" },
  });

  return c.json({
    data: badges.map((b) => ({
      ...b,
      createdAt: b.createdAt.toISOString(),
      updatedAt: b.updatedAt.toISOString(),
    })),
  });
});

// POST /api/badges - create badge
badgesRouter.post("/", zValidator("json", CreateBadgeSchema), async (c) => {
  const user = c.get("user");
  if (!user) return c.json({ error: { message: "Unauthorized" } }, 401);

  const body = c.req.valid("json");

  const count = await prisma.badge.count({ where: { userId: user.id } });

  const badge = await prisma.badge.create({
    data: {
      userId: user.id,
      name: body.name,
      badgeImageUrl: body.badgeImageUrl ?? null,
      badgeHtml: body.badgeHtml ?? null,
      websiteUrl: body.websiteUrl ?? null,
      displayOrder: count,
    },
  });

  return c.json({
    data: {
      ...badge,
      createdAt: badge.createdAt.toISOString(),
      updatedAt: badge.updatedAt.toISOString(),
    },
  });
});

// GET /api/badges/style - get user's badge wall style preferences
badgesRouter.get("/style", async (c) => {
  const user = c.get("user");
  if (!user) return c.json({ error: { message: "Unauthorized" } }, 401);

  const userData = await prisma.user.findUnique({
    where: { id: user.id },
    select: { badgeWallStyle: true, badgeWallHeaderStyle: true },
  });

  return c.json({
    data: {
      wallStyle: userData?.badgeWallStyle || "grid",
      headerStyle: userData?.badgeWallHeaderStyle || "simple",
    },
  });
});

// PUT /api/badges/style - update user's badge wall style preferences
badgesRouter.put("/style", zValidator("json", UpdateBadgeWallStyleSchema), async (c) => {
  const user = c.get("user");
  if (!user) return c.json({ error: { message: "Unauthorized" } }, 401);

  const body = c.req.valid("json");

  const updateData: { badgeWallStyle?: string; badgeWallHeaderStyle?: string } = {};
  if (body.wallStyle) updateData.badgeWallStyle = body.wallStyle;
  if (body.headerStyle) updateData.badgeWallHeaderStyle = body.headerStyle;

  const userData = await prisma.user.update({
    where: { id: user.id },
    data: updateData,
    select: { badgeWallStyle: true, badgeWallHeaderStyle: true },
  });

  return c.json({
    data: {
      wallStyle: userData.badgeWallStyle,
      headerStyle: userData.badgeWallHeaderStyle,
    },
  });
});

// PUT /api/badges/reorder - batch update displayOrder for multiple badges
badgesRouter.put("/reorder", zValidator("json", ReorderBadgesSchema), async (c) => {
  const user = c.get("user");
  if (!user) return c.json({ error: { message: "Unauthorized" } }, 401);

  const { badges } = c.req.valid("json");

  // Update all badges in a transaction
  await prisma.$transaction(
    badges.map((b) =>
      prisma.badge.updateMany({
        where: { id: b.id, userId: user.id },
        data: { displayOrder: b.displayOrder },
      })
    )
  );

  // Return updated badges
  const updatedBadges = await prisma.badge.findMany({
    where: { userId: user.id },
    orderBy: { displayOrder: "asc" },
  });

  return c.json({
    data: updatedBadges.map((b) => ({
      ...b,
      createdAt: b.createdAt.toISOString(),
      updatedAt: b.updatedAt.toISOString(),
    })),
  });
});

// PUT /api/badges/:id - update badge
badgesRouter.put("/:id", zValidator("json", UpdateBadgeSchema), async (c) => {
  const user = c.get("user");
  if (!user) return c.json({ error: { message: "Unauthorized" } }, 401);

  const { id } = c.req.param();
  const body = c.req.valid("json");

  const badge = await prisma.badge.update({
    where: { id, userId: user.id },
    data: body,
  });

  return c.json({
    data: {
      ...badge,
      createdAt: badge.createdAt.toISOString(),
      updatedAt: badge.updatedAt.toISOString(),
    },
  });
});

// DELETE /api/badges/:id - delete badge
badgesRouter.delete("/:id", async (c) => {
  const user = c.get("user");
  if (!user) return c.json({ error: { message: "Unauthorized" } }, 401);

  const { id } = c.req.param();

  await prisma.badge.delete({ where: { id, userId: user.id } });

  return c.body(null, 204);
});

export { badgesRouter };
