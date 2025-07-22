import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { StepIndicator } from "@/components/wizard/step-indicator";
import { StepOne } from "@/components/wizard/step-one";
import { StepTwo } from "@/components/wizard/step-two";
import { StepThree } from "@/components/wizard/step-three";
import { StepFour } from "@/components/wizard/step-four";
import { Bot, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GeneratedQuestionnaire, QuestionnaireFormData } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [currentStep, setCurrentStep] = useState(1);
  const [purpose, setPurpose] = useState("");
  const [detailedGoal, setDetailedGoal] = useState("");
  const [formData, setFormData] = useState<Partial<QuestionnaireFormData>>({});
  const [questionnaire, setQuestionnaire] = useState<GeneratedQuestionnaire | null>(null);
  const { toast } = useToast();

  const generateMutation = useMutation({
    mutationFn: async (data: QuestionnaireFormData) => {
      const response = await apiRequest("POST", "/api/questionnaires/generate", data);
      return response.json();
    },
    onSuccess: (data) => {
      setQuestionnaire(data.questionnaire);
      setCurrentStep(4);
    },
    onError: (error) => {
      toast({
        title: "생성 실패",
        description: error.message || "질문지 생성 중 오류가 발생했습니다.",
        variant: "destructive",
      });
    },
  });

  const handleStepOneNext = () => {
    setDetailedGoal(""); // Reset detailed goal when purpose changes
    setCurrentStep(2);
  };

  const handleStepTwoNext = () => {
    setCurrentStep(3);
  };

  const handleStepThreeNext = (data: any) => {
    const completeFormData: QuestionnaireFormData = {
      purpose: purpose as "discovery" | "validation",
      detailedGoal,
      ...data,
    };
    
    setFormData(completeFormData);
    generateMutation.mutate(completeFormData);
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleRegenerate = () => {
    if (formData.purpose && formData.detailedGoal) {
      generateMutation.mutate(formData as QuestionnaireFormData);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-korean">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Bot className="text-white" size={20} />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">
                  인터뷰 질문지 자동 생성기
                </h1>
                <p className="text-sm text-gray-600">
                  AI로 만드는 맞춤형 고객 인터뷰 질문
                </p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <Button variant="ghost" className="text-gray-600 hover:text-gray-900">
                <HelpCircle size={16} className="mr-1" />
                도움말
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <StepIndicator currentStep={currentStep} totalSteps={4} />

        {currentStep === 1 && (
          <StepOne
            selectedPurpose={purpose}
            onPurposeChange={setPurpose}
            onNext={handleStepOneNext}
          />
        )}

        {currentStep === 2 && (
          <StepTwo
            purpose={purpose}
            selectedGoal={detailedGoal}
            onGoalChange={setDetailedGoal}
            onNext={handleStepTwoNext}
            onPrev={handlePrevStep}
          />
        )}

        {currentStep === 3 && (
          <StepThree
            formData={formData}
            onFormDataChange={handleStepThreeNext}
            onNext={() => {}} // Handled by onFormDataChange
            onPrev={handlePrevStep}
          />
        )}

        {currentStep === 4 && (
          <StepFour
            questionnaire={questionnaire}
            isLoading={generateMutation.isPending}
            onRegenerate={handleRegenerate}
            onPrev={handlePrevStep}
          />
        )}
      </main>
    </div>
  );
}
