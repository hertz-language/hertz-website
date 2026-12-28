import { organization, repositories } from '../data/repositories';

const API = 'https://api.github.com';
const headers: HeadersInit = { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', ...(import.meta.env.GITHUB_TOKEN ? { Authorization: 'Bearer ' + import.meta.env.GITHUB_TOKEN } : {}) };

async function github<T>(path: string): Promise<T> {
  const response = await fetch(API + path, { headers, signal: AbortSignal.timeout(9000) });
  if (!response.ok) {
    const message = response.status === 403 && response.headers.get('x-ratelimit-remaining') === '0' ? 'GitHub API rate limit reached' : 'GitHub API returned ' + response.status;
    throw Object.assign(new Error(message), { status: response.status });
  }
  return response.json() as Promise<T>;
}

async function githubPages<T>(path: string, maxPages = 100): Promise<T[]> {
  const records: T[] = [];
  for (let page = 1; page <= maxPages; page++) {
    const separator = path.includes('?') ? '&' : '?';
    const batch = await github<T[]>(path + separator + 'per_page=100&page=' + page);
    records.push(...batch);
    if (batch.length < 100) break;
    if (page === maxPages) throw new Error('GitHub API pagination safety limit reached; results may be incomplete.');
  }
  return records;
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'GitHub API unavailable';
}

export type GithubRepo = { name: string; full_name: string; html_url: string; description: string | null; stargazers_count: number; open_issues_count: number; default_branch: string; archived: boolean };
export type GithubUser = { login: string; avatar_url: string; html_url: string; type?: string };
export type GithubContributor = GithubUser & { contributions: number };
export type GithubRelease = { id: number; tag_name: string; name: string | null; html_url: string; body: string | null; published_at: string | null; prerelease: boolean; draft: boolean; assets: { name: string; size: number; browser_download_url: string; content_type: string }[] };
export type GithubIssue = { id: number; number: number; title: string; html_url: string; state: string; created_at: string; updated_at: string; comments: number; labels: { name: string; color: string }[]; user: GithubUser | null; pull_request?: { url: string } };
export type GithubIssueResult = { issues: (GithubIssue & { repository: string })[]; errors: { repository: string; message: string }[]; fetchedAt: string };
export type GithubPullRequest = { number: number; title: string; html_url: string; state: string; updated_at: string; user: GithubUser | null; draft?: boolean };

export async function getRepositories(): Promise<GithubRepo[]> {
  try { return (await github<GithubRepo[]>('/orgs/' + organization + '/repos?per_page=100&sort=updated')).filter(repo => repositories.some(item => item.name === repo.name)); }
  catch { return []; }
}

export async function getContributors(): Promise<(GithubContributor & { repositories: string[] })[]> {
  const lists = await Promise.all(repositories.map(async repo => {
    try { return { repo: repo.name, data: await githubPages<GithubContributor>('/repos/' + organization + '/' + repo.name + '/contributors', 100) }; }
    catch { return { repo: repo.name, data: [] as GithubContributor[] }; }
  }));
  const map = new Map<string, GithubContributor & { repositories: string[] }>();
  for (const { repo, data } of lists) for (const person of data) {
    if (person.type === 'Bot') continue;
    const existing = map.get(person.login);
    if (existing) { existing.contributions += person.contributions; existing.repositories.push(repo); }
    else map.set(person.login, { ...person, repositories: [repo] });
  }
  return [...map.values()].sort((a,b) => b.contributions - a.contributions);
}

export async function getReleases(): Promise<{ repository: string; releases: GithubRelease[]; error?: string }[]> {
  return Promise.all(repositories.filter(repo=>repo.releases).map(async repo => {
    try { return { repository: repo.name, releases: await githubPages<GithubRelease>('/repos/' + organization + '/' + repo.name + '/releases', 1) }; }
    catch (error) { return { repository: repo.name, releases: [], error: errorMessage(error) }; }
  }));
}

export async function getIssues(): Promise<(GithubIssue & { repository: string })[]> {
  const lists = await Promise.all(repositories.map(async repo => {
    try { return { repository: repo.name, data: await githubPages<GithubIssue>('/repos/' + organization + '/' + repo.name + '/issues?state=all&sort=updated&direction=desc') }; }
    catch { return { repository: repo.name, data: [] as GithubIssue[] }; }
  }));
  return lists.flatMap(({ repository, data }) => data.filter(issue => !issue.pull_request).map(issue => ({ ...issue, repository }))).sort((a,b) => Date.parse(b.updated_at) - Date.parse(a.updated_at));
}

export async function getGoodFirstIssues(): Promise<GithubIssueResult> {
  const allowed = repositories.filter(repo => repo.name !== '.github');
  const results = await Promise.all(allowed.map(async repo => {
    try {
      const issues = await githubPages<GithubIssue>('/repos/' + organization + '/' + repo.name + '/issues?state=open&labels=good%20first%20issue&sort=updated&direction=desc', 100);
      return { repository: repo.name, issues: issues.filter(issue => !issue.pull_request), error: null as string | null };
    } catch (error) { return { repository: repo.name, issues: [] as GithubIssue[], error: errorMessage(error) }; }
  }));
  return {
    issues: results.flatMap(result => result.issues.map(issue => ({ ...issue, repository: result.repository }))),
    errors: results.filter(result => result.error).map(result => ({ repository: result.repository, message: result.error! })),
    fetchedAt: new Date().toISOString(),
  };
}

export async function getPullRequests(): Promise<{ items: (GithubPullRequest & { repository: string })[]; errors: { repository: string; message: string }[] }> {
  const results = await Promise.all(repositories.filter(repo => repo.name !== '.github').map(async repo => {
    try { return { repository: repo.name, items: await githubPages<GithubPullRequest>('/repos/' + organization + '/' + repo.name + '/pulls?state=all&sort=updated&direction=desc', 100), error: null as string | null }; }
    catch (error) { return { repository: repo.name, items: [] as GithubPullRequest[], error: errorMessage(error) }; }
  }));
  return {
    items: results.flatMap(result => result.items.map(item => ({ ...item, repository: result.repository }))),
    errors: results.filter(result => result.error).map(result => ({ repository: result.repository, message: result.error! })),
  };
}
