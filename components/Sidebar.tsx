"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, ShoppingCart, Package, Users, Star,
  Settings, BookOpen, Truck, Mail, MessageSquare, Calendar,
  Columns, Globe, ChevronDown, ChevronRight,
} from "lucide-react";
import { useState } from "react";

interface NavItem {
  label: string;
  icon: React.ReactNode;
  href?: string;
  children?: { label: string; href: string }[];
  badge?: number;
}

const navItems: NavItem[] = [
  {
    label: "Dashboards",
    icon: <LayoutDashboard className="h-4 w-4" />,
    href: "/dashboard",
    badge: 5,
  },
  {
    label: "Front Pages",
    icon: <Globe className="h-4 w-4" />,
    href: "#",
  },
];

const appNavItems: NavItem[] = [
  {
    label: "eCommerce",
    icon: <ShoppingCart className="h-4 w-4" />,
    children: [
      { label: "Dashboard", href: "/dashboard" },
      {
        label: "Products",
        href: "#",
      },
      { label: "Orders", href: "#" },
      {
        label: "Customers",
        href: "/dashboard/customers",
      },
      { label: "Manage Reviews", href: "#" },
      { label: "Referrals", href: "#" },
      { label: "Settings", href: "#" },
    ],
  },
  { label: "Academy", icon: <BookOpen className="h-4 w-4" />, href: "#" },
  { label: "Logistics", icon: <Truck className="h-4 w-4" />, href: "#" },
  { label: "Email", icon: <Mail className="h-4 w-4" />, href: "#" },
  { label: "Chat", icon: <MessageSquare className="h-4 w-4" />, href: "#" },
  { label: "Calendar", icon: <Calendar className="h-4 w-4" />, href: "#" },
  { label: "Kanban", icon: <Columns className="h-4 w-4" />, href: "#" },
];

function NavItemComponent({ item }: { item: NavItem }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(
    item.children?.some((c) => pathname.startsWith(c.href)) ?? false
  );

  const isActive = item.href ? pathname === item.href || pathname.startsWith(item.href + "/") : false;

  if (item.children) {
    return (
      <div>
        <button
          onClick={() => setOpen(!open)}
          className={cn(
            "w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors",
            open ? "text-primary bg-primary/10 font-medium" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          )}
        >
          <div className="flex items-center gap-3">
            {item.icon}
            <span>{item.label}</span>
          </div>
          {open ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
        </button>
        {open && (
          <div className="ml-7 mt-1 space-y-1 border-l border-border pl-3">
            {item.children.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                className={cn(
                  "block px-2 py-1.5 rounded-md text-sm transition-colors",
                  pathname === child.href || pathname.startsWith(child.href + "/")
                    ? "text-primary font-medium bg-primary/5"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                )}
              >
                <span className="flex items-center gap-2">
                  <span className={cn(
                    "w-1.5 h-1.5 rounded-full",
                    pathname === child.href ? "bg-primary" : "bg-muted-foreground/40"
                  )} />
                  {child.label}
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href || "#"}
      className={cn(
        "flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors",
        isActive
          ? "bg-primary text-primary-foreground font-medium"
          : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
      )}
    >
      <div className="flex items-center gap-3">
        {item.icon}
        <span>{item.label}</span>
      </div>
      {item.badge && (
        <span className="bg-destructive text-destructive-foreground text-xs rounded-full px-1.5 py-0.5 min-w-[18px] text-center leading-none">
          {item.badge}
        </span>
      )}
    </Link>
  );
}

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-card border-r border-border flex flex-col z-40">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-4 border-b border-border">
        <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
          <span className="text-primary-foreground text-xs font-bold">V</span>
        </div>
        <span className="font-bold text-lg tracking-tight text-foreground">Vuexy</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1 scrollbar-thin">
        {navItems.map((item) => (
          <NavItemComponent key={item.label} item={item} />
        ))}

        <div className="pt-3 pb-1">
          <p className="px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
            Apps &amp; Pages
          </p>
        </div>

        {appNavItems.map((item) => (
          <NavItemComponent key={item.label} item={item} />
        ))}
      </nav>
    </aside>
  );
}
