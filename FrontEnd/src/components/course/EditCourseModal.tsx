import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

interface Course {
  id: number;
  code: string;
  name: string;
  description: string;
  status: number;
}

interface EditCourseModalProps {
  open: boolean;
  onClose: () => void;
  selectedCourse?: Course;
  onUpdateCourse: (updatedCourse: Course) => void;
}

const EditCourseModal = ({ open, onClose, selectedCourse, onUpdateCourse }: EditCourseModalProps) => {
  const [formData, setFormData] = useState({
    code: "",
    name: "",
    description: "",
    status: 0,
  });

  useEffect(() => {
    if (selectedCourse) {
      setFormData({
        code: selectedCourse.code,
        name: selectedCourse.name,
        description: selectedCourse.description,
        status: selectedCourse.status,
      });
    }
  }, [selectedCourse]);

  const handleInputChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCourse && formData.code && formData.name) {
      const updatedCourse: Course = {
        ...selectedCourse,
        ...formData,
      };
      onUpdateCourse(updatedCourse);
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Ders Düzenle</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="editCourseCode">Ders Kodu</Label>
              <Input
                id="editCourseCode"
                type="text"
                placeholder="Ders kodu girin"
                value={formData.code}
                onChange={(e) => handleInputChange("code", e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="editCourseName">Ders Adı</Label>
              <Input
                id="editCourseName"
                type="text"
                placeholder="Ders adını girin"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="editCourseDescription">Açıklama</Label>
            <Input
              id="editCourseDescription"
              type="text"
              placeholder="Açıklama girin"
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
            />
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

export default EditCourseModal;
