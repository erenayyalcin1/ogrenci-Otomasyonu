# ogrenci-Otomasyonu
PusulaCase.v2

Bu proje, basit bir öğrenci otomasyon sistemi geliştirmek amacıyla yapılmıştır.  
Amaç; kullanıcı yönetimi, öğrenci/ders işlemleri, kayıt yönetimi ve rol bazlı yetkilendirme gibi temel özellikleri uygulamaktır.


## Kullanılan Teknolojiler
- **Backend**: .NET 9 (ASP.NET Core Web API)
- **ORM**: Entity Framework Core
- **Veritabanı**: PostgreSQL
- **Kimlik Doğrulama**: JWT (JSON Web Token)
- **Swagger**: API test ve dokümantasyon
- **Versiyon Kontrol**: Git & GitHub
- **FrontEnd**: Next.Js frameworku.
- **Komponenetler** Shadcn kullanıldı 
- **Ikonlar**: Luci
- **Tablo**: Mantine

## Kurulum ve Çalıştırma

### Backend
1. Repoyu klonla:
   ```bash
   git clone https://github.com/erenayyalcin1/ogrenci-Otomasyonu.git

   cd ogrenci-otomasyon/backend

   dotnet restore
   CREATE DATABASE ogrenciotomasyon
   dotnet ef database update
   dotnet run
   https://localhost:7003/swagger

   
### Frontend
    cd frontend
    npm install
    npm run dev
    http://localhost:3000
    



**Test Kullanıcı Bilgileri**
***Admin***
Kullanıcı Adı: admin
Şifre: admin123

***Öğretmen***
Kullanıcı Adı: teacher1
Şifre: teacher123

***Öğrenci***
Kullanıcı Adı: student1
Şifre: student123



## API Endpointleri

### Auth
- **POST /api/Auth/register** -Yeni kullanıcı kaydı oluşturur (varsayılan rol Student).
- **POST /api/Auth/login** -Kullanıcı giriş yapar ve JWT token döner.


### Courses
- **GET /api/Courses** -Tüm dersleri listeler (Admin, Teacher, Student).
- **POST /api/Courses** -Yeni ders ekler (sadece Admin).
- **GET /api/Courses/{id}** -Tek bir dersi Id’sine göre getirir.
- **PUT /api/Courses/{id}** -Ders bilgilerini günceller (Admin, Teacher).
- **DELETE /api/Courses/{id}** -Ders siler (sadece Admin).
- **PUT /api/Courses/{id}/status** -Dersin durumunu günceller (başladı, bitti vb.).

### Enrollments
- **POST /api/Enrollments** -Öğrenciyi bir derse kaydeder (Admin, Teacher).
- **DELETE /api/Enrollments** -Öğrenciyi dersten çıkarır (studentId & courseId parametreleri ile).
- **GET /api/Enrollments/course/{courseId}/students** -Belirli bir dersin tüm öğrencilerini listeler.
- **GET /api/Enrollments/student/{studentId}/courses** -Belirli bir öğrencinin aldığı tüm dersleri listeler.
- **GET /api/Enrollments/me/courses** -Giriş yapan öğrencinin kendi derslerini listeler.
- **DELETE /api/Enrollments/{id}** -Enrollment Id’sine göre dersten çıkarır.


### Students
- **GET /api/Students** -Tüm öğrencileri listeler (Admin, Teacher).
- **POST /api/Students** -Yeni öğrenci ekler (Admin, Teacher).
- **GET /api/Students/{id}** -Belirli bir öğrenciyi getirir.
- **PUT /api/Students/{id}** -Öğrenci bilgilerini günceller.
- **DELETE /api/Students/{id}** -Öğrenci siler.
- **GET /api/Students/me** -Giriş yapan öğrencinin kendi bilgilerini getirir.


### Teachers
- **GET /api/Teachers** -Tüm öğretmenleri listeler.
- **POST /api/Teachers** -Yeni öğretmen ekler (sadece Admin).
- **GET /api/Teachers/{id}** -Belirli bir öğretmeni getirir.
- **PUT /api/Teachers/{id}** -Öğretmen bilgilerini günceller.
- **DELETE /api/Teachers/{id}** -Öğretmen siler.

### Search
- **GET /api/Search** -Genel arama yapar (öğrenci, öğretmen, ders üzerinde).


### WhoAmI
- **GET /api/WhoAmI** -JWT token üzerinden giriş yapan kullanıcıyı döner (id, username, role bilgisi).