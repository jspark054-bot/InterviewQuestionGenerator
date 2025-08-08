import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Copy, Download, Plus, Edit, Trash2, RotateCcw, HandHeart, UserCheck, SearchCode, Users, GripVertical, Home } from "lucide-react";
import { GeneratedQuestionnaire, Question, CATEGORY_INFO } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { EditQuestionModal } from "@/components/modals/edit-question-modal";
import { AddQuestionModal } from "@/components/modals/add-question-modal";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import {
  CSS,
} from "@dnd-kit/utilities";

interface StepFourDndProps {
  questionnaire: GeneratedQuestionnaire | null;
  isLoading: boolean;
  onRegenerate: () => void;
  onPrev: () => void;
  onReturnToStart: () => void;
}

const categoryIcons = {
  rapport: HandHeart,
  background: UserCheck, 
  core: SearchCode,
  closing: Users
};

interface SortableQuestionItemProps {
  question: Question;
  index: number;
  onEdit: (question: Question) => void;
  onDelete: (questionId: string) => void;
}

function SortableQuestionItem({ question, index, onEdit, onDelete }: SortableQuestionItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: question.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "question-item flex items-start space-x-3 p-4 bg-gray-50 rounded-lg group hover:bg-gray-100 transition-colors",
        isDragging && "opacity-50 shadow-lg z-10"
      )}
    >
      <div
        className="drag-handle flex items-center justify-center w-6 h-6 text-gray-400 hover:text-gray-600 cursor-grab active:cursor-grabbing"
        {...attributes}
        {...listeners}
      >
        <GripVertical size={16} />
      </div>
      <div className="w-6 h-6 bg-primary bg-opacity-10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
        <span className="text-xs font-medium text-primary">
          {index + 1}
        </span>
      </div>
      <div className="flex-1">
        <p className="text-gray-900">{question.text}</p>
      </div>
      <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onEdit(question)}
          className="text-gray-400 hover:text-blue-600"
        >
          <Edit size={16} />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDelete(question.id)}
          className="text-gray-400 hover:text-red-600"
        >
          <Trash2 size={16} />
        </Button>
      </div>
    </div>
  );
}

interface SortableCategoryBlockProps {
  categoryKey: string;
  categoryInfo: any;
  questions: Question[];
  onEdit: (question: Question) => void;
  onDelete: (questionId: string) => void;
  onAdd: (category: string) => void;
  onQuestionsReorder: (categoryKey: string, newQuestions: Question[]) => void;
}

function SortableCategoryBlock({ 
  categoryKey, 
  categoryInfo, 
  questions, 
  onEdit, 
  onDelete, 
  onAdd,
  onQuestionsReorder 
}: SortableCategoryBlockProps) {
  const IconComponent = categoryIcons[categoryInfo.key as keyof typeof categoryIcons];

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = questions.findIndex(q => q.id === active.id);
      const newIndex = questions.findIndex(q => q.id === over.id);
      
      const newQuestions = arrayMove(questions, oldIndex, newIndex).map((q, index) => ({
        ...q,
        order: index + 1
      }));
      
      onQuestionsReorder(categoryKey, newQuestions);
    }
  };

  return (
    <div className="category-section">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center mr-3", categoryInfo.bgColor)}>
            <IconComponent className={cn("text-sm", categoryInfo.iconColor)} size={16} />
          </div>
          {categoryInfo.title} ({questions.length}개 질문)
        </h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onAdd(categoryKey)}
          className="text-primary hover:text-blue-700"
        >
          <Plus className="mr-1" size={16} />
          질문 추가
        </Button>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={questions.map(q => q.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-3">
            {questions.map((question, index) => (
              <SortableQuestionItem
                key={question.id}
                question={question}
                index={index}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}

export function StepFourDnd({ questionnaire, isLoading, onRegenerate, onPrev, onReturnToStart }: StepFourDndProps) {
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [addingToCategory, setAddingToCategory] = useState<string | null>(null);
  const [questions, setQuestions] = useState<GeneratedQuestionnaire | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (questionnaire) {
      setQuestions(questionnaire);
    }
  }, [questionnaire]);

  const handleCopyAll = () => {
    if (!questions) return;

    let allQuestions = "";
    Object.entries(CATEGORY_INFO).forEach(([key, categoryInfo]) => {
      const categoryQuestions = questions[categoryInfo.key];
      allQuestions += `${categoryInfo.title} (${categoryQuestions.length}개 질문)\n\n`;
      
      categoryQuestions.forEach((q, index) => {
        allQuestions += `${index + 1}. ${q.text}\n`;
      });
      allQuestions += "\n";
    });

    navigator.clipboard.writeText(allQuestions);
    toast({
      title: "복사 완료",
      description: "질문지가 클립보드에 복사되었습니다.",
    });
  };

  const handleDownloadTxt = () => {
    if (!questions) return;

    let content = "";
    Object.entries(CATEGORY_INFO).forEach(([key, categoryInfo]) => {
      const categoryQuestions = questions[categoryInfo.key];
      content += `${categoryInfo.title} (${categoryQuestions.length}개 질문)\n\n`;
      
      categoryQuestions.forEach((q, index) => {
        content += `${index + 1}. ${q.text}\n`;
      });
      content += "\n";
    });

    const blob = new Blob([content], { type: "text/plain" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "interview-questions.txt";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleEditQuestion = (questionId: string, newText: string) => {
    if (!questions) return;

    const updatedQuestions = { ...questions };
    Object.keys(updatedQuestions).forEach((category) => {
      const categoryKey = category as keyof GeneratedQuestionnaire;
      updatedQuestions[categoryKey] = updatedQuestions[categoryKey].map((q) =>
        q.id === questionId ? { ...q, text: newText } : q
      );
    });
    setQuestions(updatedQuestions);
    setEditingQuestion(null);
    
    toast({
      title: "질문 수정 완료",
      description: "질문이 성공적으로 수정되었습니다.",
    });
  };

  const handleDeleteQuestion = (questionId: string) => {
    if (!questions) return;

    const updatedQuestions = { ...questions };
    Object.keys(updatedQuestions).forEach((category) => {
      const categoryKey = category as keyof GeneratedQuestionnaire;
      updatedQuestions[categoryKey] = updatedQuestions[categoryKey].filter((q) => q.id !== questionId);
    });
    setQuestions(updatedQuestions);
    
    toast({
      title: "질문 삭제 완료",
      description: "질문이 성공적으로 삭제되었습니다.",
    });
  };

  const handleAddQuestion = (category: string, text: string) => {
    if (!questions) return;

    const categoryKey = category as keyof GeneratedQuestionnaire;
    const newQuestion: Question = {
      id: Math.random().toString(36).substr(2, 9),
      text,
      category: categoryKey,
      order: questions[categoryKey].length + 1,
    };

    const updatedQuestions = {
      ...questions,
      [categoryKey]: [...questions[categoryKey], newQuestion],
    };
    
    setQuestions(updatedQuestions);
    setAddingToCategory(null);
    
    toast({
      title: "질문 추가 완료",
      description: "새 질문이 성공적으로 추가되었습니다.",
    });
  };

  const handleQuestionsReorder = (categoryKey: string, newQuestions: Question[]) => {
    if (!questions) return;

    const updatedQuestions = {
      ...questions,
      [categoryKey as keyof GeneratedQuestionnaire]: newQuestions,
    };
    
    setQuestions(updatedQuestions);
    
    toast({
      title: "순서 변경 완료",
      description: "질문 순서가 변경되었습니다.",
    });
  };

  if (isLoading) {
    return (
      <Card className="shadow-sm border border-gray-200">
        <CardContent className="p-8 text-center">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mb-4">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              AI가 질문지를 생성하고 있습니다
            </h3>
            <p className="text-gray-600 mb-4">
              입력하신 정보를 바탕으로 맞춤형 질문을 만들고 있어요
            </p>
            <div className="w-full max-w-xs bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-1000"
                style={{ width: "60%" }}
              ></div>
            </div>
            <p className="text-sm text-gray-500 mt-2">보통 10-15초 정도 소요됩니다</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!questions) {
    return (
      <Card className="shadow-sm border border-gray-200">
        <CardContent className="p-8 text-center">
          <p className="text-gray-600">질문지를 불러올 수 없습니다.</p>
          <Button onClick={onRegenerate} className="mt-4">
            다시 시도
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card className="shadow-sm border border-gray-200">
        <CardContent className="p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                생성된 인터뷰 질문지
              </h2>
              <p className="text-gray-600 mb-2">
                AI가 생성한 질문을 검토하고 필요에 따라 수정해보세요
              </p>
              <p className="text-sm text-primary">
                💡 드래그하여 질문 순서를 자유롭게 변경할 수 있습니다
              </p>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" onClick={handleCopyAll}>
                <Copy className="mr-2" size={16} />
                전체 복사
              </Button>
              <Button onClick={handleDownloadTxt}>
                <Download className="mr-2" size={16} />
                TXT 다운로드
              </Button>
            </div>
          </div>

          <div className="space-y-8">
            {Object.entries(CATEGORY_INFO).map(([key, categoryInfo]) => {
              const categoryQuestions = questions[categoryInfo.key];

              return (
                <SortableCategoryBlock
                  key={key}
                  categoryKey={key}
                  categoryInfo={categoryInfo}
                  questions={categoryQuestions}
                  onEdit={setEditingQuestion}
                  onDelete={handleDeleteQuestion}
                  onAdd={setAddingToCategory}
                  onQuestionsReorder={handleQuestionsReorder}
                />
              );
            })}
          </div>

          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
            <Button variant="outline" onClick={onRegenerate}>
              <RotateCcw className="mr-2" size={16} />
              다시 생성하기
            </Button>
            <div className="flex space-x-3">
              <Button variant="outline" onClick={onPrev}>
                <ArrowLeft className="mr-2" size={16} />
                이전 단계
              </Button>
              <Button variant="outline" onClick={handleCopyAll}>
                <Copy className="mr-2" size={16} />
                전체 복사
              </Button>
              <Button onClick={handleDownloadTxt}>
                <Download className="mr-2" size={16} />
                TXT 다운로드
              </Button>
            </div>
          </div>
          
          {/* Return to Start Button */}
          <div className="flex justify-center mt-6 pt-4 border-t border-gray-100">
            <Button 
              variant="ghost" 
              onClick={onReturnToStart}
              className="text-gray-600 hover:text-primary hover:bg-gray-50"
            >
              <Home className="mr-2" size={16} />
              처음으로 돌아가기
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Modals */}
      <EditQuestionModal
        question={editingQuestion}
        isOpen={!!editingQuestion}
        onClose={() => setEditingQuestion(null)}
        onSave={handleEditQuestion}
      />

      <AddQuestionModal
        category={addingToCategory}
        isOpen={!!addingToCategory}
        onClose={() => setAddingToCategory(null)}
        onAdd={handleAddQuestion}
      />
    </>
  );
}