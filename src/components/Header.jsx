import { useLocation } from "react-router-dom";
import { navigationItems } from "../utils/navigation";

function Header() {
  const location = useLocation();
  const currentItem =
    navigationItems.find((item) => item.path === location.pathname) ?? navigationItems[0];

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-slate-50/90 px-4 py-4 backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">ExpenseFlow</p>
          <h1 className="mt-1 text-xl font-bold text-slate-950">{currentItem.label}</h1>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-base font-bold text-white shadow-sm shadow-blue-200">
          E
        </div>
      </div>
    </header>
  );
}

export default Header;
