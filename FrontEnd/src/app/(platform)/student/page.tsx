/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import AddStudentModal from "@/components/student/AddStudentModal";
import StudentMantineTable from "@/components/student/StudentMantineTable";
import EditModal from "@/components/student/EditModal";

import { useState } from "react";
import SureDelete from "@/components/student/SureDelete";
import { useCreateStudentMutation, useGetStudentsQuery, useUpdateStudentMutation } from "../../../../store/api";

interface Student {
    id: number;
    studentNumber: string;
    studentFirstName: string;
    studentLastName: string;
}

const StudentPage = () => {
    const [openAddStudentModal, setOpenAddStudentModal] = useState(false);
    const [openEditModal, setOpenEditModal] = useState(false);
    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
    const [createStudent] = useCreateStudentMutation();
    const [updateStudent] = useUpdateStudentMutation();
    const { data: studentsDataRaw } = useGetStudentsQuery({});
    const studentsData: Student[] = (studentsDataRaw ?? []).map((student: any) => ({
        id: student.id,
        number: student.number,
        firstName: student.firstName,
        lastName: student.lastName,
    }));

    const handleAddStudent = (newStudent: {
        studentId: number;
        studentFirstName: string;
        studentLastName: string;
        studentNumber: string;
    }) => {
        createStudent({
            id: newStudent.studentId,
            firstName: newStudent.studentFirstName,
            lastName: newStudent.studentLastName,
            number: newStudent.studentNumber,
        });
    };

    const handleEditStudent = (student: Student) => {
        console.log(student);
        setSelectedStudent(student);
        setOpenEditModal(true);
    };

    const handleDeleteStudent = (student: Student) => {
        setSelectedStudent(student);
        setOpenDeleteModal(true);
    };

    const handleUpdateStudent = (updatedStudent: any ) => {
       updateStudent({
            id: updatedStudent.id,
            firstName: updatedStudent.studentFirstName,
            lastName: updatedStudent.studentLastName,
            number: updatedStudent.studentNumber,
        });
    };

    const handleConfirmDelete = () => {
       
    };

    return (
        <div>
            <StudentMantineTable 
                setOpenAddStudentModal={setOpenAddStudentModal} 
                studentsData={studentsData}
                onEditStudent={handleEditStudent}
                onDeleteStudent={handleDeleteStudent}
            />
            <AddStudentModal 
                open={openAddStudentModal} 
                onClose={() => setOpenAddStudentModal(false)} 
                onAddStudent={handleAddStudent} 
            />
            <EditModal 
                open={openEditModal} 
                onClose={() => setOpenEditModal(false)} 
                selectedStudent={selectedStudent}
                onUpdateStudent={handleUpdateStudent}
            />
            <SureDelete 
                open={openDeleteModal} 
                onClose={() => setOpenDeleteModal(false)} 
                selectedStudent={selectedStudent}
                onConfirm={handleConfirmDelete}
            />
        </div>
    )
}

export default StudentPage;