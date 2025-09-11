import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Label } from "../ui/label";

interface Course {
  id: number;
  code: string;
  name: string;
  description: string;
  status: number;
}

interface ChangeStatusModalProps {
  open: boolean;
  onClose: () => void;
  selectedCourse?: Course;
  onChangeStatus: (id: number, status: number) => void;
}

const ChangeStatusModal = ({ open, onClose, selectedCourse, onChangeStatus }: ChangeStatusModalProps) => {
  const [status, setStatus] = useState(0);

  useEffect(() => {
    if (selectedCourse) {
      setStatus(selectedCourse.status);
    }
  }, [selectedCourse]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCourse) {
      onChangeStatus(selectedCourse.id, status);
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Kurs Durumunu Değiştir</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="changeStatus">Durum</Label>
            <select
              id="changeStatus"
              value={status}
              onChange={(e) => setStatus(Number(e.target.value))}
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

export default ChangeStatusModal;
