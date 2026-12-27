export const organization = 'hertz-language';
export const repositories = [
  { name: 'hertz', label: 'Hertz Language', description: 'Core language specification, Rust workspace and CLI.', kind: 'Core', releases: true },
  { name: 'vscode-hertz', label: 'VS Code Extension', description: 'Editor language support, syntax highlighting and tooling.', kind: 'Editor', releases: true },
  { name: 'hertz-http', label: 'HTTP', description: 'HTTP ecosystem crate and API experiments.', kind: 'Package', releases: true },
  { name: 'hertz-orm', label: 'ORM', description: 'Data mapping and persistence package.', kind: 'Package', releases: true },
  { name: 'hertz-test', label: 'Test', description: 'Testing tools and test infrastructure.', kind: 'Tooling', releases: true },
  { name: 'hertz-ui', label: 'UI', description: 'User-interface ecosystem package.', kind: 'Package', releases: true },
  { name: 'hertz-db', label: 'Database', description: 'Database ecosystem package.', kind: 'Package', releases: true },
  { name: '.github', label: 'Organization profile', description: 'Organization-wide profile and community configuration.', kind: 'Community', releases: false },
] as const;
export type RepositoryName = typeof repositories[number]['name'];
export const repoUrl = (name: string) => `https://github.com/${organization}/${name}`;
