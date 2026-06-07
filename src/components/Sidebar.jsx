import { NavLink } from "react-router-dom";
import { navigationItems } from "../utils/navigation";

function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-slate-200 bg-white/95 px-4 py-6 shadow-sm backdrop-blur lg:flex lg:flex-col">
      <div className="px-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-lg font-bold text-white shadow-sm shadow-blue-200">
            E
          </div>
          <div>
            <p className="text-base font-bold text-slate-950">ExpenseFlow</p>
            <p className="text-xs font-medium text-slate-500">Personal finance</p>
          </div>
        </div>
      </div>

      <nav className="mt-10 flex flex-1 flex-col gap-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                [
                  "group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-200",
                  isActive
                    ? "bg-blue-50 text-blue-700 shadow-sm"
                    : "text-slate-600 hover:-translate-y-0.5 hover:bg-slate-50 hover:text-slate-950",
                ].join(" ")
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={[
                      "flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200",
                      isActive ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500 group-hover:bg-white",
                    ].join(" ")}
                  >
                    <Icon size={20} strokeWidth={2.2} />
                  </span>
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-sm font-bold text-slate-900">Local-first mode</p>
        <p className="mt-1 text-xs leading-5 text-slate-500">
          Navigation is ready for future expense, analytics, and sync features.
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;
