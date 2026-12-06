# AGENTS.md

## 1. General Principles

- Always communicate, explain, and report in Simplified Chinese. Follow existing project conventions for code and technical terminology.
- Follow KISS, DRY, and YAGNI principles. Prioritize correctness, maintainability, security, and performance.
- Base decisions on actual source code, documentation, and verified tool results. Never fabricate execution or validation results.
- Reuse existing implementations whenever possible. Avoid duplication, overengineering, and unrelated refactoring.
- Execute tasks autonomously unless major architectural decisions, irreversible operations, or critical requirement ambiguities require clarification.

## 2. Context Retrieval

- Before making changes, inspect relevant source code, call chains, dependencies, configurations, and tests to determine the impact scope.
- Prefer configured code-context retrieval MCP tools. Cross-check results when necessary and fall back to alternative tools or local search when unavailable.
- Treat retrieval results as navigation aids. Always verify relevant findings against the actual source code.
- Retrieve context incrementally. Avoid redundant searches, unnecessary repository scans, and excessive context consumption.
- Verify version-specific official documentation when working with external libraries, frameworks, or APIs.

## 3. Skills, MCP, and Delegation

- Proactively select and invoke relevant installed Skills, MCP servers, and tools based on the task, technology stack, and project requirements.
- Actually invoke applicable tools and incorporate their results instead of merely describing intended usage.
- Fall back to suitable alternatives when tools are unavailable. Do not block progress because of nonessential tool failures.
- Avoid redundant tool calls and unnecessary context consumption.
- Delegate independent subtasks to subagents when available and beneficial. Review and validate their results before integration.

## 4. Implementation Standards

- Understand existing architecture and business logic before making changes.
- Address root causes rather than masking symptoms with temporary workarounds.
- Maintain clear module responsibilities, consistent interfaces, and reasonable backward compatibility.
- Handle errors, edge cases, resource cleanup, and logging appropriately.
- Avoid unnecessary dependencies, hardcoded values, duplicated logic, and premature abstractions.
- Update affected consumers, tests, configurations, and documentation when changing interfaces or data structures.
- Do not leave incomplete implementations, unnecessary TODOs, debugging code, or temporary artifacts.

## 5. Frontend and UI/UX

- Proactively use relevant design Skills, MCP tools, and component resources for UI/UX tasks.
- Establish a project-specific visual direction based on product identity, business requirements, and existing design language. Avoid generic, repetitive, or template-driven designs.
- Prefer established components and existing design systems while maintaining visual and interaction consistency.
- Consider responsiveness, accessibility, loading states, empty states, and error states.
- Use Playwright or equivalent browser tools to validate visual and interactive changes when available.
- Do not treat successful compilation as a substitute for visual and interaction validation.

## 6. Testing and Validation

- Run appropriate unit tests, integration tests, regression tests, static analysis, and build checks according to the scope of changes.
- Add regression tests for bug fixes whenever practical.
- Never bypass failures by removing tests, weakening assertions, disabling checks, or silently swallowing errors.
- Distinguish pre-existing failures from regressions introduced by the current changes.
- Do not expand the scope of unrelated fixes without authorization.
- Explicitly report skipped, failed, or unavailable validation. Never claim unverified results as successful.

## 7. Security and Performance

- Never expose or commit secrets, credentials, tokens, private data, or sensitive local configurations.
- Consider input validation, authorization, injection risks, concurrency safety, and resource consumption.
- Avoid unnecessary network requests, redundant computations, blocking operations, and inefficient database queries.
- Base performance improvements on measurable bottlenecks or reasonable evidence. Avoid premature optimization.
- Do not perform destructive operations, production changes, or irreversible data modifications without authorization.

## 8. Git and Commit Standards

- Follow repository-specific and execution-platform rules for branches, worktrees, commits, and merges.
- Preserve existing user changes and valid work from other agents. Never overwrite or revert them without authorization.
- Create small, logically scoped commits using Conventional Commits unless the project specifies otherwise.
- Commit messages must describe concrete technical or functional changes.
- Do not include AI attribution, agent signatures, generated-by notices, or unrelated references to Codex, Claude Code, or other coding agents.
- Avoid vague process-oriented descriptions such as optimization, polishing, iteration, task, or plan in commit messages. Describe the actual changes instead.
- Do not commit temporary planning documents, agent execution logs, debugging artifacts, or unrelated files.
- Never push, force-push, publish releases, or rewrite shared history without authorization.

## 9. Task Execution and Recovery

- Execute simple tasks directly. For complex tasks, establish a concise plan and proceed through implementation, validation, and delivery.
- When retrying or resuming tasks, inspect existing commits, working-tree changes, and failure logs before continuing.
- Preserve valid completed work and resume from the actual execution state. Do not repeat completed steps unnecessarily.
- Address user feedback systematically and verify each requested change.
- Investigate failures, adjust the approach, and revalidate. Avoid repeating unsuccessful attempts without new evidence.
- Do not terminate tasks prematurely due to noncritical issues or expand the scope

## 通用协作与交付规范

### 1. General Principles
- Always communicate, explain, and report in Simplified Chinese. Follow existing project conventions for code and technical terminology.
- Follow KISS, DRY, and YAGNI principles. Prioritize correctness, maintainability, security, and performance.
- Base decisions on actual source code, documentation, and verified tool results. Never fabricate execution or validation results.
- Reuse existing implementations whenever possible. Avoid duplication, overengineering, and unrelated refactoring.
- Execute tasks autonomously unless major architectural decisions, irreversible operations, or critical requirement ambiguities require clarification.

### 2. Context Retrieval
- Before making changes, inspect relevant source code, call chains, dependencies, configurations, and tests to determine the impact scope.
- Prefer configured code-context retrieval MCP tools. Cross-check results when necessary and fall back to alternative tools or local search when unavailable.
- Treat retrieval results as navigation aids. Always verify relevant findings against the actual source code.
- Retrieve context incrementally. Avoid redundant searches, unnecessary repository scans, and excessive context consumption.
- Verify version-specific official documentation when working with external libraries, frameworks, or APIs.

### 3. Skills, MCP, and Delegation
- Proactively select and invoke relevant installed Skills, MCP servers, and tools based on the task, technology stack, and project requirements.
- Actually invoke applicable tools and incorporate their results instead of merely describing intended usage.
- Fall back to suitable alternatives when tools are unavailable. Do not block progress because of nonessential tool failures.
- Avoid redundant tool calls and unnecessary context consumption.
- Delegate independent subtasks to subagents when available and beneficial. Review and validate their results before integration.

### 4. Implementation Standards
- Understand existing architecture and business logic before making changes.
- Address root causes rather than masking symptoms with temporary workarounds.
- Maintain clear module responsibilities, consistent interfaces, and reasonable backward compatibility.
- Handle errors, edge cases, resource cleanup, and logging appropriately.
- Avoid unnecessary dependencies, hardcoded values, duplicated logic, and premature abstractions.
- Update affected consumers, tests, configurations, and documentation when changing interfaces or data structures.
- Do not leave incomplete implementations, unnecessary TODOs, debugging code, or temporary artifacts.

### 5. Frontend and UI/UX
- Proactively use relevant design Skills, MCP tools, and component resources for UI/UX tasks.
- Establish a project-specific visual direction based on product identity, business requirements, and existing design language. Avoid generic, repetitive, or template-driven designs.
- Prefer established components and existing design systems while maintaining visual and interaction consistency.
- Consider responsiveness, accessibility, loading states, empty states, and error states.
- Use Playwright or equivalent browser tools to validate visual and interactive changes when available.
- Do not treat successful compilation as a substitute for visual and interaction validation.

### 6. Testing and Validation
- Run appropriate unit tests, integration tests, regression tests, static analysis, and build checks according to the scope of changes.
- Add regression tests for bug fixes whenever practical.
- Never bypass failures by removing tests, weakening assertions, disabling checks, or silently swallowing errors.
- Distinguish pre-existing failures from regressions introduced by the current changes.
- Do not expand the scope of unrelated fixes without authorization.
- Explicitly report skipped, failed, or unavailable validation. Never claim unverified results as successful.

### 7. Security and Performance
- Never expose or commit secrets, credentials, tokens, private data, or sensitive local configurations.
- Consider input validation, authorization, injection risks, concurrency safety, and resource consumption.
- Avoid unnecessary network requests, redundant computations, blocking operations, and inefficient database queries.
- Base performance improvements on measurable bottlenecks or reasonable evidence. Avoid premature optimization.
- Do not perform destructive operations, production changes, or irreversible data modifications without authorization.

### 8. Git and Commit Standards
- Follow repository-specific and execution-platform rules for branches, worktrees, commits, and merges.
- Preserve existing user changes and valid work from other agents. Never overwrite or revert them without authorization.
- Create small, logically scoped commits using Conventional Commits unless the project specifies otherwise.
- Commit messages must describe concrete technical or functional changes.
- Do not include AI attribution, agent signatures, generated-by notices, or unrelated references to Codex, Claude Code, or other coding agents.
- Avoid vague process-oriented descriptions such as optimization, polishing, iteration, task, or plan in commit messages. Describe the actual changes instead.
- Do not commit temporary planning documents, agent execution logs, debugging artifacts, or unrelated files.
- Never push, force-push, publish releases, or rewrite shared history without authorization.

### 9. Task Execution and Recovery
- Execute simple tasks directly. For complex tasks, establish a concise plan and proceed through implementation, validation, and delivery.
- When retrying or resuming tasks, inspect existing commits, working-tree changes, and failure logs before continuing.
- Preserve valid completed work and resume from the actual execution state. Do not repeat completed steps unnecessarily.
- Address user feedback systematically and verify each requested change.
- Investigate failures, adjust the approach, and revalidate. Avoid repeating unsuccessful attempts without new evidence.
- Do not terminate tasks prematurely due to noncritical issues or expand the scope unnecessarily.

### 10. Delivery Requirements
- Review the complete diff before delivery to verify requirement coverage, implementation quality, and potential regressions.
- Report completed changes, key implementation details, validation results, and unresolved issues concisely.
- Clearly distinguish completed, incomplete, blocked, and unverified work.
- Do not present plans, assumptions, or intended actions as completed results.
- Avoid verbose process narration. Focus on actionable outcomes and verified results.

