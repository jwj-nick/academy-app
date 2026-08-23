/**
 * lessons.js — 코스별 실제 레슨 목록 (academy.claude.com sitemap.xml 실사, 2026-08-23)
 * slug은 실제 레슨 페이지 경로(코스 URL 뒤에 붙는 부분), title은 slug에서 규칙 기반 생성.
 * 사실(구조) 데이터만 — 레슨 요약/이해 내용은 catalog.js의 course.notes에서 별도 관리(Nick이 실제로 들은 것만).
 */

const LESSONS = {
  "claude-code-101": [
    {
      "slug": "what-is-claude-code",
      "title": "What Is Claude Code"
    },
    {
      "slug": "how-claude-code-works",
      "title": "How Claude Code Works"
    },
    {
      "slug": "installing-claude-code",
      "title": "Installing Claude Code"
    },
    {
      "slug": "your-first-prompt",
      "title": "Your First Prompt"
    },
    {
      "slug": "the-explore-plan-code-commit-workflow",
      "title": "The Explore Plan Code Commit Workflow"
    },
    {
      "slug": "context-management",
      "title": "Context Management"
    },
    {
      "slug": "code-review",
      "title": "Code Review"
    },
    {
      "slug": "the-claude-md-file",
      "title": "The Claude Md File"
    },
    {
      "slug": "subagents",
      "title": "Subagents"
    },
    {
      "slug": "skills",
      "title": "Skills"
    },
    {
      "slug": "mcp",
      "title": "MCP"
    },
    {
      "slug": "hooks",
      "title": "Hooks"
    },
    {
      "slug": "course-quiz",
      "title": "Course Quiz"
    }
  ],
  "claude-code-in-action": [
    {
      "slug": "steering-long-sessions",
      "title": "Steering Long Sessions"
    },
    {
      "slug": "a-claude-md-that-follows",
      "title": "A Claude Md That Follows"
    },
    {
      "slug": "verification-skills",
      "title": "Verification Skills"
    },
    {
      "slug": "permission-modes",
      "title": "Permission Modes"
    },
    {
      "slug": "hooks",
      "title": "Hooks"
    },
    {
      "slug": "routines-and-headless",
      "title": "Routines and Headless"
    },
    {
      "slug": "github-actions-and-code-review",
      "title": "Github Actions and Code Review"
    },
    {
      "slug": "trust-it-verifying-unsupervised-runs",
      "title": "Trust It Verifying Unsupervised Runs"
    },
    {
      "slug": "plugins",
      "title": "Plugins"
    },
    {
      "slug": "course-quiz",
      "title": "Course Quiz"
    }
  ],
  "claude-platform-101": [
    {
      "slug": "what-is-the-claude-platform",
      "title": "What Is the Claude Platform"
    },
    {
      "slug": "your-first-api-call",
      "title": "Your First API Call"
    },
    {
      "slug": "choosing-the-right-model",
      "title": "Choosing the Right Model"
    },
    {
      "slug": "the-agent-loop-explained",
      "title": "The Agent Loop Explained"
    },
    {
      "slug": "what-is-tool-use",
      "title": "What Is Tool Use"
    },
    {
      "slug": "what-is-thinking",
      "title": "What Is Thinking"
    },
    {
      "slug": "built-in-tools",
      "title": "Built in Tools"
    },
    {
      "slug": "skills",
      "title": "Skills"
    },
    {
      "slug": "mcp",
      "title": "MCP"
    },
    {
      "slug": "context-management",
      "title": "Context Management"
    },
    {
      "slug": "what-are-managed-agents",
      "title": "What Are Managed Agents"
    },
    {
      "slug": "building-your-first-managed-agent",
      "title": "Building Your First Managed Agent"
    },
    {
      "slug": "building-with-claude-code",
      "title": "Building with Claude Code"
    },
    {
      "slug": "claude-platform-101-quiz",
      "title": "Claude Platform 101 Quiz"
    }
  ],
  "introduction-to-agent-skills": [
    {
      "slug": "what-are-skills",
      "title": "What Are Skills"
    },
    {
      "slug": "creating-your-first-skill",
      "title": "Creating Your First Skill"
    },
    {
      "slug": "configuration-and-multi-file-skills",
      "title": "Configuration and Multi File Skills"
    },
    {
      "slug": "skills-vs-other-claude-code-features",
      "title": "Skills Vs Other Claude Code Features"
    },
    {
      "slug": "sharing-skills",
      "title": "Sharing Skills"
    },
    {
      "slug": "troubleshooting-skills",
      "title": "Troubleshooting Skills"
    }
  ],
  "introduction-to-subagents": [
    {
      "slug": "what-are-subagents",
      "title": "What Are Subagents"
    },
    {
      "slug": "creating-a-subagent",
      "title": "Creating a Subagent"
    },
    {
      "slug": "designing-effective-subagents",
      "title": "Designing Effective Subagents"
    },
    {
      "slug": "using-subagents-effectively",
      "title": "Using Subagents Effectively"
    }
  ],
  "building-with-the-claude-api": [
    {
      "slug": "accessing-the-api",
      "title": "Accessing the API"
    },
    {
      "slug": "getting-an-api-key",
      "title": "Getting an API Key"
    },
    {
      "slug": "making-a-request",
      "title": "Making a Request"
    },
    {
      "slug": "multi-turn-conversations",
      "title": "Multi Turn Conversations"
    },
    {
      "slug": "system-prompts",
      "title": "System Prompts"
    },
    {
      "slug": "temperature",
      "title": "Temperature"
    },
    {
      "slug": "response-streaming",
      "title": "Response Streaming"
    },
    {
      "slug": "structured-data",
      "title": "Structured Data"
    },
    {
      "slug": "quiz-on-accessing-claude-with-the-api",
      "title": "Quiz on Accessing Claude with the API"
    },
    {
      "slug": "prompt-evaluation",
      "title": "Prompt Evaluation"
    },
    {
      "slug": "a-typical-eval-workflow",
      "title": "A Typical Eval Workflow"
    },
    {
      "slug": "generating-test-datasets",
      "title": "Generating Test Datasets"
    },
    {
      "slug": "running-the-eval",
      "title": "Running the Eval"
    },
    {
      "slug": "model-based-grading",
      "title": "Model Based Grading"
    },
    {
      "slug": "code-based-grading",
      "title": "Code Based Grading"
    },
    {
      "slug": "quiz-on-prompt-evaluation",
      "title": "Quiz on Prompt Evaluation"
    },
    {
      "slug": "prompt-engineering",
      "title": "Prompt Engineering"
    },
    {
      "slug": "being-clear-and-direct",
      "title": "Being Clear and Direct"
    },
    {
      "slug": "being-specific",
      "title": "Being Specific"
    },
    {
      "slug": "structure-with-xml-tags",
      "title": "Structure with XML Tags"
    },
    {
      "slug": "providing-examples",
      "title": "Providing Examples"
    },
    {
      "slug": "quiz-on-prompt-engineering-techniques",
      "title": "Quiz on Prompt Engineering Techniques"
    },
    {
      "slug": "introducing-tool-use",
      "title": "Introducing Tool Use"
    },
    {
      "slug": "project-overview",
      "title": "Project Overview"
    },
    {
      "slug": "tool-functions",
      "title": "Tool Functions"
    },
    {
      "slug": "tool-schemas",
      "title": "Tool Schemas"
    },
    {
      "slug": "handling-message-blocks",
      "title": "Handling Message Blocks"
    },
    {
      "slug": "sending-tool-results",
      "title": "Sending Tool Results"
    },
    {
      "slug": "multi-turn-conversations-with-tools",
      "title": "Multi Turn Conversations with Tools"
    },
    {
      "slug": "implementing-multiple-turns",
      "title": "Implementing Multiple Turns"
    },
    {
      "slug": "using-multiple-tools",
      "title": "Using Multiple Tools"
    },
    {
      "slug": "fine-grained-tool-calling",
      "title": "Fine Grained Tool Calling"
    },
    {
      "slug": "the-text-edit-tool",
      "title": "The Text Edit Tool"
    },
    {
      "slug": "the-web-search-tool",
      "title": "The Web Search Tool"
    },
    {
      "slug": "quiz-on-tool-use-with-claude",
      "title": "Quiz on Tool Use with Claude"
    },
    {
      "slug": "introducing-retrieval-augmented-generation",
      "title": "Introducing Retrieval Augmented Generation"
    },
    {
      "slug": "text-chunking-strategies",
      "title": "Text Chunking Strategies"
    },
    {
      "slug": "text-embeddings",
      "title": "Text Embeddings"
    },
    {
      "slug": "the-full-rag-flow",
      "title": "The Full RAG Flow"
    },
    {
      "slug": "implementing-the-rag-flow",
      "title": "Implementing the RAG Flow"
    },
    {
      "slug": "bm25-lexical-search",
      "title": "BM25 Lexical Search"
    },
    {
      "slug": "a-multi-index-rag-pipeline",
      "title": "A Multi Index RAG Pipeline"
    },
    {
      "slug": "extended-thinking",
      "title": "Extended Thinking"
    },
    {
      "slug": "image-support",
      "title": "Image Support"
    },
    {
      "slug": "pdf-support",
      "title": "PDF Support"
    },
    {
      "slug": "citations",
      "title": "Citations"
    },
    {
      "slug": "prompt-caching",
      "title": "Prompt Caching"
    },
    {
      "slug": "rules-of-prompt-caching",
      "title": "Rules of Prompt Caching"
    },
    {
      "slug": "prompt-caching-in-action",
      "title": "Prompt Caching in Action"
    },
    {
      "slug": "code-execution-and-the-files-api",
      "title": "Code Execution and the Files API"
    },
    {
      "slug": "quiz-on-features-of-claude",
      "title": "Quiz on Features of Claude"
    },
    {
      "slug": "introducing-mcp",
      "title": "Introducing MCP"
    },
    {
      "slug": "mcp-clients",
      "title": "MCP Clients"
    },
    {
      "slug": "project-setup",
      "title": "Project Setup"
    },
    {
      "slug": "defining-tools-with-mcp",
      "title": "Defining Tools with MCP"
    },
    {
      "slug": "the-server-inspector",
      "title": "The Server Inspector"
    },
    {
      "slug": "implementing-a-client",
      "title": "Implementing a Client"
    },
    {
      "slug": "defining-resources",
      "title": "Defining Resources"
    },
    {
      "slug": "accessing-resources",
      "title": "Accessing Resources"
    },
    {
      "slug": "defining-prompts",
      "title": "Defining Prompts"
    },
    {
      "slug": "prompts-in-the-client",
      "title": "Prompts in the Client"
    },
    {
      "slug": "quiz-on-model-context-protocol",
      "title": "Quiz on Model Context Protocol"
    },
    {
      "slug": "anthropic-apps",
      "title": "Anthropic Apps"
    },
    {
      "slug": "claude-code-setup",
      "title": "Claude Code Setup"
    },
    {
      "slug": "claude-code-in-action",
      "title": "Claude Code in Action"
    },
    {
      "slug": "enhancements-with-mcp-servers",
      "title": "Enhancements with MCP Servers"
    },
    {
      "slug": "agents-and-workflows",
      "title": "Agents and Workflows"
    },
    {
      "slug": "parallelization-workflows",
      "title": "Parallelization Workflows"
    },
    {
      "slug": "chaining-workflows",
      "title": "Chaining Workflows"
    },
    {
      "slug": "routing-workflows",
      "title": "Routing Workflows"
    },
    {
      "slug": "agents-and-tools",
      "title": "Agents and Tools"
    },
    {
      "slug": "environment-inspection",
      "title": "Environment Inspection"
    },
    {
      "slug": "workflows-vs-agents",
      "title": "Workflows Vs Agents"
    },
    {
      "slug": "quiz-on-agents-and-workflows",
      "title": "Quiz on Agents and Workflows"
    },
    {
      "slug": "final-assessment",
      "title": "Final Assessment"
    }
  ],
  "claude-with-amazon-bedrock": [
    {
      "slug": "overview-of-claude-models",
      "title": "Overview of Claude Models"
    },
    {
      "slug": "accessing-the-api",
      "title": "Accessing the API"
    },
    {
      "slug": "making-a-request",
      "title": "Making a Request"
    },
    {
      "slug": "multi-turn-conversations",
      "title": "Multi Turn Conversations"
    },
    {
      "slug": "system-prompts",
      "title": "System Prompts"
    },
    {
      "slug": "temperature",
      "title": "Temperature"
    },
    {
      "slug": "streaming",
      "title": "Streaming"
    },
    {
      "slug": "controlling-model-output",
      "title": "Controlling Model Output"
    },
    {
      "slug": "structured-data",
      "title": "Structured Data"
    },
    {
      "slug": "quiz-on-working-with-the-api",
      "title": "Quiz on Working with the API"
    },
    {
      "slug": "prompt-evaluation",
      "title": "Prompt Evaluation"
    },
    {
      "slug": "a-typical-eval-workflow",
      "title": "A Typical Eval Workflow"
    },
    {
      "slug": "generating-test-datasets",
      "title": "Generating Test Datasets"
    },
    {
      "slug": "running-the-eval",
      "title": "Running the Eval"
    },
    {
      "slug": "model-based-grading",
      "title": "Model Based Grading"
    },
    {
      "slug": "code-based-grading",
      "title": "Code Based Grading"
    },
    {
      "slug": "quiz-on-prompt-evaluations",
      "title": "Quiz on Prompt Evaluations"
    },
    {
      "slug": "prompt-engineering",
      "title": "Prompt Engineering"
    },
    {
      "slug": "being-clear-and-direct",
      "title": "Being Clear and Direct"
    },
    {
      "slug": "being-specific",
      "title": "Being Specific"
    },
    {
      "slug": "structure-with-xml-tags",
      "title": "Structure with XML Tags"
    },
    {
      "slug": "providing-examples",
      "title": "Providing Examples"
    },
    {
      "slug": "quiz-on-prompt-engineering",
      "title": "Quiz on Prompt Engineering"
    },
    {
      "slug": "introducing-tool-use",
      "title": "Introducing Tool Use"
    },
    {
      "slug": "tool-functions",
      "title": "Tool Functions"
    },
    {
      "slug": "json-schema-for-tools",
      "title": "JSON Schema for Tools"
    },
    {
      "slug": "handling-tool-use-responses",
      "title": "Handling Tool Use Responses"
    },
    {
      "slug": "running-tool-functions",
      "title": "Running Tool Functions"
    },
    {
      "slug": "sending-tool-results",
      "title": "Sending Tool Results"
    },
    {
      "slug": "multi-turn-conversations-with-tools",
      "title": "Multi Turn Conversations with Tools"
    },
    {
      "slug": "adding-multiple-tools",
      "title": "Adding Multiple Tools"
    },
    {
      "slug": "batch-tool-use",
      "title": "Batch Tool Use"
    },
    {
      "slug": "structured-data-with-tools",
      "title": "Structured Data with Tools"
    },
    {
      "slug": "flexible-tool-extraction",
      "title": "Flexible Tool Extraction"
    },
    {
      "slug": "the-text-editor-tool",
      "title": "The Text Editor Tool"
    },
    {
      "slug": "quiz-on-tool-use",
      "title": "Quiz on Tool Use"
    },
    {
      "slug": "introducing-retrieval-augmented-generation",
      "title": "Introducing Retrieval Augmented Generation"
    },
    {
      "slug": "text-chunking-strategies",
      "title": "Text Chunking Strategies"
    },
    {
      "slug": "text-embeddings",
      "title": "Text Embeddings"
    },
    {
      "slug": "the-full-rag-flow",
      "title": "The Full RAG Flow"
    },
    {
      "slug": "implementing-the-rag-flow",
      "title": "Implementing the RAG Flow"
    },
    {
      "slug": "bm25-lexical-search",
      "title": "BM25 Lexical Search"
    },
    {
      "slug": "a-multi-search-rag-pipeline",
      "title": "A Multi Search RAG Pipeline"
    },
    {
      "slug": "reranking-results",
      "title": "Reranking Results"
    },
    {
      "slug": "contextual-retrieval",
      "title": "Contextual Retrieval"
    },
    {
      "slug": "quiz-on-retrieval-augmented-generation",
      "title": "Quiz on Retrieval Augmented Generation"
    },
    {
      "slug": "extended-thinking",
      "title": "Extended Thinking"
    },
    {
      "slug": "image-support",
      "title": "Image Support"
    },
    {
      "slug": "pdf-support",
      "title": "PDF Support"
    },
    {
      "slug": "citations",
      "title": "Citations"
    },
    {
      "slug": "prompt-caching",
      "title": "Prompt Caching"
    },
    {
      "slug": "rules-of-prompt-caching",
      "title": "Rules of Prompt Caching"
    },
    {
      "slug": "quiz-on-features-of-claude",
      "title": "Quiz on Features of Claude"
    },
    {
      "slug": "introducing-mcp",
      "title": "Introducing MCP"
    },
    {
      "slug": "mcp-clients",
      "title": "MCP Clients"
    },
    {
      "slug": "project-setup",
      "title": "Project Setup"
    },
    {
      "slug": "defining-tools-with-mcp",
      "title": "Defining Tools with MCP"
    },
    {
      "slug": "the-server-inspector",
      "title": "The Server Inspector"
    },
    {
      "slug": "implementing-a-client",
      "title": "Implementing a Client"
    },
    {
      "slug": "defining-resources",
      "title": "Defining Resources"
    },
    {
      "slug": "accessing-resources",
      "title": "Accessing Resources"
    },
    {
      "slug": "defining-prompts",
      "title": "Defining Prompts"
    },
    {
      "slug": "prompts-in-the-client",
      "title": "Prompts in the Client"
    },
    {
      "slug": "mcp-review",
      "title": "MCP Review"
    },
    {
      "slug": "quiz-on-model-context-protocol",
      "title": "Quiz on Model Context Protocol"
    },
    {
      "slug": "claude-code-in-action",
      "title": "Claude Code in Action"
    },
    {
      "slug": "enhancements-with-mcp-servers",
      "title": "Enhancements with MCP Servers"
    },
    {
      "slug": "parallelizing-claude-code",
      "title": "Parallelizing Claude Code"
    },
    {
      "slug": "automated-debugging",
      "title": "Automated Debugging"
    },
    {
      "slug": "computer-use",
      "title": "Computer Use"
    },
    {
      "slug": "how-computer-use-works",
      "title": "How Computer Use Works"
    },
    {
      "slug": "qualities-of-agents",
      "title": "Qualities of Agents"
    },
    {
      "slug": "final-assessment-quiz",
      "title": "Final Assessment Quiz"
    }
  ],
  "claude-with-google-cloud-s-vertex-ai": [
    {
      "slug": "accessing-the-api",
      "title": "Accessing the API"
    },
    {
      "slug": "vertex-ai-setup",
      "title": "VERTEX AI Setup"
    },
    {
      "slug": "making-a-request",
      "title": "Making a Request"
    },
    {
      "slug": "multi-turn-conversations",
      "title": "Multi Turn Conversations"
    },
    {
      "slug": "system-prompts",
      "title": "System Prompts"
    },
    {
      "slug": "temperature",
      "title": "Temperature"
    },
    {
      "slug": "response-streaming",
      "title": "Response Streaming"
    },
    {
      "slug": "controlling-model-output",
      "title": "Controlling Model Output"
    },
    {
      "slug": "structured-data",
      "title": "Structured Data"
    },
    {
      "slug": "quiz-on-accessing-claude-with-the-api",
      "title": "Quiz on Accessing Claude with the API"
    },
    {
      "slug": "prompt-evaluation",
      "title": "Prompt Evaluation"
    },
    {
      "slug": "a-typical-eval-workflow",
      "title": "A Typical Eval Workflow"
    },
    {
      "slug": "generating-test-datasets",
      "title": "Generating Test Datasets"
    },
    {
      "slug": "running-the-eval",
      "title": "Running the Eval"
    },
    {
      "slug": "model-based-grading",
      "title": "Model Based Grading"
    },
    {
      "slug": "code-based-grading",
      "title": "Code Based Grading"
    },
    {
      "slug": "quiz-on-prompt-evaluation",
      "title": "Quiz on Prompt Evaluation"
    },
    {
      "slug": "prompt-engineering",
      "title": "Prompt Engineering"
    },
    {
      "slug": "being-clear-and-direct",
      "title": "Being Clear and Direct"
    },
    {
      "slug": "being-specific",
      "title": "Being Specific"
    },
    {
      "slug": "structure-with-xml-tags",
      "title": "Structure with XML Tags"
    },
    {
      "slug": "providing-examples",
      "title": "Providing Examples"
    },
    {
      "slug": "quiz-on-prompt-engineering-techniques",
      "title": "Quiz on Prompt Engineering Techniques"
    },
    {
      "slug": "introducing-tool-use",
      "title": "Introducing Tool Use"
    },
    {
      "slug": "project-overview",
      "title": "Project Overview"
    },
    {
      "slug": "tool-functions",
      "title": "Tool Functions"
    },
    {
      "slug": "tool-schemas",
      "title": "Tool Schemas"
    },
    {
      "slug": "handling-message-blocks",
      "title": "Handling Message Blocks"
    },
    {
      "slug": "sending-tool-results",
      "title": "Sending Tool Results"
    },
    {
      "slug": "multi-turn-conversations-with-tools",
      "title": "Multi Turn Conversations with Tools"
    },
    {
      "slug": "implementing-multiple-turns",
      "title": "Implementing Multiple Turns"
    },
    {
      "slug": "using-multiple-tools",
      "title": "Using Multiple Tools"
    },
    {
      "slug": "the-batch-tool",
      "title": "The Batch Tool"
    },
    {
      "slug": "tools-for-structured-data",
      "title": "Tools for Structured Data"
    },
    {
      "slug": "the-text-edit-tool",
      "title": "The Text Edit Tool"
    },
    {
      "slug": "the-web-search-tool",
      "title": "The Web Search Tool"
    },
    {
      "slug": "quiz-on-tool-use-with-claude",
      "title": "Quiz on Tool Use with Claude"
    },
    {
      "slug": "introducing-retrieval-augmented-generation",
      "title": "Introducing Retrieval Augmented Generation"
    },
    {
      "slug": "text-chunking-strategies",
      "title": "Text Chunking Strategies"
    },
    {
      "slug": "text-embeddings",
      "title": "Text Embeddings"
    },
    {
      "slug": "the-full-rag-flow",
      "title": "The Full RAG Flow"
    },
    {
      "slug": "implementing-the-rag-flow",
      "title": "Implementing the RAG Flow"
    },
    {
      "slug": "bm25-lexical-search",
      "title": "BM25 Lexical Search"
    },
    {
      "slug": "a-multi-index-rag-pipeline",
      "title": "A Multi Index RAG Pipeline"
    },
    {
      "slug": "reranking-results",
      "title": "Reranking Results"
    },
    {
      "slug": "contextual-retrieval",
      "title": "Contextual Retrieval"
    },
    {
      "slug": "quiz-on-retrieval-augmented-generation",
      "title": "Quiz on Retrieval Augmented Generation"
    },
    {
      "slug": "extended-thinking",
      "title": "Extended Thinking"
    },
    {
      "slug": "image-support",
      "title": "Image Support"
    },
    {
      "slug": "citations",
      "title": "Citations"
    },
    {
      "slug": "prompt-caching",
      "title": "Prompt Caching"
    },
    {
      "slug": "rules-of-prompt-caching",
      "title": "Rules of Prompt Caching"
    },
    {
      "slug": "prompt-caching-in-action",
      "title": "Prompt Caching in Action"
    },
    {
      "slug": "quiz-on-features-of-claude",
      "title": "Quiz on Features of Claude"
    },
    {
      "slug": "introducing-mcp",
      "title": "Introducing MCP"
    },
    {
      "slug": "mcp-clients",
      "title": "MCP Clients"
    },
    {
      "slug": "project-setup",
      "title": "Project Setup"
    },
    {
      "slug": "defining-tools-with-mcp",
      "title": "Defining Tools with MCP"
    },
    {
      "slug": "the-server-inspector",
      "title": "The Server Inspector"
    },
    {
      "slug": "implementing-a-client",
      "title": "Implementing a Client"
    },
    {
      "slug": "defining-resources",
      "title": "Defining Resources"
    },
    {
      "slug": "accessing-resources",
      "title": "Accessing Resources"
    },
    {
      "slug": "defining-prompts",
      "title": "Defining Prompts"
    },
    {
      "slug": "prompts-in-the-client",
      "title": "Prompts in the Client"
    },
    {
      "slug": "mcp-review",
      "title": "MCP Review"
    },
    {
      "slug": "quiz-on-model-context-protocol",
      "title": "Quiz on Model Context Protocol"
    },
    {
      "slug": "agents-and-workflows",
      "title": "Agents and Workflows"
    },
    {
      "slug": "parallelization-workflows",
      "title": "Parallelization Workflows"
    },
    {
      "slug": "chaining-workflows",
      "title": "Chaining Workflows"
    },
    {
      "slug": "routing-workflows",
      "title": "Routing Workflows"
    },
    {
      "slug": "agents-and-tools",
      "title": "Agents and Tools"
    },
    {
      "slug": "environment-inspection",
      "title": "Environment Inspection"
    },
    {
      "slug": "workflows-vs-agents",
      "title": "Workflows Vs Agents"
    },
    {
      "slug": "quiz-on-agents-and-workflows",
      "title": "Quiz on Agents and Workflows"
    },
    {
      "slug": "final-assessment-quiz",
      "title": "Final Assessment Quiz"
    }
  ],
  "introduction-to-model-context-protocol": [
    {
      "slug": "introducing-mcp",
      "title": "Introducing MCP"
    },
    {
      "slug": "mcp-clients",
      "title": "MCP Clients"
    },
    {
      "slug": "defining-tools-with-mcp",
      "title": "Defining Tools with MCP"
    },
    {
      "slug": "the-server-inspector",
      "title": "The Server Inspector"
    },
    {
      "slug": "implementing-a-client",
      "title": "Implementing a Client"
    },
    {
      "slug": "defining-resources",
      "title": "Defining Resources"
    },
    {
      "slug": "accessing-resources",
      "title": "Accessing Resources"
    },
    {
      "slug": "defining-prompts",
      "title": "Defining Prompts"
    },
    {
      "slug": "prompts-in-the-client",
      "title": "Prompts in the Client"
    },
    {
      "slug": "final-assessment-on-mcp",
      "title": "Final Assessment on MCP"
    },
    {
      "slug": "mcp-review",
      "title": "MCP Review"
    }
  ],
  "model-context-protocol-advanced-topics": [
    {
      "slug": "sampling",
      "title": "Sampling"
    },
    {
      "slug": "sampling-walkthrough",
      "title": "Sampling Walkthrough"
    },
    {
      "slug": "log-and-progress-notifications",
      "title": "Log and Progress Notifications"
    },
    {
      "slug": "notifications-walkthrough",
      "title": "Notifications Walkthrough"
    },
    {
      "slug": "roots",
      "title": "Roots"
    },
    {
      "slug": "roots-walkthrough",
      "title": "Roots Walkthrough"
    },
    {
      "slug": "json-message-types",
      "title": "JSON Message Types"
    },
    {
      "slug": "the-stdio-transport",
      "title": "The Stdio Transport"
    },
    {
      "slug": "the-streamablehttp-transport",
      "title": "The Streamablehttp Transport"
    },
    {
      "slug": "streamablehttp-in-depth",
      "title": "Streamablehttp in Depth"
    },
    {
      "slug": "state-and-the-streamablehttp-transport",
      "title": "State and the Streamablehttp Transport"
    },
    {
      "slug": "assessment-on-mcp-concepts",
      "title": "Assessment on MCP Concepts"
    }
  ],
  "ai-fluency-framework-foundations": [
    {
      "slug": "introduction-to-ai-fluency",
      "title": "Introduction to AI Fluency"
    },
    {
      "slug": "why-do-we-need-ai-fluency",
      "title": "Why Do We Need AI Fluency"
    },
    {
      "slug": "the-4d-framework",
      "title": "The 4D Framework"
    },
    {
      "slug": "generative-ai-fundamentals",
      "title": "Generative AI Fundamentals"
    },
    {
      "slug": "capabilities-limitations",
      "title": "Capabilities Limitations"
    },
    {
      "slug": "a-closer-look-at-delegation",
      "title": "A Closer Look at Delegation"
    },
    {
      "slug": "project-planning-and-delegation",
      "title": "Project Planning and Delegation"
    },
    {
      "slug": "a-closer-look-at-description",
      "title": "A Closer Look at Description"
    },
    {
      "slug": "effective-prompting-techniques",
      "title": "Effective Prompting Techniques"
    },
    {
      "slug": "a-closer-look-at-discernment",
      "title": "A Closer Look at Discernment"
    },
    {
      "slug": "the-description-discernment-loop",
      "title": "The Description Discernment Loop"
    },
    {
      "slug": "a-closer-look-at-diligence",
      "title": "A Closer Look at Diligence"
    },
    {
      "slug": "conclusion",
      "title": "Conclusion"
    },
    {
      "slug": "certificate-of-completion",
      "title": "Certificate of Completion"
    },
    {
      "slug": "additional-activities",
      "title": "Additional Activities"
    }
  ],
  "ai-capabilities-and-limitations": [
    {
      "slug": "intro-to-ai-capabilities-and-limitations",
      "title": "Intro to AI Capabilities and Limitations"
    },
    {
      "slug": "what-we-mean-by-ai",
      "title": "What We Mean by AI"
    },
    {
      "slug": "how-ai-gets-its-character",
      "title": "How AI Gets Its Character"
    },
    {
      "slug": "next-token-prediction",
      "title": "Next Token Prediction"
    },
    {
      "slug": "try-it-out",
      "title": "Try It Out"
    },
    {
      "slug": "knowledge",
      "title": "Knowledge"
    },
    {
      "slug": "try-it-out-31vzkl2dgi907",
      "title": "Try It Out"
    },
    {
      "slug": "working-memory",
      "title": "Working Memory"
    },
    {
      "slug": "try-it-out-q7hdjm9twcbt",
      "title": "Try It Out"
    },
    {
      "slug": "steerability",
      "title": "Steerability"
    },
    {
      "slug": "try-it-out-y02xgkpa6wa7",
      "title": "Try It Out"
    },
    {
      "slug": "when-properties-collide",
      "title": "When Properties Collide"
    },
    {
      "slug": "next-steps",
      "title": "Next Steps"
    },
    {
      "slug": "course-quiz",
      "title": "Course Quiz"
    }
  ],
  "claude-101": [
    {
      "slug": "what-is-claude",
      "title": "What Is Claude"
    },
    {
      "slug": "your-first-conversation-with-claude",
      "title": "Your First Conversation with Claude"
    },
    {
      "slug": "getting-better-results",
      "title": "Getting Better Results"
    },
    {
      "slug": "claude-desktop-app-chat-cowork-code",
      "title": "Claude Desktop App Chat Cowork Code"
    },
    {
      "slug": "introduction-to-projects",
      "title": "Introduction to Projects"
    },
    {
      "slug": "creating-with-artifacts",
      "title": "Creating with Artifacts"
    },
    {
      "slug": "working-with-skills",
      "title": "Working with Skills"
    },
    {
      "slug": "connecting-your-tools",
      "title": "Connecting Your Tools"
    },
    {
      "slug": "enterprise-search",
      "title": "Enterprise Search"
    },
    {
      "slug": "research-mode-for-deep-dives",
      "title": "Research Mode for Deep Dives"
    },
    {
      "slug": "claude-in-action-use-cases-by-role",
      "title": "Claude in Action Use Cases by Role"
    },
    {
      "slug": "other-ways-to-work-with-claude",
      "title": "Other Ways to Work with Claude"
    },
    {
      "slug": "what-s-next",
      "title": "What's Next"
    },
    {
      "slug": "certificate-of-completion",
      "title": "Certificate of Completion"
    }
  ],
  "introduction-to-claude-cowork": [
    {
      "slug": "what-is-cowork",
      "title": "What Is Cowork"
    },
    {
      "slug": "getting-set-up",
      "title": "Getting Set Up"
    },
    {
      "slug": "scheduled-tasks",
      "title": "Scheduled Tasks"
    },
    {
      "slug": "the-task-loop",
      "title": "The Task Loop"
    },
    {
      "slug": "research-analysis-at-scale",
      "title": "Research Analysis at Scale"
    },
    {
      "slug": "giving-cowork-context",
      "title": "Giving Cowork Context"
    },
    {
      "slug": "file-document-tasks",
      "title": "File Document Tasks"
    },
    {
      "slug": "plugins-cowork-as-a-specialist",
      "title": "Plugins Cowork As a Specialist"
    },
    {
      "slug": "claude-in-chrome",
      "title": "Claude in Chrome"
    },
    {
      "slug": "claude-for-microsoft-365",
      "title": "Claude for Microsoft 365"
    },
    {
      "slug": "permissions-usage-choosing-your-model",
      "title": "Permissions Usage Choosing Your Model"
    },
    {
      "slug": "validating-skills-for-plugins",
      "title": "Validating Skills for Plugins"
    },
    {
      "slug": "share-what-you-build-with-your-team",
      "title": "Share What You Build with Your Team"
    },
    {
      "slug": "troubleshooting-next-steps",
      "title": "Troubleshooting Next Steps"
    },
    {
      "slug": "quiz-on-claude-cowork",
      "title": "Quiz on Claude Cowork"
    }
  ],
  "teaching-ai-fluency": [
    {
      "slug": "welcome-approaches-to-teaching-ai-fluency",
      "title": "Welcome Approaches to Teaching AI Fluency"
    },
    {
      "slug": "the-delegation-diligence-loop",
      "title": "The Delegation Diligence Loop"
    },
    {
      "slug": "the-description-discernment-loop",
      "title": "The Description Discernment Loop"
    },
    {
      "slug": "how-do-we-assess-the-4ds",
      "title": "How Do We Assess the 4ds"
    },
    {
      "slug": "designing-assignments-for-ai-fluency",
      "title": "Designing Assignments for AI Fluency"
    },
    {
      "slug": "ai-s-impact-and-your-discipline",
      "title": "Ai's Impact and Your Discipline"
    },
    {
      "slug": "applying-discipline-expertise-to-ai-fluency",
      "title": "Applying Discipline Expertise to AI Fluency"
    },
    {
      "slug": "certificate-of-completion",
      "title": "Certificate of Completion"
    }
  ],
  "ai-fluency-for-builders": [
    {
      "slug": "ai-fluency-for-builders",
      "title": "AI Fluency for Builders"
    },
    {
      "slug": "the-4d-framework",
      "title": "The 4D Framework"
    },
    {
      "slug": "ai-capabilities-and-limitations",
      "title": "AI Capabilities and Limitations"
    },
    {
      "slug": "delegation-the-builder-s-toolkit",
      "title": "Delegation the Builder's Toolkit"
    },
    {
      "slug": "description-building-great-things",
      "title": "Description Building Great Things"
    },
    {
      "slug": "discernment-for-code",
      "title": "Discernment for Code"
    },
    {
      "slug": "discernment-for-user-experience",
      "title": "Discernment for User Experience"
    },
    {
      "slug": "stand-behind-what-you-build",
      "title": "Stand Behind What You Build"
    },
    {
      "slug": "closure-looking-forward",
      "title": "Closure Looking Forward"
    },
    {
      "slug": "course-quiz",
      "title": "Course Quiz"
    }
  ],
  "ai-fluency-for-educators": [
    {
      "slug": "introduction-to-ai-fluency-for-educators",
      "title": "Introduction to AI Fluency for Educators"
    },
    {
      "slug": "ai-fluency-framework-review",
      "title": "AI Fluency Framework Review"
    },
    {
      "slug": "applying-ai-fluency-to-course-design-and-learning-outcomes",
      "title": "Applying AI Fluency to Course Design and Learning Outcomes"
    },
    {
      "slug": "applying-ai-fluency-to-learning-materials-and-assignments",
      "title": "Applying AI Fluency to Learning Materials and Assignments"
    },
    {
      "slug": "certificate-of-completion",
      "title": "Certificate of Completion"
    }
  ],
  "ai-fluency-for-nonprofits": [
    {
      "slug": "welcome-to-ai-fluency-for-nonprofits",
      "title": "Welcome to AI Fluency for Nonprofits"
    },
    {
      "slug": "the-4d-framework",
      "title": "The 4D Framework"
    },
    {
      "slug": "researching-with-ai",
      "title": "Researching with AI"
    },
    {
      "slug": "writing-with-ai",
      "title": "Writing with AI"
    },
    {
      "slug": "understanding-privacy-and-data",
      "title": "Understanding Privacy and Data"
    },
    {
      "slug": "data-analysis-with-ai",
      "title": "Data Analysis with AI"
    },
    {
      "slug": "workflow-augmentation",
      "title": "Workflow Augmentation"
    },
    {
      "slug": "integration",
      "title": "Integration"
    },
    {
      "slug": "next-steps",
      "title": "Next Steps"
    },
    {
      "slug": "course-quiz",
      "title": "Course Quiz"
    }
  ],
  "ai-fluency-for-pk-12-train-the-trainer": [
    {
      "slug": "introduction-from-learner-to-trainer",
      "title": "Introduction from Learner to Trainer"
    },
    {
      "slug": "how-to-use-the-kit",
      "title": "How to Use the Kit"
    },
    {
      "slug": "deck-and-facilitator-guide",
      "title": "Deck and Facilitator Guide"
    },
    {
      "slug": "learner-workbook",
      "title": "Learner Workbook"
    }
  ],
  "ai-fluency-for-k-12-educators": [
    {
      "slug": "how-this-course-was-made",
      "title": "How This Course Was Made"
    },
    {
      "slug": "welcome-to-ai-fluency-for-k-12-educators",
      "title": "Welcome to AI Fluency for K 12 Educators"
    },
    {
      "slug": "the-4d-framework",
      "title": "The 4D Framework"
    },
    {
      "slug": "explore",
      "title": "Explore"
    },
    {
      "slug": "ai-capabilities-and-limitations",
      "title": "AI Capabilities and Limitations"
    },
    {
      "slug": "creating-high-quality-ai-outputs-in-your-teaching-practice",
      "title": "Creating High Quality AI Outputs in Your Teaching Practice"
    },
    {
      "slug": "ethics-responsible-use",
      "title": "Ethics Responsible Use"
    },
    {
      "slug": "ai-s-constitution-pedagogy-and-you",
      "title": "Ai's Constitution Pedagogy and You"
    },
    {
      "slug": "tying-it-all-together",
      "title": "Tying It All Together"
    },
    {
      "slug": "closure-and-enrichment",
      "title": "Closure and Enrichment"
    },
    {
      "slug": "course-quiz",
      "title": "Course Quiz"
    }
  ],
  "ai-fluency-for-small-businesses": [
    {
      "slug": "ai-fluency-for-small-businesses",
      "title": "AI Fluency for Small Businesses"
    },
    {
      "slug": "the-4d-framework",
      "title": "The 4D Framework"
    },
    {
      "slug": "ai-capabilities-and-limits",
      "title": "AI Capabilities and Limits"
    },
    {
      "slug": "explore",
      "title": "Explore"
    },
    {
      "slug": "researching-with-ai",
      "title": "Researching with AI"
    },
    {
      "slug": "using-data-with-ai",
      "title": "Using Data with AI"
    },
    {
      "slug": "tying-it-all-together",
      "title": "Tying It All Together"
    },
    {
      "slug": "human-in-the-loop",
      "title": "Human in the Loop"
    },
    {
      "slug": "closure-and-looking-forward",
      "title": "Closure and Looking Forward"
    },
    {
      "slug": "course-quiz",
      "title": "Course Quiz"
    }
  ],
  "ai-fluency-for-students": [
    {
      "slug": "welcome-to-ai-fluency-for-students",
      "title": "Welcome to AI Fluency for Students"
    },
    {
      "slug": "ai-fluency-framework",
      "title": "AI Fluency Framework"
    },
    {
      "slug": "ai-as-a-learning-partner",
      "title": "AI As a Learning Partner"
    },
    {
      "slug": "ai-in-career-planning",
      "title": "AI in Career Planning"
    },
    {
      "slug": "being-the-human-in-the-loop",
      "title": "Being the Human in the Loop"
    },
    {
      "slug": "certificate-of-completion",
      "title": "Certificate of Completion"
    }
  ]
};
