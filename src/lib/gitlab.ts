const GITLAB_BASE = 'https://gitlab.com/api/v4';

export interface GitLabConfig {
  projectId: string; // e.g. "username/repo-name"
  token: string;     // Personal access token — never stored
}

export interface CreatedIssue {
  issueIid: number;
  issueUrl: string;
  title: string;
}

export async function createIssueWithComponent(
  config: GitLabConfig,
  componentCode: string,
  componentTitle = 'Generated Component'
): Promise<CreatedIssue> {
  const encodedId = encodeURIComponent(config.projectId);

  const description = [
    '## 🔮 PixelForge Generated Component',
    '',
    `**Generated via:** PixelForge Live — ${new Date().toLocaleString()}`,
    '**Accessibility:** Auto-scanned before shipping',
    '',
    '### Component Code',
    '',
    '```tsx',
    componentCode,
    '```',
    '',
    '---',
    '',
    '### Next Step',
    '',
    'Comment below to trigger the full pipeline:',
    '',
    '```',
    '@PixelForge launch',
    '```',
    '',
    'This will:',
    '1. Auto-patch any remaining accessibility issues (Claude)',
    '2. Create a branch and commit the component',
    '3. Generate Vitest tests (Claude)',
    '4. Open a Merge Request',
    '5. Post a structured code review (Claude)',
    '6. Run CI (TypeScript + lint + tests)',
    '',
    '*Created automatically by [PixelForge Live](https://pixelforge-live.vercel.app)*',
  ].join('\n');

  const response = await fetch(`${GITLAB_BASE}/projects/${encodedId}/issues`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'PRIVATE-TOKEN': config.token,
    },
    body: JSON.stringify({
      title: `PixelForge: ${componentTitle}`,
      description,
      labels: 'pixelforge,generated,needs-review',
    }),
  });

  if (response.status === 401) {
    throw new Error('Invalid GitLab token. Check scopes: api, read_repository, write_repository.');
  }
  if (response.status === 403) {
    throw new Error('Access denied. Make sure the token has access to this project.');
  }
  if (response.status === 404) {
    throw new Error('Project not found. Check your Project ID (format: username/repo-name).');
  }
  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(
      (err as { message?: string }).message || `GitLab API error: ${response.status}`
    );
  }

  const issue = await response.json();
  return {
    issueIid: issue.iid as number,
    issueUrl: issue.web_url as string,
    title: issue.title as string,
  };
}

export function validateGitLabToken(token: string): boolean {
  return token.startsWith('glpat-') && token.length > 20;
}

export function validateProjectId(id: string): boolean {
  // Accepts: "username/repo", "group/subgroup/repo", or numeric ID
  return /^[\w.-]+\/[\w./%-]+$/.test(id) || /^\d+$/.test(id);
}
