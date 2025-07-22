import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Search, CheckCircle } from "lucide-react";
import { PURPOSE_OPTIONS } from "@/lib/types";
import { cn } from "@/lib/utils";

interface StepOneProps {
  selectedPurpose: string;
  onPurposeChange: (purpose: string) => void;
  onNext: () => void;
}

export function StepOne({ selectedPurpose, onPurposeChange, onNext }: StepOneProps) {
  const handleNext = () => {
    if (selectedPurpose) {
      onNext();
    }
  };

  return (
    <Card className="shadow-sm border border-gray-200">
      <CardContent className="p-6 sm:p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            인터뷰 목적을 선택해주세요
          </h2>
          <p className="text-gray-600">
            현재 상황에 맞는 목적을 선택하면 더 정확한 질문지를 생성할 수 있습니다
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {PURPOSE_OPTIONS.map((option) => {
            const Icon = option.icon === "search" ? Search : CheckCircle;
            return (
              <div key={option.value} className="relative">
                <input
                  type="radio"
                  id={option.value}
                  name="purpose"
                  value={option.value}
                  checked={selectedPurpose === option.value}
                  onChange={(e) => onPurposeChange(e.target.value)}
                  className="sr-only peer"
                />
                <label
                  htmlFor={option.value}
                  className={cn(
                    "flex flex-col p-6 bg-gray-50 border-2 border-gray-200 rounded-xl cursor-pointer hover:bg-gray-100 transition-all",
                    selectedPurpose === option.value && "border-primary bg-blue-50"
                  )}
                >
                  <div className="flex items-center mb-4">
                    <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center mr-4", option.bgColor)}>
                      <Icon className={cn("text-xl", option.iconColor)} size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{option.title}</h3>
                      <p className="text-sm text-gray-600">{option.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4">{option.description}</p>
                  <div className="text-sm text-gray-600">
                    <p className="font-medium mb-2">적합한 상황:</p>
                    <ul className="space-y-1">
                      {option.examples.map((example, index) => (
                        <li key={index}>• {example}</li>
                      ))}
                    </ul>
                  </div>
                </label>
              </div>
            );
          })}
        </div>

        <div className="flex justify-end mt-8">
          <Button
            onClick={handleNext}
            disabled={!selectedPurpose}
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
