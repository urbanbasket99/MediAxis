import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserRound,
  CalendarDays,
  Receipt,
  Pill,
  FlaskConical,
  Package,
  FileBarChart,
  Settings,
} from "lucide-react";

const menus = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Patients", icon: Users, path: "/patients" },
  { name: "Doctors", icon: UserRound, path: "/doctors" },
  { name: "Appointments", icon: CalendarDays, path: "/appointments" },
  { name: "Billing", icon: Receipt, path: "/billing" },
  { name: "Pharmacy", icon: Pill, path: "/pharmacy" },
  { name: "Laboratory", icon: FlaskConical, path: "/laboratory" },
  { name: "Inventory", icon: Package, path: "/inventory" },
  { name: "Reports", icon: FileBarChart, path: "/reports" },
  { name: "Settings", icon: Settings, path: "/settings" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen">
      <div className="p-6 text-2xl font-bold border-b border-slate-700">
        MediAxis Pro
      </div>

      <nav className="mt-4">
        {menus.map((menu) => {
          const Icon = menu.icon;

          return (
            <NavLink
              key={menu.name}
              to={menu.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-5 py-3 transition ${
                  isActive
                    ? "bg-blue-600"
                    : "hover:bg-slate-800"
                }`
              }
            >
              <Icon size={20} />
              {menu.name}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}