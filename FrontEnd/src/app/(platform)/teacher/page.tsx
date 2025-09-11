/* eslint-disable @typescript-eslint/no-explicit-any */

"use client"

import AddTeacherModal from "@/components/teacher/AddTeacherModal";
import TeacherMantineTable from "@/components/teacher/TeacherMantineTable";
import EditTeacherModal from "@/components/teacher/EditTeacherModal";
import SureDeleteTeacher from "@/components/teacher/SureDeleteTeacher";
import { toast } from "react-hot-toast";
import { useState } from "react";
import { useCreateTeacherMutation, useGetTeachersQuery, useUpdateTeacherMutation } from "../../../../store/api";

interface Teacher {
    id: number;
    teacherNumber: string;
    teacherFirstName: string;
    teacherLastName: string;
    teacherDepartment: string;
    email?: string;
    phone?: string;
}

const TeacherPage = () => {
    const [openAddTeacherModal, setOpenAddTeacherModal] = useState(false);
    const [openEditModal, setOpenEditModal] = useState(false);
    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
    const [createTeacher] = useCreateTeacherMutation();
    const [updateTeacher] = useUpdateTeacherMutation();
    const { data: teachersDataRaw } = useGetTeachersQuery({});
    const teachersData: Teacher[] = (teachersDataRaw ?? []).map((teacher: any) => ({
            id: teacher.id,
            firstName: teacher.firstName,
            lastName: teacher.lastName,
            email: teacher.email,
            phone: teacher.phone,
            department: teacher.department,
        }));

    const handleAddTeacher = (newTeacher: {
        teacherFirstName: string;
        teacherLastName: string;
        teacherNumber: string;
        teacherDepartment: string;
        teacherEmail: string;
        teacherPhone: string;
    }) => {
        createTeacher({
            firstName: newTeacher.teacherFirstName,
            lastName: newTeacher.teacherLastName,
            number: newTeacher.teacherNumber,
            department: newTeacher.teacherDepartment,
            email: newTeacher.teacherEmail,
            phone: newTeacher.teacherPhone,
        });
    };

    const handleEditTeacher = (teacher: Teacher) => {
        setSelectedTeacher(teacher);
        setOpenEditModal(true);
    };

    const handleUpdateTeacher = (updatedTeacher: Teacher) => {
        toast.loading("Öğretmen güncelleniyor...");
        try {
        updateTeacher({
            id: updatedTeacher.id,
            firstName: updatedTeacher.teacherFirstName,
            lastName: updatedTeacher.teacherLastName,
            email: updatedTeacher.email,
            phone: updatedTeacher.phone,
            department: updatedTeacher.teacherDepartment,
            number: updatedTeacher.teacherNumber,
        });
        setOpenEditModal(false);
        toast.dismiss();
        toast.success("Öğretmen başarıyla güncellendi.");
        } catch (error) {
            toast.dismiss();
            toast.error("Öğretmen güncellenirken bir hata oluştu.");
            
        }
    };

    const handleDeleteTeacher = (teacher: Teacher) => {
        
    };

    const handleConfirmDelete = () => {
       
    };

    return (
        <div>
            <TeacherMantineTable 
                setOpenAddTeacherModal={setOpenAddTeacherModal} 
                teachersData={teachersData}
                onEditTeacher={handleEditTeacher}
                onDeleteTeacher={handleDeleteTeacher}
            />
            <AddTeacherModal 
                open={openAddTeacherModal} 
                onClose={() => setOpenAddTeacherModal(false)} 
                onAddTeacher={handleAddTeacher} 
            />
            <EditTeacherModal 
                open={openEditModal} 
                onClose={() => setOpenEditModal(false)} 
                selectedTeacher={selectedTeacher}
                onUpdateTeacher={handleUpdateTeacher}
            />
            <SureDeleteTeacher 
                open={openDeleteModal} 
                onClose={() => setOpenDeleteModal(false)} 
                selectedTeacher={selectedTeacher}
                onConfirm={handleConfirmDelete}
            />
        </div>
    )
}

export default TeacherPage;