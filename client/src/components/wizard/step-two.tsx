import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Search, CheckCircle, Info } from "lucide-react";
import { DISCOVERY_GOALS, VALIDATION_GOALS } from "@/lib/types";
import { cn } from "@/lib/utils";

interface StepTwoProps {
  purpose: string;
  selectedGoal: string;
  onGoalChange: (goal: string) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function StepTwo({ purpose, selectedGoal, onGoalChange, onNext, onPrev }: StepTwoProps) {
  const goals = purpose === "discovery" ? DISCOVERY_GOALS : VALIDATION_GOALS;
  const Icon = purpose === "discovery" ? Search : CheckCircle;
  const iconColor = purpose === "discovery" ? "text-primary" : "text-accent";

  const handleNext = () => {
    if (selectedGoal) {
      onNext();
    }
  };

  return (
    <Card className="shadow-sm border border-gray-200">
      <CardContent className="p-6 sm:p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            세부 목표를 선택해주세요
          </h2>
          <p className="text-gray-600">
            선택한 목적에 따라 구체적인 인터뷰 목표를 정해보세요
          </p>
        </div>

        <div className="goal-section">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Icon className={cn("mr-2", iconColor)} size={20} />
            {purpose === "discovery" ? "고객 문제/니즈 파악" : "솔루션/기능 검증"} 목표
          </h3>
          
          <div className="grid sm:grid-cols-2 gap-4">
            {goals.map((goal) => (
              <div key={goal.value} className="relative">
                <input
                  type="radio"
                  id={goal.value}
                  name="detailed-goal"
                  value={goal.value}
                  checked={selectedGoal === goal.value}
                  onChange={(e) => onGoalChange(e.target.value)}
                  className="sr-only peer"
                />
                <label
                  htmlFor={goal.value}
                  className={cn(
                    "block p-4 bg-gray-50 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-100 transition-all",
                    selectedGoal === goal.value && "border-primary bg-blue-50"
                  )}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{goal.title}</h4>
                    <button
                      type="button"
                      className="text-gray-400 hover:text-primary"
                      onClick={(e) => {
                        e.preventDefault();
                        // Could implement example modal here
                      }}
                    >
                      <Info size={16} />
                    </button>
                  </div>
                  <p className="text-sm text-gray-600">{goal.description}</p>
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={onPrev}
            className="px-6 py-3"
          >
            <ArrowLeft className="mr-2" size={16} />
            이전 단계
          </Button>
          <Button
            onClick={handleNext}
            disabled={!selectedGoal}
            className="px-6 py-3"
          >
            다음 단계
            <ArrowRight className="ml-2" size={16} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
