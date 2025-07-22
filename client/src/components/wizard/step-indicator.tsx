import { cn } from "@/lib/utils";

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

const steps = [
  { number: 1, title: "인터뷰 목적" },
  { number: 2, title: "세부 목표" },
  { number: 3, title: "상세 정보" },
  { number: 4, title: "질문지 생성" },
];

export function StepIndicator({ currentStep, totalSteps }: StepIndicatorProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center">
              <div className="flex items-center">
                <div
                  className={cn(
                    "flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium",
                    currentStep >= step.number
                      ? "bg-primary text-white"
                      : "bg-gray-300 text-gray-600"
                  )}
                >
                  {step.number}
                </div>
                <span
                  className={cn(
                    "ml-2 text-sm font-medium",
                    currentStep >= step.number ? "text-primary" : "text-gray-600"
                  )}
                >
                  {step.title}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className="flex items-center mx-4">
                  <div className="w-12 h-0.5 bg-gray-300"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
