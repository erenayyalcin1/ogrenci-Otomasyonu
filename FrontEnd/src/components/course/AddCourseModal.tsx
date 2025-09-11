"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

interface AddCourseModalProps {
  open: boolean;
  onClose: () => void;
  onAddCourse: (course: Omit<Course, "id">) => void;
}

interface Course {
  id: number;
  code: string;
  name: string;
  description: string;
  status: number;
}

const AddCourseModal = ({ open, onClose, onAddCourse }: AddCourseModalProps) => {
  const [formData, setFormData] = useState({
    code: "",
    name: "",
    description: "",
    status: 0,
  });

  const handleInputChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.code && formData.name) {
      onAddCourse(formData);
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Ders Ekle</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="courseCode">Ders Kodu</Label>
              <Input
                id="courseCode"
                type="text"
                placeholder="Ders kodu girin"
                value={formData.code}
                onChange={(e) => handleInputChange("code", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="courseName">Ders Adı</Label>
              <Input
                id="courseName"
                type="text"
                placeholder="Ders adını girin"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="courseDescription">Açıklama</Label>
            <Input
              id="courseDescription"
              type="text"
              placeholder="Açıklama girin"
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="courseStatus">Durum</Label>
            <select
              id="courseStatus"
              value={formData.status}
              onChange={(e) => handleInputChange("status", Number(e.target.value))}
              className="border p-2 rounded w-full"
            >
              <option value={0}>Başlamadı</option>
              <option value={1}>Devam Ediyor</option>
              <option value={2}>Bitti</option>
            </select>
          </div>
          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              İptal
            </Button>
            <Button type="submit" className="bg-[#00ADB5] text-white">
              Kaydet
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddCourseModal;
