import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Question } from "@/lib/types";

interface EditQuestionModalProps {
  question: Question | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (questionId: string, newText: string) => void;
}

export function EditQuestionModal({
  question,
  isOpen,
  onClose,
  onSave,
}: EditQuestionModalProps) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (question) {
      setText(question.text);
    }
  }, [question]);

  const handleSave = () => {
    if (question && text.trim()) {
      onSave(question.id, text.trim());
      onClose();
    }
  };

  const handleClose = () => {
    setText("");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>질문 수정</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            placeholder="질문을 입력해주세요"
            className="resize-none"
          />
          
          <div className="flex justify-end space-x-3">
            <Button variant="outline" onClick={handleClose}>
              취소
            </Button>
            <Button onClick={handleSave} disabled={!text.trim()}>
              저장
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
