"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { useLoginMutation, useRegisterMutation } from "../../../../store/endpoints/auth";
import Cookies from "js-cookie";

const LoginPage = () => {
const [usernameOrEmail, setUsername] = useState("");
const [password, setPassword] = useState("");
const [firstName, setFirstName] = useState("");
const [lastName, setLastName] = useState("");
const [email, setEmail] = useState("");
const router = useRouter();
const [isRegister, setIsRegister] = useState(false);
const [login] = useLoginMutation();
const [register] = useRegisterMutation();

const handleLogin = () => {
    const loadingToast = toast.loading("Giriş yapılıyor...");
    
    login({
      UsernameOrEmail: usernameOrEmail,
      Password: password
    }).then((res) => {
        if (res.data) {
            // JWT tokeni ve rolü cookiede sakla
            Cookies.set("accessToken", res.data.token);
            Cookies.set("userRole", res.data.role);
            toast.success("Giriş başarılı!");
            router.push("/student");
            toast.dismiss(loadingToast);
        } else {
            toast.error("Giriş başarısız!");
            toast.dismiss(loadingToast);
        }
    });
}

const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
        if (isRegister) {
            handleRegister();
        } else {
            handleLogin();
        }
    }
}

const handleRegister = () => {
    // Form validasyonu
    if (!firstName || !lastName || !usernameOrEmail || !password || !email) {
        toast.error("Lütfen tüm alanları doldurun!");
        return;
    }

    const loadingToast = toast.loading("Kayıt oluşturuluyor...");
    
    register({ firstName, lastName, usernameOrEmail, password, email }).then((res) => {
        if (res.data) {
            toast.success("Kayıt başarılı!");
            router.push("/home");
            toast.dismiss(loadingToast);
        } else {
            toast.error("Kayıt başarısız!");
            toast.dismiss(loadingToast);
        }
    });
}

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-7xl overflow-hidden">
        {/* Desktop: Yan yana, Mobile: Üst alt */}
        <div className="flex flex-col lg:flex-row">
          {/* Image alanı - Mobile'da üstte, Desktop'ta solda */}
          <div className="w-full lg:w-1/2 flex items-center justify-center p-4 lg:p-8">
            <div className="text-center">
              <Image 
                src="/loginImg.png" 
                alt="Login" 
                width={500} 
                height={500}
                className="w-full max-w-md lg:max-w-none h-auto"
              />
            </div>
          </div>
          
          {/* Separator - Sadece desktop'ta görünür */}
          <div className="hidden lg:block w-px bg-gray-200"></div>
          
          {/* Login formu - Mobile'da altta, Desktop'ta sağda */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center p-4 lg:p-8 relative overflow-hidden">
            <div className="max-w-sm mx-auto w-full">
              {/* Login Form */}
              <div 
                className={`transition-all duration-500 ease-in-out ${
                  !isRegister 
                    ? 'opacity-100 translate-x-0' 
                    : 'opacity-0 -translate-x-full absolute inset-0'
                }`}
              >
                <CardHeader className="space-y-1 px-0">
                  <CardTitle className="text-2xl text-center">Giriş Yap</CardTitle>
                  <CardDescription className="text-center">
                    Hesabınıza giriş yapın
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 px-0">
                  <div className="space-y-2">
                    <Label htmlFor="username">Kullanıcı Adı veya Email</Label>
                    <Input
                      id="username"
                      type="text"
                      placeholder="Kullanıcı Adı veya Email"
                      value={usernameOrEmail}
                      onChange={(e) => setUsername(e.target.value)}
                      onKeyDown={handleKeyPress}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Şifre</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onKeyDown={handleKeyPress}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Button className="w-full cursor-pointer" type="submit" onClick={handleLogin}>
                      Giriş Yap
                    </Button>
                    <Button 
                      variant="outline"
                      className="w-full cursor-pointer" 
                      type="button" 
                      onClick={() => setIsRegister(true)}
                    >
                      Kayıt Ol
                    </Button>
                  </div>
                </CardContent>
              </div>

              {/* Register Form */}
              <div 
                className={`transition-all duration-500 ease-in-out ${
                  isRegister 
                    ? 'opacity-100 translate-x-0' 
                    : 'opacity-0 translate-x-full absolute inset-0'
                }`}
              >
                <CardHeader className="space-y-1 px-0">
                  <CardTitle className="text-2xl text-center">Kayıt Ol</CardTitle>
                  <CardDescription className="text-center">
                    Yeni hesap oluşturun
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 px-0">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">Ad</Label>
                      <Input
                        id="firstName"
                        type="text"
                        placeholder="Adınız"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        onKeyDown={handleKeyPress}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Soyad</Label>
                      <Input
                        id="lastName"
                        type="text"
                        placeholder="Soyadınız"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        onKeyDown={handleKeyPress}
                        required
                      />
                    </div>
                  </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="text"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onKeyDown={handleKeyPress}
                        required
                      />
                    </div>
                  <div className="space-y-2">
                    <Label htmlFor="regUsername">Kullanıcı Adı</Label>
                    <Input
                      id="regUsername"
                      type="text"
                      placeholder="Kullanıcı Adı"
                      value={usernameOrEmail}
                      onChange={(e) => setUsername(e.target.value)}
                      onKeyDown={handleKeyPress}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="regPassword">Şifre</Label>
                    <Input
                      id="regPassword"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onKeyDown={handleKeyPress}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Button className="w-full cursor-pointer" type="submit" onClick={handleRegister}>
                      Kayıt Ol
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full cursor-pointer" 
                      type="button" 
                      onClick={() => setIsRegister(false)}
                    >
                      Zaten hesabınız varsa giriş yap
                    </Button>
                  </div>
                </CardContent>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default LoginPage;