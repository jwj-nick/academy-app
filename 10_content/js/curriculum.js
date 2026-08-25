/**
 * curriculum.js — 사내 스터디 그룹용 회차 커리큘럼 (2026-08-25 설계)
 *
 * 격주 30분 싱크: 각자 회차 분량을 미리 듣고 와서, 발표자 로테이션 5분 + 전원 라운드
 * "제일 인상적이었던 것 하나씩". 참여자 이름/사내 논의 내용은 이 앱(public)에 넣지 않는다 —
 * 여기는 "무엇을 언제 듣는지"만 담는 공개 가능한 커리큘럼.
 *
 * lessonSlugs가 있는 회차 = 큰 코스를 여러 회차로 쪼갠 것(자연스러운 퀴즈 경계 기준).
 * 없으면 코스 전체가 그 회차 분량.
 */

const CURRICULUM = [
  { session: 1, courseId: "ai-fluency-framework-foundations", label: null, note: "공통 언어 정렬 — 4D 프레임워크" },
  { session: 2, courseId: "ai-capabilities-and-limitations", label: null, note: "AI가 실제로 어떻게 동작하는가 — 토큰 예측·워킹 메모리·steerability" },
  { session: 3, courseId: "claude-code-101", label: null, note: null },
  { session: 4, courseId: "claude-code-in-action", label: null, note: null },
  { session: 5, courseId: "claude-platform-101", label: null, note: null },
  { session: 6, courseId: "introduction-to-agent-skills", label: null, note: null },
  { session: 7, courseId: "introduction-to-subagents", label: null, note: null },
  { session: 8, courseId: "introduction-to-model-context-protocol", label: null, note: null },
  { session: 9, courseId: "model-context-protocol-advanced-topics", label: null, note: null },

  // Building with the Claude API (9hr/75) — 자연 퀴즈 경계로 8회차 분할
  {
    session: 10, courseId: "building-with-the-claude-api", label: "Part 1/8 — API 기초", note: null,
    lessonSlugs: ["accessing-the-api", "getting-an-api-key", "making-a-request", "multi-turn-conversations", "system-prompts", "temperature", "response-streaming", "structured-data", "quiz-on-accessing-claude-with-the-api"],
  },
  {
    session: 11, courseId: "building-with-the-claude-api", label: "Part 2/8 — 프롬프트 평가", note: null,
    lessonSlugs: ["prompt-evaluation", "a-typical-eval-workflow", "generating-test-datasets", "running-the-eval", "model-based-grading", "code-based-grading", "quiz-on-prompt-evaluation"],
  },
  {
    session: 12, courseId: "building-with-the-claude-api", label: "Part 3/8 — 프롬프트 엔지니어링", note: null,
    lessonSlugs: ["prompt-engineering", "being-clear-and-direct", "being-specific", "structure-with-xml-tags", "providing-examples", "quiz-on-prompt-engineering-techniques"],
  },
  {
    session: 13, courseId: "building-with-the-claude-api", label: "Part 4/8 — Tool Use", note: null,
    lessonSlugs: ["introducing-tool-use", "project-overview", "tool-functions", "tool-schemas", "handling-message-blocks", "sending-tool-results", "multi-turn-conversations-with-tools", "implementing-multiple-turns", "using-multiple-tools", "fine-grained-tool-calling", "the-text-edit-tool", "the-web-search-tool", "quiz-on-tool-use-with-claude"],
  },
  {
    session: 14, courseId: "building-with-the-claude-api", label: "Part 5/8 — RAG(검색 증강 생성)", note: null,
    lessonSlugs: ["introducing-retrieval-augmented-generation", "text-chunking-strategies", "text-embeddings", "the-full-rag-flow", "implementing-the-rag-flow", "bm25-lexical-search", "a-multi-index-rag-pipeline"],
  },
  {
    session: 15, courseId: "building-with-the-claude-api", label: "Part 6/8 — Claude 기능들(Extended Thinking·Caching 등)", note: null,
    lessonSlugs: ["extended-thinking", "image-support", "pdf-support", "citations", "prompt-caching", "rules-of-prompt-caching", "prompt-caching-in-action", "code-execution-and-the-files-api", "quiz-on-features-of-claude"],
  },
  {
    session: 16, courseId: "building-with-the-claude-api", label: "Part 7/8 — MCP 실습", note: null,
    lessonSlugs: ["introducing-mcp", "mcp-clients", "project-setup", "defining-tools-with-mcp", "the-server-inspector", "implementing-a-client", "defining-resources", "accessing-resources", "defining-prompts", "prompts-in-the-client", "quiz-on-model-context-protocol"],
  },
  {
    session: 17, courseId: "building-with-the-claude-api", label: "Part 8/8 — 에이전트 & 워크플로우", note: null,
    lessonSlugs: ["anthropic-apps", "claude-code-setup", "claude-code-in-action", "enhancements-with-mcp-servers", "agents-and-workflows", "parallelization-workflows", "chaining-workflows", "routing-workflows", "agents-and-tools", "environment-inspection", "workflows-vs-agents", "quiz-on-agents-and-workflows", "final-assessment"],
  },
];
