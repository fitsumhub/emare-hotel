import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  UtensilsCrossed,
  Receipt,
  BarChart3,
  Settings,
  Users,
  Package,
  Calendar,
  MessageSquare,
  FileText,
  DollarSign,
  Store,
  Sparkles,
} from 'lucide-react';

const adminItems = [
  { title: 'Dashboard', url: '/admin', icon: LayoutDashboard, exact: true },
  { title: 'Menu Management', url: '/admin/menu', icon: UtensilsCrossed },
  { title: 'Orders', url: '/admin/orders', icon: Receipt },
  { title: 'Services', url: '/admin/services', icon: Sparkles },
  { title: 'Inventory', url: '/admin/inventory', icon: Package },
  { title: 'Expenses', url: '/admin/expenses', icon: DollarSign },
  { title: 'Store Management', url: '/admin/store', icon: Store },
  { title: 'Analytics', url: '/admin/analytics', icon: BarChart3 },
  { title: 'Content Manager', url: '/admin/content', icon: FileText },
  { title: 'Customers', url: '/admin/customers', icon: Users },
  { title: 'Reservations', url: '/admin/reservations', icon: Calendar },
  { title: 'Reviews', url: '/admin/reviews', icon: MessageSquare },
];

export function AdminSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path: string, exact?: boolean) => {
    if (exact) {
      return currentPath === path;
    }
    return currentPath.startsWith(path);
  };

  const getNavCls = (path: string, exact?: boolean) => {
    const active = isActive(path, exact);
    return active 
      ? "bg-primary text-primary-foreground font-medium shadow-sm" 
      : "hover:bg-accent hover:text-accent-foreground transition-colors";
  };

  return (
    <Sidebar className={state === "collapsed" ? "w-16" : "w-64"}>
      <SidebarContent className="bg-card border-r border-border">
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <LayoutDashboard className="h-4 w-4 text-primary-foreground" />
            </div>
            {state !== "collapsed" && (
              <div>
                <h2 className="text-lg font-semibold">Admin Panel</h2>
                <p className="text-sm text-muted-foreground">EMARE HOTEL AND RESTURANT</p>
              </div>
            )}
          </div>
        </div>

        <SidebarGroup className="px-2 py-4">
          <SidebarGroupLabel className={state === "collapsed" ? "sr-only" : "px-3 mb-2"}>
            Management
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {adminItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="mb-1">
                    <NavLink 
                      to={item.url} 
                      className={getNavCls(item.url, item.exact)}
                      title={state === "collapsed" ? item.title : undefined}
                    >
                      <item.icon className="h-4 w-4 flex-shrink-0" />
                      {state !== "collapsed" && <span className="ml-3">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {state !== "collapsed" && (
          <div className="mt-auto p-4 border-t border-border">
            <div className="flex items-center gap-3 p-3 bg-accent/50 rounded-lg">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-xs font-medium text-primary-foreground">A</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">Admin User</p>
                <p className="text-xs text-muted-foreground truncate">admin@stayserve.com</p>
              </div>
            </div>
          </div>
        )}
      </SidebarContent>
    </Sidebar>
  );
}