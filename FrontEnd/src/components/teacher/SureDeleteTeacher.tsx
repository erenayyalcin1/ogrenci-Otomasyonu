"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { AlertTriangle, User, Hash, GraduationCap } from "lucide-react";

interface Teacher {
    id: number;
    teacherNumber: string;
    teacherFirstName: string;
    teacherLastName: string;
    teacherDepartment: string;
}

interface SureDeleteTeacherProps {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    selectedTeacher: Teacher | null;
}

const SureDeleteTeacher = ({ open, onClose, onConfirm, selectedTeacher }: SureDeleteTeacherProps) => {
    const handleConfirm = () => {
        onConfirm();
        onClose();
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center space-x-2 text-[#222831]">
                        <AlertTriangle className="w-5 h-5 text-red-500" />
                        <span>Öğretmen Silme Onayı</span>
                    </DialogTitle>
                </DialogHeader>
                
                {selectedTeacher && (
                    <div className="space-y-4">
                        <div className="bg-[#EEEEEE] rounded-lg p-4 border border-[#00ADB5]">
                            <h3 className="font-semibold text-[#222831] mb-3">Silinecek Öğretmen Bilgileri:</h3>
                            <div className="space-y-2">
                                <div className="flex items-center space-x-2">
                                    <User className="w-4 h-4 text-[#00ADB5]" />
                                    <span className="text-[#222831]">
                                        <strong>Ad Soyad:</strong> {selectedTeacher.teacherFirstName} {selectedTeacher.teacherLastName}
                                    </span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <Hash className="w-4 h-4 text-[#00ADB5]" />
                                    <span className="text-[#222831]">
                                        <strong>Öğretmen Numarası:</strong> {selectedTeacher.teacherNumber}
                                    </span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <GraduationCap className="w-4 h-4 text-[#00ADB5]" />
                                    <span className="text-[#222831]">
                                        <strong>Branş:</strong> {selectedTeacher.teacherDepartment}
                                    </span>
                                </div>
                            </div>
                        </div>
                        
                        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                            <p className="text-red-800 text-sm">
                                <strong>Uyarı:</strong> Bu işlem geri alınamaz. Seçilen öğretmen kaydı kalıcı olarak silinecektir.
                            </p>
                        </div>
                        
                        <p className="text-[#222831] text-center">
                            <strong>Bu öğretmeni silmek istediğinizden emin misiniz?</strong>
                        </p>
                    </div>
                )}

                <div className="flex justify-end space-x-2 pt-4">
                    <Button 
                        type="button" 
                        variant="outline" 
                        onClick={onClose}
                        className="cursor-pointer border-[#00ADB5] text-[#00ADB5] hover:bg-[#EEEEEE]"
                    >
                        Vazgeç
                    </Button>
                    <Button 
                        type="button" 
                        onClick={handleConfirm}
                        className="cursor-pointer bg-red-600 hover:bg-red-700 text-white"
                    >
                        Sil
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}

export default SureDeleteTeacher;

