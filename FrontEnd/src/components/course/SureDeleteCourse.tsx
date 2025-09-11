import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { AlertTriangle, Book, Hash } from "lucide-react";
import { Course } from "../../types/course";

interface SureDeleteCourseProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  selectedCourse: Course | null;
}

const statusLabels = ["Başlamadı", "Devam Ediyor", "Bitti"];

const SureDeleteCourse = ({ open, onClose, onConfirm, selectedCourse }: SureDeleteCourseProps) => {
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
            <span>Kurs Silme Onayı</span>
          </DialogTitle>
        </DialogHeader>
        {selectedCourse && (
          <div className="space-y-4">
            <div className="bg-[#EEEEEE] rounded-lg p-4 border border-[#00ADB5]">
              <h3 className="font-semibold text-[#222831] mb-3">Silinecek Kurs Bilgileri:</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Book className="w-4 h-4 text-[#00ADB5]" />
                  <span className="text-[#222831]">
                    <strong>Kurs Adı:</strong> {selectedCourse.name}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Hash className="w-4 h-4 text-[#00ADB5]" />
                  <span className="text-[#222831]">
                    <strong>Kurs Kodu:</strong> {selectedCourse.code}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-[#222831]">
                    <strong>Durum:</strong> {statusLabels[selectedCourse.status]}
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-red-800 text-sm">
                <strong>Uyarı:</strong> Bu işlem geri alınamaz. Seçilen kurs kaydı kalıcı olarak silinecektir.
              </p>
            </div>
            <p className="text-[#222831] text-center">
              <strong>Bu kursu silmek istediğinizden emin misiniz?</strong>
            </p>
          </div>
        )}
        <div className="flex justify-end space-x-2 pt-4">
          <Button type="button" variant="outline" onClick={onClose} className="cursor-pointer border-[#00ADB5] text-[#00ADB5] hover:bg-[#EEEEEE]">
            Vazgeç
          </Button>
          <Button type="button" onClick={handleConfirm} className="cursor-pointer bg-red-600 hover:bg-red-700 text-white">
            Sil
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SureDeleteCourse;
