
import Cookies from "js-cookie";

export function getUserRole() {
 
  const role = Cookies.get('userRole')?.toString();
  return role;
}

export function canEditOrDeleteStudent(role?: string) {
  if (!role) role = getUserRole();
  return role === 'Admin' || role === 'Teacher';
}

export function canEditOrDeleteTeacher(role?: string) {
  if (!role) role = getUserRole();
  return role === 'Admin';
}

export function canEditOrDeleteCourse(role?: string) {
  if (!role) role = getUserRole();
  return role === 'Admin';
}

export function canChangeCourseStatus(role?: string) {
  if (!role) role = getUserRole();
  return role === 'Admin' || role === 'Teacher';
}

export function canAddCourse(role?: string) {
  if (!role) role = getUserRole();
  return role === 'Admin';
}

export function canViewCourses(role?: string) {
  if (!role) role = getUserRole();
  return role === 'Admin' || role === 'Teacher' || role === 'Student';
}
