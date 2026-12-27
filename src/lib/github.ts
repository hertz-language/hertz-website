import { organization, repositories } from '../data/repositories';

const API = 'https://api.github.com';
const headers: HeadersInit = { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', ...(import.meta.env.GITHUB_TOKEN ? { Authorization: `Bearer ${import.meta.env.GITHUB_TOKEN}` } : {}) };
async function github<T>(path: string): Promise<T> {
  const response = await fetch(`${API}${path}`, { headers, signal: AbortSignal.timeout(9000) });
  if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
  return response.json() as Promise<T>;
}
export type GithubRepo = { name: string; full_name: string; html_url: string; description: string | null; stargazers_count: number; open_issues_count: number; default_branch: string; archived: boolean };
export type GithubUser = { login: string; avatar_url: string; html_url: string; type?: string };
export type GithubContributor = GithubUser & { contributions: number };
export type GithubRelease = { id: number; tag_name: string; name: string | null; html_url: string; body: string | null; published_at: string | null; prerelease: boolean; draft: boolean; assets: { name: string; size: number; browser_download_url: string; content_type: string }[] };
export type GithubIssue = { id: number; number: number; title: string; html_url: string; state: string; created_at: string; updated_at: string; comments: number; labels: { name: string; color: string }[]; user: GithubUser | null; pull_request?: { url: string } };
export async function getRepositories(): Promise<GithubRepo[]> {
  try { return await github<GithubRepo[]>(`/orgs/${organization}/repos?per_page=100&sort=updated`).then(data => data.filter(repo => repositories.some(item => item.name === repo.name))); }
  catch { return []; }
}
export async function getContributors(): Promise<(GithubContributor & { repositories: string[] })[]> {
  const lists = await Promise.all(repositories.map(async repo => { try { return { repo: repo.name, data: await github<GithubContributor[]>(`/repos/${organization}/${repo.name}/contributors?per_page=100`) }; } catch { return { repo: repo.name, data: [] }; } }));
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
  return Promise.all(repositories.filter(repo=>repo.releases).map(async repo => { try { const releases = await github<GithubRelease[]>(`/repos/${organization}/${repo.name}/releases?per_page=10`); return { repository: repo.name, releases: releases.filter(x => !x.draft) }; } catch (error) { return { repository: repo.name, releases: [], error: error instanceof Error ? error.message : 'GitHub API unavailable' }; } }));
}
export async function getIssues(): Promise<(GithubIssue & { repository: string })[]> {
  const lists = await Promise.all(repositories.map(async repo => { try { return { repository: repo.name, data: await github<GithubIssue[]>(`/repos/${organization}/${repo.name}/issues?state=all&per_page=30&sort=updated&direction=desc`) }; } catch { return { repository: repo.name, data: [] }; } }));
  return lists.flatMap(({ repository, data }) => data.filter(x => !x.pull_request).map(x => ({ ...x, repository }))).sort((a,b) => Date.parse(b.updated_at) - Date.parse(a.updated_at));
}
