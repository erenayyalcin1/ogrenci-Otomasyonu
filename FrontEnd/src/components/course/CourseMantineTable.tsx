"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import { getUserRole, canEditOrDeleteCourse, canChangeCourseStatus, canAddCourse } from "../../lib/roleUtils";

interface Course {
  id: number;
  code: string;
  name: string;
  description: string;
  status: number;
}

interface CourseMantineTableProps {
  courses: Course[];
  onEdit: (course: Course) => void;
  onChangeStatus: (course: Course) => void;
}

const statusLabels = ["Başlamadı", "Devam Ediyor", "Bitti"];

const CourseMantineTable = ({ courses, onEdit, onChangeStatus }: CourseMantineTableProps) => {
  const role = getUserRole();
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border">
        <thead>
          <tr>
            <th className="border px-4 py-2">Ders Kodu</th>
            <th className="border px-4 py-2">Ders Adı</th>
            <th className="border px-4 py-2">Açıklama</th>
            <th className="border px-4 py-2">Durum</th>
            <th className="border px-4 py-2">İşlemler</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course.id}>
              <td className="border px-4 py-2">{course.code}</td>
              <td className="border px-4 py-2">{course.name}</td>
              <td className="border px-4 py-2">{course.description}</td>
              <td className="border px-4 py-2">{statusLabels[course.status]}</td>
              <td className="border px-4 py-2 space-x-2">
                {canEditOrDeleteCourse(role) && (
                  <Button size="sm" onClick={() => onEdit(course)} className="bg-[#00ADB5] text-white">Düzenle</Button>
                )}
                {canChangeCourseStatus(role) && (
                  <Button size="sm" variant="outline" onClick={() => onChangeStatus(course)}>
                    Durum Değiştir
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
    </div>
  );
};

export default CourseMantineTable;
