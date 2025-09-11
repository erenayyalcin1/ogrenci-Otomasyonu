/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useMemo } from "react";
import { MantineReactTable, MRT_ColumnDef, MRT_DensityState, useMantineReactTable } from "mantine-react-table";
import { Button } from "../ui/button";
import { Edit, Trash } from "lucide-react";
import { ActionIcon, Box } from '@mantine/core';
import Cookies from "js-cookie";

interface Teacher {
    id: number;
    teacherNumber: string;
    teacherFirstName: string;
    teacherLastName: string;
    teacherDepartment: string;
}

interface TeacherMantineTableProps {
    setOpenAddTeacherModal: (open: boolean) => void;
    teachersData: Teacher[];
    onEditTeacher: (teacher: Teacher) => void;
    onDeleteTeacher: (teacher: Teacher) => void;
}

const TeacherMantineTable = ({ setOpenAddTeacherModal, teachersData, onEditTeacher, onDeleteTeacher }: TeacherMantineTableProps) => {
    const handleAddTeacher = () => {
        setOpenAddTeacherModal(true);
    }
const role = Cookies.get('userRole')?.toString();
    const columns: MRT_ColumnDef<Teacher>[] = useMemo(() => [
        {
            header: "ID",
            accessorKey: "id",
            size: 100
        },
        {
            header: "Öğretmen Adı",
            accessorKey: "firstName",
        },
        {
            header: "Öğretmen Soyadı",
            accessorKey: "lastName",
        },
        {
            header: "Email",
            accessorKey: "email",
            size: 150
        },
        {
            header: "Departman",
            accessorKey: "department"
        },
    ], []);

    const table = useMantineReactTable({
        columns: columns,
        data: teachersData,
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
                <Button variant="outline" className="cursor-pointer" onClick={ handleAddTeacher }>Öğretmen Ekle</Button>
            </div>
            ) : (
            <div></div>
            )
        ),
        enableRowActions: true,
        renderRowActions: ({ row }) => (
            role === 'Admin' ? (
                <Box className="flex gap-2">
                  <ActionIcon onClick={() => onEditTeacher(row.original)}>
                    <Edit className="w-4 h-4 text-[#00ADB5]" />
                  </ActionIcon>
                  <ActionIcon onClick={() => onDeleteTeacher(row.original)}>
                    <Trash className="w-4 h-4 text-red-500" />
                  </ActionIcon>
                </Box>
            ) : role === 'Teacher' ? (
                <Box className="flex gap-2">
                  <ActionIcon onClick={() => onEditTeacher(row.original)}>
                    <Edit className="w-4 h-4 text-[#00ADB5]" />
                  </ActionIcon>
                  
                </Box>
            ) : null
          ),
    });

    return (
        <div>
            <MantineReactTable table={table} />
        </div>
    )
}

export default TeacherMantineTable;

