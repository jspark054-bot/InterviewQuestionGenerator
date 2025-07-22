import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

export interface QuestionnaireGenerationRequest {
  purpose: "discovery" | "validation";
  detailedGoal: string;
  projectOverview: string;
  targetUser: string;
  serviceType: "b2c" | "b2b";
  additionalInfo?: string;
}

export interface GeneratedQuestion {
  id: string;
  text: string;
  category: "rapport" | "background" | "core" | "closing";
  order: number;
}

export interface GeneratedQuestionnaire {
  rapport: GeneratedQuestion[];
  background: GeneratedQuestion[];
  core: GeneratedQuestion[];
  closing: GeneratedQuestion[];
}

function generateQuestionId(): string {
  return Math.random().toString(36).substr(2, 9);
}

export async function generateQuestionnaire(request: QuestionnaireGenerationRequest): Promise<GeneratedQuestionnaire> {
  const {
    purpose,
    detailedGoal,
    projectOverview,
    targetUser,
    serviceType,
    additionalInfo
  } = request;

  const systemPrompt = `당신은 고객 인터뷰 질문지 생성 전문가입니다. 입력된 정보를 바탕으로 구조화된 인터뷰 질문지를 생성해주세요.

응답은 반드시 다음 JSON 형식으로 제공해주세요:
{
  "rapport": [{"id": "string", "text": "string", "category": "rapport", "order": number}],
  "background": [{"id": "string", "text": "string", "category": "background", "order": number}],
  "core": [{"id": "string", "text": "string", "category": "core", "order": number}],
  "closing": [{"id": "string", "text": "string", "category": "closing", "order": number}]
}

카테고리별 질문 개수:
- rapport (사전 라포 형성): 3개
- background (고객 배경 이해): 4개  
- core (핵심 탐색): 5개
- closing (마무리): 2개

질문은 한국어로 작성하고, 자연스럽고 대화체로 만들어주세요.`;

  const userPrompt = `
인터뷰 목적: ${purpose === "discovery" ? "고객 문제/니즈 파악" : "솔루션/기능 검증"}
세부 목표: ${detailedGoal}
프로젝트 개요: ${projectOverview}
타겟 사용자: ${targetUser}
서비스 유형: ${serviceType === "b2c" ? "B2C (개인 고객)" : "B2B (기업 고객)"}
${additionalInfo ? `추가 정보: ${additionalInfo}` : ""}

위 정보를 바탕으로 맞춤형 인터뷰 질문지를 생성해주세요. 
${serviceType === "b2c" ? "개인 사용자의 경험과 감정에 중점을 둔" : "조직 내 의사결정 과정과 비즈니스 관점에 중점을 둔"} 질문들로 구성해주세요.
`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    // Ensure all questions have unique IDs and proper structure
    const questionnaire: GeneratedQuestionnaire = {
      rapport: result.rapport?.map((q: any, index: number) => ({
        id: generateQuestionId(),
        text: q.text,
        category: "rapport" as const,
        order: index + 1
      })) || [],
      background: result.background?.map((q: any, index: number) => ({
        id: generateQuestionId(),
        text: q.text,
        category: "background" as const,
        order: index + 1
      })) || [],
      core: result.core?.map((q: any, index: number) => ({
        id: generateQuestionId(),
        text: q.text,
        category: "core" as const,
        order: index + 1
      })) || [],
      closing: result.closing?.map((q: any, index: number) => ({
        id: generateQuestionId(),
        text: q.text,
        category: "closing" as const,
        order: index + 1
      })) || []
    };

    return questionnaire;
  } catch (error) {
    console.error("OpenAI API error:", error);
    throw new Error("질문지 생성 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
  }
}
