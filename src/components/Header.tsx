import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Map, 
  BarChart3, 
  Brain, 
  Database,
  Search,
  Bell,
  User,
  Settings
} from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';

interface HeaderProps {
  onNavigate?: (route: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  const navItems = [
    { path: '/', label: 'Dashboard', icon: BarChart3 },
    { path: '/atlas', label: 'FRA Atlas', icon: Map },
    { path: '/digitization', label: 'Data Digitization', icon: Database },
    { path: '/dss', label: 'Decision Support', icon: Brain },
    { path: '/reports', label: 'Reports', icon: FileText },
  ];

  return (
    <header className="bg-gradient-header shadow-header border-b border-card-border">
      {/* Top Government Bar */}
      <div className="bg-government-navy text-white py-2 px-4">
        <div className="container mx-auto flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <span>भारत सरकार • Government of India</span>
            <span>•</span>
            <span>Ministry of Tribal Affairs</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 h-7">
              हिन्दी
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 h-7">
              <Settings className="h-3 w-3 mr-1" />
              Settings
            </Button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-government-orange rounded-full flex items-center justify-center shadow-lg">
              <Map className="h-8 w-8 text-white" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-2xl font-bold text-white">
                Forest Rights Act Portal
              </h1>
              <p className="text-white/90 text-sm">
                Digital FRA Management & Decision Support System
              </p>
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 relative">
              <Bell className="h-4 w-4" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 bg-government-orange text-white text-xs flex items-center justify-center">
                3
              </Badge>
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
              <User className="h-4 w-4 mr-2" />
              Admin
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-white/10 backdrop-blur-sm border-t border-white/20">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.path} to={item.path}>
                  <Button
                    variant={isActive(item.path) ? "secondary" : "ghost"}
                    size="sm"
                    className={`
                      text-white hover:bg-white/10 transition-all duration-200 rounded-none border-b-2
                      ${isActive(item.path) 
                        ? 'border-government-orange bg-white/20 shadow-sm' 
                        : 'border-transparent hover:border-white/30'
                      }
                    `}
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {item.label}
                  </Button>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;