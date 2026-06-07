import { NavLink } from "react-router-dom";
import { navigationItems } from "../utils/navigation";

function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 pb-3 pt-2 shadow-[0_-12px_30px_rgba(15,23,42,0.08)] backdrop-blur lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-5 gap-1 rounded-t-3xl">
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              aria-label={item.label}
              className={({ isActive }) =>
                [
                  "relative flex h-14 items-center justify-center rounded-2xl transition-all duration-200 active:scale-95",
                  isActive ? "text-blue-700" : "text-slate-400 hover:bg-slate-50 hover:text-slate-700",
                ].join(" ")
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={22}
                    strokeWidth={2.2}
                    className={isActive ? "translate-y-0 transition-transform duration-200" : "transition-transform duration-200"}
                  />
                  {isActive ? (
                    <span className="absolute bottom-1.5 h-1 w-6 rounded-full bg-blue-600 transition-all duration-200" />
                  ) : null}
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}

export default BottomNav;
