import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Wand2, User, Building } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { cn } from "@/lib/utils";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const formSchema = z.object({
  projectOverview: z.string().min(1, "프로젝트 개요를 입력해주세요"),
  targetUser: z.string().min(1, "타겟 사용자를 입력해주세요"),
  serviceType: z.enum(["b2c", "b2b"], {
    required_error: "서비스 유형을 선택해주세요",
  }),
  additionalInfo: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

interface StepThreeProps {
  formData: Partial<FormData>;
  onFormDataChange: (data: FormData) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function StepThree({ formData, onFormDataChange, onNext, onPrev }: StepThreeProps) {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      projectOverview: formData.projectOverview || "",
      targetUser: formData.targetUser || "",
      serviceType: formData.serviceType,
      additionalInfo: formData.additionalInfo || "",
    },
  });

  const onSubmit = (data: FormData) => {
    onFormDataChange(data);
    onNext();
  };

  return (
    <Card className="shadow-sm border border-gray-200">
      <CardContent className="p-6 sm:p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            프로젝트 상세 정보를 입력해주세요
          </h2>
          <p className="text-gray-600">
            입력하신 정보를 바탕으로 맞춤형 질문지를 생성합니다
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Project Overview */}
            <FormField
              control={form.control}
              name="projectOverview"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-gray-700">
                    프로젝트 개요 <span className="text-red-500">*</span>
                  </FormLabel>
                  <div className="mb-2">
                    <p className="text-sm text-gray-600">
                      💡 예시: "중소기업 대상 카드 정산 대시보드", "2030 여성 대상 운동 앱"
                    </p>
                  </div>
                  <FormControl>
                    <Textarea
                      {...field}
                      rows={3}
                      placeholder="어떤 서비스인지, 어떤 고객 문제를 해결하고 싶은지 간단히 설명해주세요"
                      className="resize-none"
                    />
                  </FormControl>
                  <p className="text-xs text-gray-500">2-3문장으로 핵심 내용만 작성해주세요</p>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Target User */}
            <FormField
              control={form.control}
              name="targetUser"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-gray-700">
                    타겟 사용자 <span className="text-red-500">*</span>
                  </FormLabel>
                  <div className="mb-2">
                    <p className="text-sm text-gray-600">
                      💡 예시: "25-35세 직장인 여성, 운동 초보자", "10-50명 규모 스타트업 대표"
                    </p>
                  </div>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="나이, 성별, 직업, 특성 등을 포함해서 작성해주세요"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Service Type */}
            <FormField
              control={form.control}
              name="serviceType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-gray-700 mb-3 block">
                    서비스 유형 <span className="text-red-500">*</span>
                  </FormLabel>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative">
                      <input
                        type="radio"
                        id="b2c"
                        value="b2c"
                        checked={field.value === "b2c"}
                        onChange={field.onChange}
                        className="sr-only peer"
                      />
                      <label
                        htmlFor="b2c"
                        className={cn(
                          "flex items-center p-4 bg-gray-50 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-100 transition-all",
                          field.value === "b2c" && "border-primary bg-blue-50"
                        )}
                      >
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                          <User className="text-primary" size={16} />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">B2C (개인 고객)</h4>
                          <p className="text-sm text-gray-600">일반 소비자 대상 서비스</p>
                        </div>
                      </label>
                    </div>
                    <div className="relative">
                      <input
                        type="radio"
                        id="b2b"
                        value="b2b"
                        checked={field.value === "b2b"}
                        onChange={field.onChange}
                        className="sr-only peer"
                      />
                      <label
                        htmlFor="b2b"
                        className={cn(
                          "flex items-center p-4 bg-gray-50 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-100 transition-all",
                          field.value === "b2b" && "border-primary bg-blue-50"
                        )}
                      >
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                          <Building className="text-accent" size={16} />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">B2B (기업 고객)</h4>
                          <p className="text-sm text-gray-600">기업/조직 대상 서비스</p>
                        </div>
                      </label>
                    </div>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Additional Information */}
            <FormField
              control={form.control}
              name="additionalInfo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-gray-700">
                    추가 정보 (선택사항)
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      rows={2}
                      placeholder="특별히 중점을 두고 싶은 부분이나 고려사항이 있다면 적어주세요"
                      className="resize-none"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-between mt-8">
              <Button
                type="button"
                variant="outline"
                onClick={onPrev}
                className="px-6 py-3"
              >
                <ArrowLeft className="mr-2" size={16} />
                이전 단계
              </Button>
              <Button
                type="submit"
                className="px-6 py-3"
              >
                질문지 생성하기
                <Wand2 className="ml-2" size={16} />
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
