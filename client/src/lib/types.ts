export interface Question {
  id: string;
  text: string;
  category: "rapport" | "background" | "core" | "closing";
  order: number;
}

export interface GeneratedQuestionnaire {
  rapport: Question[];
  background: Question[];
  core: Question[];
  closing: Question[];
}

export interface QuestionnaireFormData {
  purposes: string[]; // Changed to support multiple selection
  projectOverview: string;
  targetUser: string;
  serviceType: "b2c" | "b2b";
  additionalInfo?: string;
}

export interface CategoryInfo {
  key: keyof GeneratedQuestionnaire;
  title: string;
  icon: string;
  iconColor: string;
  bgColor: string;
}

export const CATEGORY_INFO: Record<string, CategoryInfo> = {
  rapport: {
    key: "rapport",
    title: "사전 라포 형성",
    icon: "handshake",
    iconColor: "text-primary",
    bgColor: "bg-blue-100"
  },
  background: {
    key: "background", 
    title: "고객 배경 이해",
    icon: "user-check",
    iconColor: "text-accent",
    bgColor: "bg-green-100"
  },
  core: {
    key: "core",
    title: "핵심 탐색", 
    icon: "search-plus",
    iconColor: "text-orange-600",
    bgColor: "bg-orange-100"
  },
  closing: {
    key: "closing",
    title: "마무리",
    icon: "handshake", 
    iconColor: "text-purple-600",
    bgColor: "bg-purple-100"
  }
};

export const PURPOSE_OPTIONS = [
  {
    value: "discovery",
    title: "고객 문제/니즈 파악",
    subtitle: "Discovery",
    description: "고객의 일상, 문제점, 불편사항 등을 파악하고자 할 때 선택하세요.",
    icon: "search",
    bgColor: "bg-blue-100",
    iconColor: "text-primary",
    examples: [
      "새로운 시장 기회 탐색",
      "고객의 Pain Point 발견", 
      "사용자 행동 패턴 분석"
    ]
  },
  {
    value: "validation",
    title: "솔루션/기능 검증",
    subtitle: "Validation", 
    description: "제안한 해결책이나 제품/기능의 적절성을 확인하고자 할 때 선택하세요.",
    icon: "check-circle",
    bgColor: "bg-green-100",
    iconColor: "text-accent",
    examples: [
      "MVP 아이디어 검증",
      "기능 우선순위 결정",
      "사용성 테스트 진행"
    ]
  }
];

// Combined goals for integrated selection
export const ALL_GOALS = [
  // Discovery goals
  {
    value: "pain-point",
    title: "Pain Point 파악",
    description: "고객이 겪는 구체적인 문제점과 불편사항을 탐색",
    category: "discovery"
  },
  {
    value: "user-journey", 
    title: "행동 흐름/고객 여정 분석",
    description: "고객의 행동 패턴과 의사결정 과정을 파악",
    category: "discovery"
  },
  {
    value: "behavior-alternatives",
    title: "기존 대안 탐색", 
    description: "현재 사용 중인 해결책과 대안들을 조사",
    category: "discovery"
  },
  {
    value: "unresolved-experience",
    title: "해결되지 않은 경험 수집",
    description: "기존 솔루션으로 해결되지 않는 문제들을 발굴",
    category: "discovery"
  },
  // Validation goals
  {
    value: "usability-test",
    title: "사용성 테스트",
    description: "제품/서비스의 사용 편의성과 직관성을 검증",
    category: "validation"
  },
  {
    value: "feature-preference",
    title: "기능 선호도 조사", 
    description: "다양한 기능 중 사용자가 선호하는 것들을 파악",
    category: "validation"
  },
  {
    value: "price-sensitivity",
    title: "가격 민감도 조사",
    description: "적정 가격대와 지불 의향을 조사",
    category: "validation"
  },
  {
    value: "mvp-validation", 
    title: "MVP/아이디어 유효성 검증",
    description: "핵심 가치 제안과 아이디어의 시장 적합성을 확인",
    category: "validation"
  }
];

export const DISCOVERY_GOALS = ALL_GOALS.filter(goal => goal.category === "discovery");
export const VALIDATION_GOALS = ALL_GOALS.filter(goal => goal.category === "validation");
