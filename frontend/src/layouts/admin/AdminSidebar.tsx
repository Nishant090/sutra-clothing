import { useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { LogOut, NotebookDot, Package } from "lucide-react";
import { logoutUser } from "../../features/auth/api/auth.api";
import { useAuthStore } from "../../features/auth/store/auth.store";
import { PATHS } from "../../routes/paths";

const NAV_ITEMS = [
  { to: "/admin/categories", label: "Categories", icon: NotebookDot },
  { to: "/admin/products", label: "Products", icon: Package },
  // Add more items here later (Orders, Users, ...)
];

type AdminSidebarProps = {
  open: boolean;
  onClose: () => void;
};

export default function AdminSidebar({ open, onClose }: AdminSidebarProps) {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const initial = user?.name?.charAt(0).toUpperCase() ?? "A";

  async function handleLogout() {
    if (isLoggingOut) return;
    setIsLoggingOut(true);

    try {
      await logoutUser();
    } catch {
      // Clear local auth state even if the server request fails.
    } finally {
      logout();
      onClose();
      setIsLoggingOut(false);
      navigate(PATHS.login, { replace: true });
    }
  }

  return (
    <>
      {/* Mobile backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed bottom-0 left-0 top-16 z-40 flex w-64 shrink-0 flex-col border-r border-border bg-surface transition-transform duration-200 lg:sticky lg:bottom-auto lg:z-auto lg:h-[calc(100vh-4rem)] lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? "bg-primary-light font-medium text-primary"
                    : "text-text-secondary hover:bg-background hover:text-text-primary"
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Admin info pinned to the bottom */}
        <div className="border-t border-border p-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-light text-sm font-semibold text-primary">
              {initial}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-text-primary">
                {user?.name}
              </p>
              <p className="truncate text-xs text-text-secondary">
                {user?.email}
              </p>
            </div>

            <button
              type="button"
              onClick={() => void handleLogout()}
              disabled={isLoggingOut}
              aria-label="Log out"
              className="cursor-pointer rounded-md p-2 text-text-secondary hover:bg-background hover:text-danger disabled:opacity-50"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}