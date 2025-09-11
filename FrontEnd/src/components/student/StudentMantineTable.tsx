/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useMemo } from "react";
import { MantineReactTable, MRT_ColumnDef, MRT_DensityState, useMantineReactTable } from "mantine-react-table";
import { Button } from "../ui/button";
import { Edit, Trash } from "lucide-react";
import { ActionIcon, Box } from '@mantine/core';
import Cookies from "js-cookie";

interface Student {
    id: number;
    studentNumber: string;
    studentFirstName: string;
    studentLastName: string;
}

interface StudentMantineTableProps {
    setOpenAddStudentModal: (open: boolean) => void;
    studentsData: Student[];
    onEditStudent: (student: Student) => void;
    onDeleteStudent: (student: Student) => void;
}

const StudentMantineTable = ({ setOpenAddStudentModal, studentsData, onEditStudent, onDeleteStudent }: StudentMantineTableProps) => {
    const handleAddStudent = () => {
        setOpenAddStudentModal(true);
    }
    const role = Cookies.get('userRole')?.toString();

    const columns: MRT_ColumnDef<Student>[] = useMemo(() => [
        {
            header: "ID",
            accessorKey: "id",
            size: 100
        },
        {
            header: "Öğrenci Numarası",
            accessorKey: "number",
        },
        {
            header: "Öğrenci Adi",
            accessorKey: "firstName",
        },
        {
            header: "Öğrenci Soyadı",
            accessorKey: "lastName",
        },
    ], []);

    const table = useMantineReactTable({
        columns: columns,
        data: studentsData,
        initialState: {
            density: 'xs' as MRT_DensityState,
        },
        enableColumnResizing: true,
        enableColumnOrdering: true,
        enableColumnDragging: true,
        enableStickyHeader: true,
        enableStickyFooter: true,
        mantineTableContainerProps: {
            style: {
                maxHeight: "50vh",
            },
        },
        mantineTableProps: {
            style: {
                marginBottom: "10px",
            },
        },
        renderTopToolbarCustomActions: () => (
            role === 'Admin' ? (
            <div className="flex gap-2">
                <Button variant="outline" className="cursor-pointer" onClick={ handleAddStudent }>Öğrenci Ekle</Button>
            </div>
            ) :
            role === 'Teacher' ? (
            <div className="flex gap-2">
                <Button variant="outline" className="cursor-pointer" onClick={ handleAddStudent }>Öğrenci Ekle</Button>
            </div>
            ) :
             (
            <div></div>
            )
        ),
        enableRowActions: true,
        renderRowActions: ({ row }) => (
            role === 'Admin' ? (
            <Box className="flex gap-2">
              <ActionIcon onClick={() => onEditStudent(row.original)}>
                <Edit className="w-4 h-4 text-[#00ADB5]" />
              </ActionIcon>
              <ActionIcon onClick={() => onDeleteStudent(row.original)}>
                <Trash className="w-4 h-4 text-red-500" />
              </ActionIcon>
            </Box>
            ) : role === 'Teacher' ? (
            <Box className="flex gap-2">
              <ActionIcon onClick={() => onEditStudent(row.original)}>
                <Edit className="w-4 h-4 text-[#00ADB5]" />
              </ActionIcon>
              <ActionIcon onClick={() => onDeleteStudent(row.original)}>
                <Trash className="w-4 h-4 text-red-500" />
              </ActionIcon>
            </Box>
            ) : (
            <div></div>
            )
          ),
    });

    return (
        <div>
            <MantineReactTable table={table} />
        </div>
    )
}

export default StudentMantineTable;