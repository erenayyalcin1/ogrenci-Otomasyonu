"use client"

import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

interface Teacher {
    id: number;
    teacherNumber: string;
    teacherFirstName: string;
    teacherLastName: string;
    teacherDepartment: string;
    email?: string;
    phone?: string;
    firstName?: string;
    lastName?: string;
    number?: string;
}

interface EditTeacherModalProps {
    open: boolean;
    onClose: () => void;
    selectedTeacher: Teacher | null;
    onUpdateTeacher: (updatedTeacher: Teacher) => void;
}

const EditTeacherModal = ({ open, onClose, selectedTeacher, onUpdateTeacher }: EditTeacherModalProps) => {
    const [formData, setFormData] = useState({
        teacherFirstName: "",
        teacherLastName: "",
        teacherDepartment: "",
        teacherEmail: "",
        teacherPhone: ""
    });

    useEffect(() => {
        if (selectedTeacher) {
            setFormData({
                teacherFirstName: selectedTeacher.teacherFirstName,
                teacherLastName: selectedTeacher.teacherLastName,
                teacherDepartment: selectedTeacher.teacherDepartment,
                teacherEmail: selectedTeacher.email || "",
                teacherPhone: selectedTeacher.phone || ""
            });
        }
    }, [selectedTeacher]);

    const handleSubmit = (e: React.FormEvent) => {
        console.log(formData);
        e.preventDefault();
        if (selectedTeacher && formData.teacherFirstName && formData.teacherLastName && formData.teacherDepartment) {
            const updatedTeacher: Teacher = {
                ...selectedTeacher,
                ...formData
            };
            onUpdateTeacher(updatedTeacher);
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
                    <DialogTitle className="text-[#222831]">Öğretmen Bilgilerini Düzenle</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="editTeacherFirstName" className="text-[#222831]">Öğretmen Adı</Label>
                            <Input
                                id="editTeacherFirstName"
                                type="text"
                                placeholder="Öğretmen adını girin"
                                value={formData.teacherFirstName}
                                onChange={(e) => handleInputChange("teacherFirstName", e.target.value)}
                                className="border-[#00ADB5] focus:ring-[#00ADB5]"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="editTeacherLastName" className="text-[#222831]">Öğretmen Soyadı</Label>
                            <Input
                                id="editTeacherLastName"
                                type="text"
                                placeholder="Öğretmen soyadını girin"
                                value={formData.teacherLastName}
                                onChange={(e) => handleInputChange("teacherLastName", e.target.value)}
                                className="border-[#00ADB5] focus:ring-[#00ADB5]"
                                required
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="editTeacherEmail" className="text-[#222831]">E-posta</Label>
                            <Input
                                id="editTeacherEmail"
                                type="text"
                                placeholder="E-posta adresini girin"
                                value={formData.teacherEmail}
                                onChange={(e) => handleInputChange("teacherEmail", e.target.value)}
                                className="border-[#00ADB5] focus:ring-[#00ADB5]"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="editTeacherPhone" className="text-[#222831]">Telefon</Label>
                            <Input
                                id="editTeacherPhone"
                                type="text"
                                placeholder="Telefon numarasını girin"
                                value={formData.teacherPhone}
                                onChange={(e) => handleInputChange("teacherPhone", e.target.value)}
                                className="border-[#00ADB5] focus:ring-[#00ADB5]"
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        

                        <div className="space-y-2">
                            <Label htmlFor="editTeacherDepartment" className="text-[#222831]">Branş</Label>
                            <Select value={formData.teacherDepartment } onValueChange={(value) => handleInputChange("teacherDepartment", value)}>
                                <SelectTrigger className="border-[#00ADB5] focus:ring-[#00ADB5]">
                                    <SelectValue placeholder="Branş seçin" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Matematik">Matematik</SelectItem>
                                    <SelectItem value="Türkçe">Türkçe</SelectItem>
                                    <SelectItem value="Fizik">Fizik</SelectItem>
                                    <SelectItem value="Kimya">Kimya</SelectItem>
                                    <SelectItem value="Biyoloji">Biyoloji</SelectItem>
                                    <SelectItem value="Tarih">Tarih</SelectItem>
                                    <SelectItem value="Coğrafya">Coğrafya</SelectItem>
                                    <SelectItem value="İngilizce">İngilizce</SelectItem>
                                    <SelectItem value="Almanca">Almanca</SelectItem>
                                    <SelectItem value="Fransızca">Fransızca</SelectItem>
                                    <SelectItem value="Beden Eğitimi">Beden Eğitimi</SelectItem>
                                    <SelectItem value="Müzik">Müzik</SelectItem>
                                    <SelectItem value="Resim">Resim</SelectItem>
                                    <SelectItem value="Felsefe">Felsefe</SelectItem>
                                    <SelectItem value="Din Kültürü">Din Kültürü</SelectItem>
                                </SelectContent>
                            </Select>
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

export default EditTeacherModal;

