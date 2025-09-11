/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

interface Student {
    id: number;
    number: string;
    firstName: string;
    lastName: string;
}

interface SelectedStudent extends Student {
    studentFirstName: string;
    studentLastName: string;
    studentNumber: string;
}

interface EditModalProps {
    open: boolean;
    onClose: () => void;
    selectedStudent?: Student | SelectedStudent | any;
    onUpdateStudent: (updatedStudent: Student) => void;
}

const EditModal = ({ open, onClose, selectedStudent, onUpdateStudent }: EditModalProps) => {
    const [formData, setFormData] = useState({
        studentFirstName: "",
        studentLastName: "",
        studentNumber: "",
    });

    // Seçilen öğrenci değiştiğinde form verilerini güncelle
    useEffect(() => {
        if (selectedStudent) {
            setFormData({
                studentFirstName: selectedStudent.firstName,
                studentLastName: selectedStudent.lastName,
                studentNumber: selectedStudent.number,
            });
        }
    }, [selectedStudent]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
            if (selectedStudent && formData.studentFirstName && formData.studentLastName && formData.studentNumber) {
            const updatedStudent: Student = {
                ...selectedStudent,
                ...formData
            };
            console.log(updatedStudent);
            onUpdateStudent(updatedStudent);
            onClose();
        }
    };

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle className="text-[#222831]">Öğrenci Bilgilerini Düzenle</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="editStudentFirstName" className="text-[#222831]">Öğrenci Adı</Label>
                            <Input
                                id="editStudentFirstName"
                                type="text"
                                placeholder="Öğrenci adını girin"
                                value={formData.studentFirstName || selectedStudent?.firstName || ""}
                                onChange={(e) => handleInputChange("studentFirstName", e.target.value)}
                                className="border-[#00ADB5] focus:ring-[#00ADB5]"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="editStudentLastName" className="text-[#222831]">Öğrenci Soyadı</Label>
                            <Input
                                id="editStudentLastName"
                                type="text"
                                placeholder="Öğrenci soyadını girin"
                                value={formData.studentLastName || selectedStudent?.lastName || ""}
                                onChange={(e) => handleInputChange("studentLastName", e.target.value)}
                                className="border-[#00ADB5] focus:ring-[#00ADB5]"
                                required
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="editStudentNumber" className="text-[#222831]">Okul Numarası</Label>
                            <Input
                                id="editStudentNumber"
                                type="text"
                                placeholder="Okul numarasını girin"
                                value={formData.studentNumber || selectedStudent?.number || ""}
                                onChange={(e) => handleInputChange("studentNumber", e.target.value)}
                                className="border-[#00ADB5] focus:ring-[#00ADB5]"
                                required
                            />
                        </div>

                    </div>

                    <div className="flex justify-end space-x-2 pt-4">
                        <Button 
                            type="button" 
                            variant="outline" 
                            onClick={onClose} 
                            className="cursor-pointer border-[#00ADB5] text-[#00ADB5] hover:bg-[#EEEEEE]"
                        >
                            İptal
                        </Button>
                        <Button 
                            type="submit" 
                            className="cursor-pointer bg-[#00ADB5] hover:bg-[#393E46] text-white"
                        >
                            Kaydet
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default EditModal;