import { NavLink, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { PenSquare, Bookmark, LogOut, User, LayoutList, Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const navPillClass = ({ isActive }: { isActive: boolean }) =>
  cn("rounded-full px-4 py-2 text-sm font-semibold transition-colors", isActive ? "bg-ink text-background" : "text-ink-soft hover:bg-muted hover:text-ink");

const Navbar = () => {
  const { loggedInUser, isLoading, logout } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur supports-backdrop-filter:bg-background/70">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-1">
          <NavLink to="/" className="mr-2 flex items-center gap-1.5 font-display text-2xl font-bold tracking-tight text-ink">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-base text-primary-foreground">I</span>
            <span className="hidden sm:inline">Inkline</span>
          </NavLink>

          <nav className="hidden items-center gap-1 md:flex">
            <NavLink to="/" end className={navPillClass}>
              Home
            </NavLink>
            <NavLink to="/categories" className={navPillClass}>
              Categories
            </NavLink>
            <NavLink to="/tags" className={navPillClass}>
              Tags
            </NavLink>
          </nav>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {!isLoading && loggedInUser ? (
            <>
              <Button size="sm" className="rounded-full" onClick={() => navigate("/dashboard/posts/new")}>
                <PenSquare data-icon="inline-start" />
                Write
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-2 rounded-full border border-border/70 py-1 pl-1 pr-3 text-sm hover:bg-muted/60">
                    <img src={loggedInUser.avatar} alt={loggedInUser.username} className="h-7 w-7 rounded-full object-cover" />
                    <span className="max-w-24 truncate font-medium">{loggedInUser.username}</span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => navigate("/dashboard/posts")}>
                    <LayoutList /> My posts
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/bookmarks")}>
                    <Bookmark /> Bookmarks
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate(`/profile/${loggedInUser._id}`)}>
                    <User /> Edit profile
                  </DropdownMenuItem>
                  {loggedInUser.role === "admin" && (
                    <DropdownMenuItem onClick={() => navigate("/admin/categories")}>
                      <LayoutList /> Manage categories
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    variant="destructive"
                    onClick={() => {
                      logout();
                      queryClient.clear();
                    }}
                  >
                    <LogOut /> Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" className="rounded-full" onClick={() => navigate("/login")}>
                Sign in
              </Button>
              <Button size="sm" className="rounded-full" onClick={() => navigate("/sign-up")}>
                Get started
              </Button>
            </>
          )}
        </div>

        <button className="text-ink md:hidden" onClick={() => setMobileOpen((v) => !v)} aria-label="Toggle menu">
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border/70 bg-background px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            <NavLink to="/" end className={navPillClass} onClick={() => setMobileOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/categories" className={navPillClass} onClick={() => setMobileOpen(false)}>
              Categories
            </NavLink>
            <NavLink to="/tags" className={navPillClass} onClick={() => setMobileOpen(false)}>
              Tags
            </NavLink>

            {loggedInUser ? (
              <>
                <NavLink to="/dashboard/posts" className={navPillClass} onClick={() => setMobileOpen(false)}>
                  My posts
                </NavLink>
                <NavLink to="/dashboard/posts/new" className={navPillClass} onClick={() => setMobileOpen(false)}>
                  Write
                </NavLink>
                <NavLink to="/bookmarks" className={navPillClass} onClick={() => setMobileOpen(false)}>
                  Bookmarks
                </NavLink>
                <NavLink to={`/profile/${loggedInUser._id}`} className={navPillClass} onClick={() => setMobileOpen(false)}>
                  Edit profile
                </NavLink>
                <button className="rounded-full px-4 py-2 text-left text-sm font-semibold text-destructive hover:bg-destructive/10" onClick={() => logout()}>
                  Log out
                </button>
              </>
            ) : (
              <div className="flex gap-3 pt-2">
                <Button variant="outline" size="sm" className="flex-1 rounded-full" onClick={() => navigate("/login")}>
                  Sign in
                </Button>
                <Button size="sm" className="flex-1 rounded-full" onClick={() => navigate("/sign-up")}>
                  Get started
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
