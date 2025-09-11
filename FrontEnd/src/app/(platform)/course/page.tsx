"use client";

import { useState } from "react";
import AddCourseModal from "@/components/course/AddCourseModal";
import EditCourseModal from "@/components/course/EditCourseModal";
import ChangeStatusModal from "@/components/course/ChangeStatusModal";
import SureDeleteCourse from "@/components/course/SureDeleteCourse";
import CourseMantineTable from "@/components/course/CourseMantineTable";
import { Button } from "@/components/ui/button";
import { useChangeStatusCourseMutation, useCreateCourseMutation, useGetCoursesQuery, useUpdateCourseMutation } from "../../../../store/api";
import { Course } from "@/types/course";
import Cookies from "js-cookie";  

const CoursePage = () => {
  const { data: courses, isLoading } = useGetCoursesQuery({});
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [changeStatusModalOpen, setChangeStatusModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const [createCourse] = useCreateCourseMutation();
  const [updateCourse] = useUpdateCourseMutation();
  const [changeStatusCourse] = useChangeStatusCourseMutation();
const role = Cookies.get('userRole')?.toString();

  const handleAddCourse = async (course: Omit<Course, "id">) => {
    await createCourse(course);
  };

  const handleEditCourse = async (course: Course) => {
    await updateCourse(course);
  };

  const handleChangeStatus = async (id: number, status: number) => {
    await changeStatusCourse({ id, status });
  };

  const handleDeleteCourse = async () => {
    // Silme API'niz varsa burada ekleyin
    setDeleteModalOpen(false);
  };

  return (
    <div className="p-6">
      {role === 'Admin' && (
      <Button className="mb-4 bg-[#00ADB5] text-white" onClick={() => setAddModalOpen(true)}>
        Ders Ekle
      </Button>
      )}
      {isLoading ? (
        <div>Yükleniyor...</div>
      ) : (
        <CourseMantineTable
          courses={courses}
          onEdit={(course) => { setSelectedCourse(course); setEditModalOpen(true); }}
          onChangeStatus={(course) => { setSelectedCourse(course); setChangeStatusModalOpen(true); }}
        />
      )}
      <AddCourseModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onAddCourse={handleAddCourse}
      />
      <EditCourseModal
        open={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        selectedCourse={selectedCourse!}
        onUpdateCourse={handleEditCourse}
      />
      <ChangeStatusModal
        open={changeStatusModalOpen}
        onClose={() => setChangeStatusModalOpen(false)}
        selectedCourse={selectedCourse!}
        onChangeStatus={handleChangeStatus}
      />
      <SureDeleteCourse
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDeleteCourse}
        selectedCourse={selectedCourse}
      />
    </div>
  );
};

export default CoursePage;