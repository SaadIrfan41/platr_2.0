# AI Development Guidelines

This document outlines the essential configurations and best practices for developing the **Shinwari Pizza Hub** project using AI coding agents. Following these guidelines ensures that AI assistants have the correct context, adhere to the latest documentation, and follow specific library conventions (especially for Next.js 15 and Better Auth).

## 1. Next.js Project Configuration for AI Agents
To ensure AI coding agents use up-to-date documentation rather than outdated training data:
- **Expose Documentation Context:** Next.js recommends providing a clear `llms.txt` file or similar context markers at the root of the project to feed current framework paradigms to the agent.
- **App Router & React 19:** Always guide the AI to use Next.js 15 App Router conventions (`app/` directory), Server Components, and Server Actions.

*Reference:* [Next.js AI Agents Guide](https://nextjs.org/docs/app/guides/ai-agents)

## 2. Next.js MCP Server Enablement
The Model Context Protocol (MCP) enables coding agents to access your application state and perform state-aware tasks seamlessly.
- **Setup MCP Server:** We will integrate an MCP Server within the Next.js application to allow AI clients to read the filesystem, access local documentation, and query the app's state dynamically.
- **Workflow:** When an AI agent encounters a complex state or needs current framework docs, it should utilize the MCP Server to fetch the exact context rather than guessing.

*Reference:* [Next.js MCP Guide](https://nextjs.org/docs/app/guides/mcp)

## 3. Better Auth Integration & Conventions
Better Auth implements unique authentication patterns that standard AI agents might not recognize out-of-the-box.
- **Agent Skills:** Better Auth provides a portable instruction file to teach the coding agent project conventions and safe patterns.
- **Installation:** To install the Better Auth skills pack, run:
  ```bash
  npx skills add better-auth/skills
  ```
- **Usage:** This will create a `SKILL.md` (or similar file in a configured skills directory like `.agent/skills.md`). AI agents **must** read this file before attempting any Better Auth implementations or debugging authentication flows.

*Reference:* [Better Auth AI Skills](https://better-auth.com/docs/ai-resources/skills)

## 4. UI Implementation Details
- **shadcn/ui:** We will use `shadcn/ui` for our base components. Agents should use the shadcn CLI (e.g., `npx shadcn@latest add [component]`) to scaffold UI elements.
- **Tailwind CSS & GSAP:** All styling should use Tailwind utility classes. For premium, complex animations, agents should utilize GreenSock (GSAP) rather than standard CSS transitions.

## 5. Package Management
- **Strictly use pnpm:** All package installations and script executions must use `pnpm` instead of `npm` or `yarn`. 
- **Command examples:** Use `pnpm install`, `pnpm add [package]`, `pnpm run dev`, and `pnpm dlx` (instead of `npx` when appropriate).
