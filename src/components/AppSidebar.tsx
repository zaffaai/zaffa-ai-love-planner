import React from 'react';
import { useLocation } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { 
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar
} from '@/components/ui/sidebar';
import { Badge } from '@/components/ui/badge';

interface NavigationItem {
  name: string;
  path: string;
  icon: React.ComponentType<{ size?: number }>;
  guestAllowed: boolean;
}

interface AppSidebarProps {
  navigationItems: NavigationItem[];
  isLoggedIn: boolean;
  onNavigation: (item: NavigationItem) => void;
}

export function AppSidebar({ navigationItems, isLoggedIn, onNavigation }: AppSidebarProps) {
  const location = useLocation();
  const { state } = useSidebar();
  const collapsed = state === 'collapsed';

  const handleLogout = () => {
    // Handle logout logic here
    console.log('Logout clicked');
  };

  return (
    <Sidebar className={collapsed ? 'w-16' : 'w-64'} collapsible="icon">
      <SidebarHeader className="p-6">
        <div className="flex items-center gap-3">
          <img 
            src="/lovable-uploads/b612e1f4-7718-472a-8702-9ffa932b7195.png" 
            alt="Zaffa"
            className="w-10 h-10 object-contain"
          />
          {!collapsed && (
            <span className="text-xl font-bold text-foreground">Zaffa AI</span>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            {!collapsed && 'Navigation'}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                const isDisabled = !isLoggedIn && !item.guestAllowed;
                
                return (
                  <SidebarMenuItem key={item.path}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={isActive}
                      className={isDisabled ? 'opacity-60 cursor-not-allowed' : ''}
                    >
                      <button
                        onClick={() => !isDisabled && onNavigation(item)}
                        className="w-full flex items-center gap-3"
                        disabled={isDisabled}
                      >
                        <Icon size={20} />
                        {!collapsed && (
                          <span className="font-medium">{item.name}</span>
                        )}
                        {!isLoggedIn && !item.guestAllowed && !collapsed && (
                          <Badge variant="secondary" className="ml-auto text-xs">
                            Login Required
                          </Badge>
                        )}
                      </button>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-6">
        <SidebarMenuButton asChild>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 text-muted-foreground hover:text-foreground"
          >
            <LogOut size={20} />
            {!collapsed && <span className="font-medium">Logout</span>}
          </button>
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  );
}