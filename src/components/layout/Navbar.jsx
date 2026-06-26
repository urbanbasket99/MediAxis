import { Bell, Search, UserCircle } from "lucide-react";

export default function Navbar() {
  return (
    <header className="h-16 bg-white shadow flex items-center justify-between px-6">
      <h2 className="text-xl font-semibold">
        Dashboard
      </h2>

      <div className="flex items-center gap-5">

        <Search className="cursor-pointer" />

        <Bell className="cursor-pointer" />

        <UserCircle size={32} className="cursor-pointer" />

      </div>
    </header>
  );
}