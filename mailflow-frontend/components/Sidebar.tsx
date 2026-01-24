"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Mail } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const navItem = (
    href: string,
    label: string,
    Icon: any
  ) => (
    <Link
      href={href}
      className={`flex items-center gap-3 px-4 py-2 rounded-md text-sm
        ${
          pathname === href
            ? "bg-blue-50 text-blue-600"
            : "text-gray-700 hover:bg-gray-100"
        }`}
    >
      <Icon size={16} />
      {label}
    </Link>
  );

  return (
    <aside className="w-60 bg-white border-r p-4 space-y-2">
      {navItem("/dashboard", "Dashboard", LayoutDashboard)}
      {navItem("/campaigns/new", "New Campaign", Mail)}
    </aside>
  );
}
