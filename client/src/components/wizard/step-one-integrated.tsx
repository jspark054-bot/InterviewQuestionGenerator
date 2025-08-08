import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Search, CheckCircle } from "lucide-react";
import { ALL_GOALS } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";

interface StepOneIntegratedProps {
  selectedPurposes: string[];
  onPurposesChange: (purposes: string[]) => void;
  onNext: () => void;
}

export function StepOneIntegrated({ selectedPurposes, onPurposesChange, onNext }: StepOneIntegratedProps) {
  const MAX_SELECTIONS = 3;

  const handlePurposeToggle = (value: string) => {
    if (selectedPurposes.includes(value)) {
      // Remove if already selected
      onPurposesChange(selectedPurposes.filter(p => p !== value));
    } else if (selectedPurposes.length < MAX_SELECTIONS) {
      // Add if under limit
      onPurposesChange([...selectedPurposes, value]);
    }
  };

  const discoveryGoals = ALL_GOALS.filter(goal => goal.category === "discovery");
  const validationGoals = ALL_GOALS.filter(goal => goal.category === "validation");

  const handleNext = () => {
    if (selectedPurposes.length > 0) {
      onNext();
    }
  };

  return (
    <Card className="shadow-sm border border-gray-200">
      <CardContent className="p-6 sm:p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            인터뷰 목적/목표 선택
          </h2>
          <p className="text-gray-600 mb-2">
            관심 있는 항목을 선택하면 맞춤형 질문지를 생성할 수 있습니다
          </p>
          <p className="text-sm text-gray-500">
            최대 3개까지 선택을 권장합니다 ({selectedPurposes.length}/{MAX_SELECTIONS})
          </p>
        </div>

        <div className="space-y-8">
          {/* Discovery Goals Section */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                <Search className="text-primary" size={16} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                🔍 고객 문제/니즈 파악
              </h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 ml-11">
              {discoveryGoals.map((goal) => {
                const isSelected = selectedPurposes.includes(goal.value);
                const canSelect = selectedPurposes.length < MAX_SELECTIONS || isSelected;
                
                return (
                  <div key={goal.value} className="relative">
                    <div
                      className={cn(
                        "flex items-start space-x-3 p-4 border-2 rounded-lg cursor-pointer transition-all",
                        isSelected 
                          ? "border-primary bg-blue-50" 
                          : canSelect
                            ? "border-gray-200 bg-gray-50 hover:bg-gray-100"
                            : "border-gray-200 bg-gray-50 opacity-50 cursor-not-allowed"
                      )}
                      onClick={() => canSelect && handlePurposeToggle(goal.value)}
                    >
                      <Checkbox
                        checked={isSelected}
                        disabled={!canSelect}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 mb-1">{goal.title}</h4>
                        <p className="text-sm text-gray-600">{goal.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Validation Goals Section */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                <CheckCircle className="text-accent" size={16} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                ✅ 솔루션/기능 검증
              </h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 ml-11">
              {validationGoals.map((goal) => {
                const isSelected = selectedPurposes.includes(goal.value);
                const canSelect = selectedPurposes.length < MAX_SELECTIONS || isSelected;
                
                return (
                  <div key={goal.value} className="relative">
                    <div
                      className={cn(
                        "flex items-start space-x-3 p-4 border-2 rounded-lg cursor-pointer transition-all",
                        isSelected 
                          ? "border-primary bg-blue-50" 
                          : canSelect
                            ? "border-gray-200 bg-gray-50 hover:bg-gray-100"
                            : "border-gray-200 bg-gray-50 opacity-50 cursor-not-allowed"
                      )}
                      onClick={() => canSelect && handlePurposeToggle(goal.value)}
                    >
                      <Checkbox
                        checked={isSelected}
                        disabled={!canSelect}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 mb-1">{goal.title}</h4>
                        <p className="text-sm text-gray-600">{goal.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {selectedPurposes.length >= MAX_SELECTIONS && (
          <div className="mt-6 p-4 bg-orange-50 border border-orange-200 rounded-lg">
            <p className="text-sm text-orange-800">
              💡 최대 선택 개수에 도달했습니다. 더 추가하려면 기존 선택을 해제해주세요.
            </p>
          </div>
        )}

        <div className="flex justify-between mt-8">
          <div className="text-sm text-gray-500">
            선택한 항목에 따라 질문지가 자동 생성됩니다
          </div>
          <Button
            onClick={handleNext}
            disabled={selectedPurposes.length === 0}
            className="px-6 py-3"
          >
            다음 단계 → 상세 정보 입력
            <ArrowRight className="ml-2" size={16} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}