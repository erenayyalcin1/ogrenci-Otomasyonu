"use client"

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

interface AddStudentModalProps {
    open: boolean;
    onClose: () => void;
    onAddStudent: (student: {
        studentId: number;
        studentFirstName: string;
        studentLastName: string;
        studentNumber: string;
    }) => void;
}

const AddStudentModal = ({ open, onClose, onAddStudent }: AddStudentModalProps) => {
    const [formData, setFormData] = useState({
        studentId: 0,
        studentFirstName: "",
        studentLastName: "",
        studentNumber: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.studentFirstName && formData.studentLastName && formData.studentNumber) {
            onAddStudent(formData);
            setFormData({
                studentId: 0,
                studentFirstName: "",
                studentLastName: "",
                studentNumber: "",
            });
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
                    <DialogTitle>Öğrenci Ekle</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="studentFirstName">Öğrenci Adı</Label>
                            <Input
                                id="studentFirstName"
                                type="text"
                                placeholder="Öğrenci adını girin"
                                value={formData.studentFirstName}
                                onChange={(e) => handleInputChange("studentFirstName", e.target.value)}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="studentLastName">Öğrenci Soyadı</Label>
                            <Input
                                id="studentLastName"
                                type="text"
                                placeholder="Öğrenci soyadını girin"
                                value={formData.studentLastName}
                                onChange={(e) => handleInputChange("studentLastName", e.target.value)}
                                required
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">

                        <div className="space-y-2">
                            <Label htmlFor="studentNumber">Okul Numarası</Label>
                            <Input
                                id="studentNumber"
                                type="text"
                                placeholder="Okul numarasını girin"
                                value={formData.studentNumber}
                                onChange={(e) => handleInputChange("studentNumber", e.target.value)}
                                required
                            />
                        </div>
<div className="space-y-2">
                            <Label htmlFor="studentNumber">Ogrenci ID</Label>
                            <Input
                                id="studentId"
                                type="text"
                                placeholder="ogrenci ID numarasını girin"
                                value={formData.studentId}
                                onChange={(e) => handleInputChange("studentId", e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="flex justify-end space-x-2 pt-4">
                        <Button type="button" variant="outline" onClick={onClose} className="cursor-pointer">
                            İptal
                        </Button>
                        <Button type="submit" className="cursor-pointer">
                            Öğrenci Ekle
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default AddStudentModal;