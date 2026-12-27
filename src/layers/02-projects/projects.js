export const featuredProjects = [
  {
    name: 'AI Codebase Onboarder',
    type: 'AI developer tooling',
    visual: 'onboarder',
    images: [
      'projects/landing.webp',
      'projects/how-it-works (1).webp',
      'projects/analysis.webp',
      'projects/onboarding-guide.webp',
    ],
    tags: ['GitHub repository', 'LLM analysis', 'Groq · Gemini · Ollama'],
    summary: 'Turns a public GitHub repository into a practical onboarding guide, so developers can find the entry points, understand modules, and follow key flows sooner.',
    decisions: [
      'Filter the repository before analysis to keep model context focused.',
      'Select at most 40 files for LLM analysis.',
      'Validate every generated file path against the source repository.',
    ],
    evidence: 'In the React benchmark, 4,897 relevant files were filtered from 7,213 scanned, with up to 40 selected for LLM analysis.',
    stats: [
      { value: 4897, label: 'relevant files filtered' },
      { value: 40, label: 'max files for analysis' },
      { value: 3, label: 'model providers' },
    ],
    links: [
      { label: 'Live demo', href: 'https://ai-codebase-onboarder.vercel.app/' },
      { label: 'Source code', href: 'https://github.com/shreyes27/ai-codebase-onboarder' },
    ],
  },
  {
    name: 'GitNexus - MCP Server',
    type: 'GitHub analytics · local MCP',
    visual: 'gitnexus',
    images: [
      'projects/signin.webp',
      'projects/dashboard.webp',
      'projects/mcp-server (2).webp',
      'projects/analysis-tools.webp',
    ],
    tags: ['GitHub analytics', 'Local MCP server', 'Read-only tools'],
    tools: ['Repository health', 'Duplicate issues', 'Commit impact', 'CI failures', 'PR reviews', 'Contributor activity'],
    summary: 'A GitHub dashboard and local MCP server that help developers understand repository health, activity, and change risk from one place.',
    decisions: [
      'Expose six read-only analysis tools through a local MCP server.',
      'Let local MCP clients request repository analysis directly.',
      'Present analysis results in a GitHub dashboard.',
    ],
    evidence: 'One project, two ways to explore it: a visual dashboard and six read-only tools for local MCP clients.',
    stats: [
      { value: 6, label: 'read-only analysis tools' },
      { value: 2, label: 'dashboard + local MCP' },
    ],
    links: [
      { label: 'Live dashboard', href: 'https://gitnexus-delta.vercel.app/' },
      { label: 'Source code', href: 'https://github.com/shreyes27/Gitnexus' },
    ],
  },
];