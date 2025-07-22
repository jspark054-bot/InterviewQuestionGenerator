import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CATEGORY_INFO } from "@/lib/types";

interface AddQuestionModalProps {
  category: string | null;
  isOpen: boolean;
  onClose: () => void;
  onAdd: (category: string, text: string) => void;
}

export function AddQuestionModal({
  category,
  isOpen,
  onClose,
  onAdd,
}: AddQuestionModalProps) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (!isOpen) {
      setText("");
    }
  }, [isOpen]);

  const handleAdd = () => {
    if (category && text.trim()) {
      onAdd(category, text.trim());
      setText("");
      onClose();
    }
  };

  const handleClose = () => {
    setText("");
    onClose();
  };

  const categoryTitle = category ? CATEGORY_INFO[category]?.title : "";

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            새 질문 추가 {categoryTitle && `- ${categoryTitle}`}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            placeholder="추가할 질문을 입력해주세요"
            className="resize-none"
          />
          
          <div className="flex justify-end space-x-3">
            <Button variant="outline" onClick={handleClose}>
              취소
            </Button>
            <Button onClick={handleAdd} disabled={!text.trim()}>
              추가
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
