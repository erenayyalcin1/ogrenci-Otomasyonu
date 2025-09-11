
"use client"

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Bell, Search, User, Settings, LogOut } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();
  const handleLogout = () => {
    router.push("/login");
  }
  const role = Cookies.get('userRole')?.toString();

  return (
    <nav className="bg-white border-b border-[#00ADB5] shadow-sm sticky top-0 z-50">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo ve Brand - Sol */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#222831] to-[#393E46] rounded-lg flex items-center justify-center">
              <span className="text-[#EEEEEE] font-bold text-sm">ÖO</span>
            </div>
            <span className="text-xl font-bold text-[#222831] hidden sm:block">
              Öğrenci Otomasyon
            </span>
          </div>

          {/* Search Bar - Orta */}
          <div className="hidden md:flex justify-center">
            <div className="relative w-2xl">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#393E46] w-4 h-4" />
              <input
                type="text"
                placeholder="Öğrenci, ders veya sınıf ara..."
                className="w-full pl-10 pr-4 py-2 border border-[#00ADB5] rounded-lg focus:ring-2 focus:ring-[#00ADB5] focus:border-transparent bg-[#EEEEEE]"
              />
            </div>
          </div>

          {/* Right Side - Sağ */}
          <div className="hidden md:flex items-center space-x-4">
            
            {/* Notifications */}
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="w-5 h-5 text-[#393E46]" />
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs"
              >
                3
              </Badge>
            </Button>

            {/* User Menu */}
            <div className="flex items-center space-x-3 pl-4 border-l border-[#00ADB5]">
              <div className="text-right hidden lg:block">
                <p className="text-sm font-medium text-[#222831]">Erenay Yalçın</p>
                <p className="text-xs text-[#393E46]">{role}</p>
              </div>
              
              {/* User Avatar with Dropdown Menu */}
              <div className="relative group">
                <Avatar className="w-8 h-8 cursor-pointer hover:ring-2 hover:ring-[#00ADB5] transition-all duration-200">
                  <AvatarImage src="/avatar.jpg" alt="Erenay Yalçın" />
                  <AvatarFallback className="bg-gradient-to-br from-[#00ADB5] to-[#222831] text-[#EEEEEE]">
                    EY
                  </AvatarFallback>
                </Avatar>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-[#00ADB5] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="py-1">
                    <button className="flex items-center w-full px-4 py-2 text-sm text-[#222831] hover:bg-[#EEEEEE] cursor-pointer" onClick={() => router.push("/profile")}>
                      <User className="w-4 h-4 mr-3" />
                      Profil
                    </button>
                    <button className="flex items-center w-full px-4 py-2 text-sm text-[#222831] hover:bg-[#EEEEEE] cursor-pointer">
                      <Settings className="w-4 h-4 mr-3" />
                      Ayarlar
                    </button>
                    <hr className="my-1 border-[#00ADB5]" />
                    <button className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 cursor-pointer" onClick={handleLogout}>
                      <LogOut className="w-4 h-4 mr-3" />
                      Çıkış Yap
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2 ml-auto">
            <Button variant="ghost" size="sm">
              <Bell className="w-5 h-5 text-[#393E46]" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-[#393E46] hover:bg-[#EEEEEE] hover:text-[#222831]"
            >
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#393E46] w-4 h-4" />
            <input
              type="text"
              placeholder="Ara..."
              className="w-full pl-10 pr-4 py-2 border border-[#00ADB5] rounded-lg focus:ring-2 focus:ring-[#00ADB5] focus:border-transparent bg-[#EEEEEE]"
            />
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-[#00ADB5] py-4">
            <div className="flex items-center space-x-3 mb-4">
              <Avatar className="w-10 h-10">
                <AvatarImage src="/avatar.jpg" alt="Erenay Yalçın" />
                <AvatarFallback className="bg-gradient-to-br from-[#00ADB5] to-[#222831] text-[#EEEEEE]">
                  EY
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium text-[#222831]">Erenay Yalçın</p>
                <p className="text-xs text-[#393E46]">Öğretmen</p>
              </div>
            </div>
            <div className="space-y-1">
              <button className="flex items-center w-full px-3 py-2 text-sm text-[#222831] hover:bg-[#EEEEEE] rounded-lg">
                <User className="w-4 h-4 mr-3" />
                Profil
              </button>
              <button className="flex items-center w-full px-3 py-2 text-sm text-[#222831] hover:bg-[#EEEEEE] rounded-lg">
                <Settings className="w-4 h-4 mr-3" />
                Ayarlar
              </button>
              <button className="flex items-center w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg">
                <LogOut className="w-4 h-4 mr-3" />
                Çıkış Yap
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;