"use client"

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  BookOpen, 
  FileText, 
  Calendar,
  Menu
} from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true); // Varsayılan olarak açık
  const router = useRouter();
  const pathname = usePathname();

  // Local storage'dan sidebar durumunu oku
  useEffect(() => {
    const savedState = localStorage.getItem('sidebar-open');
    if (savedState !== null) {
      setIsOpen(JSON.parse(savedState));
    }
  }, []);

  // Sidebar durumu değiştiğinde local storage'a kaydet
  useEffect(() => {
    localStorage.setItem('sidebar-open', JSON.stringify(isOpen));
  }, [isOpen]);

  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
      path: "/home"
    },
    {
      id: "students",
      label: "Öğrenciler",
      icon: Users,
      path: "/student"
    },
    {
      id: "teachers",
      label: "Öğretmenler",
      icon: GraduationCap,
      path: "/teacher"
    },
    {
      id: "courses",
      label: "Dersler",
      icon: BookOpen,
      path: "/course"
    },
    {
      id: "grades",
      label: "Notlar",
      icon: FileText,
      path: "/grade"
    },
    {
      id: "attendance",
      label: "Devamsızlıklar",
      icon: Calendar,
      path: "/attendance"
    }
  ];

  const handleNavigation = (path: string) => {
    router.push(path);
    // Sidebar açık kalır, kapanmaz
  };

  // Eğer sidebar kapalıysa sadece trigger button'u göster
  if (!isOpen) {
    return (
      <Button 
        variant="ghost" 
        size="sm"
        onClick={() => setIsOpen(true)}
        className="fixed top-4 left-4 z-50 text-[#00ADB5] hover:bg-[#EEEEEE] hover:text-[#222831]"
      >
        <Menu className="w-5 h-5" />
      </Button>
    );
  }

  return (
    <div className="fixed left-0 top-16 h-full w-64 bg-[#EEEEEE] border-r border-[#00ADB5] z-40 flex flex-col">

      {/* Navigation Menu */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.path;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigation(item.path)}
                    className={`w-full cursor-pointer flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 group ${
                      isActive 
                        ? 'bg-[#00ADB5] text-[#EEEEEE]' 
                        : 'hover:bg-[#00ADB5] hover:text-[#EEEEEE]'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${
                      isActive 
                        ? 'text-[#EEEEEE]' 
                        : 'text-[#222831] group-hover:text-[#EEEEEE]'
                    }`} />
                    <span className={`font-medium ${
                      isActive 
                        ? 'text-[#EEEEEE]' 
                        : 'text-[#222831] group-hover:text-[#EEEEEE]'
                    }`}>
                      {item.label}
                    </span>
                  </button>
                );
              })}
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
