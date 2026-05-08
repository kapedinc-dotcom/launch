import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ChevronDown, Menu, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const productLinks = [
  { href: "/features/directory-tracker", label: "Directory Tracker" },
  { href: "/features/badge-wall", label: "Badge Wall" },
];

export function PublicNav() {
  const location = useLocation();
  const isProductActive = productLinks.some((link) => location.pathname === link.href);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.png" alt="Executive Horizon" className="h-12 w-auto" />
        </Link>

        <div className="hidden md:flex items-center gap-1">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className={cn(
                  "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1 outline-none",
                  isProductActive
                    ? "text-[#3547D9] bg-[#EEF0FD]"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                )}
              >
                Products
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="min-w-[180px]">
              {productLinks.map((link) => (
                <DropdownMenuItem key={link.href} asChild>
                  <Link
                    to={link.href}
                    className={cn(
                      "w-full cursor-pointer",
                      location.pathname === link.href && "text-[#3547D9] font-medium"
                    )}
                  >
                    {link.label}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors hidden md:block">
            Sign In
          </Link>
          <Link to="/login">
            <Button className="bg-[#3547D9] hover:bg-[#2d3db8] text-white rounded-lg h-8 px-4 text-sm font-medium shadow-sm">
              Get Started
            </Button>
          </Link>
          <button
            className="md:hidden flex items-center justify-center w-8 h-8 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="md:hidden border-t border-gray-100 bg-white/95 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-6 py-3 flex flex-col">
            {productLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "py-2.5 text-sm font-medium transition-colors",
                  location.pathname === link.href
                    ? "text-[#3547D9]"
                    : "text-gray-700 hover:text-gray-900"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="my-2 border-t border-gray-100" />
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="py-2.5 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      ) : null}
    </nav>
  );
}
