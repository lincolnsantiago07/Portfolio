import { useEffect, useMemo, useState } from "react";
import { GITHUB_OWNER } from "../config/site";

const API_URL = `https://api.github.com/users/${encodeURIComponent(
  GITHUB_OWNER
)}/repos?per_page=100&sort=full_name`;

const CACHE_TTL = 5 * 60 * 1000;

// Cache em memória (vale para a sessão da página) e promise compartilhada
// para o StrictMode não disparar duas requisições iguais.
let cache = null;
let inflight = null;

function fetchRepos() {
  if (cache && Date.now() - cache.at < CACHE_TTL) return Promise.resolve(cache.byId);
  if (inflight) return inflight;

  inflight = fetch(API_URL, { headers: { Accept: "application/vnd.github+json" } })
    .then((res) => (res.ok ? res.json() : null))
    .then((list) => {
      if (!Array.isArray(list)) return null;
      const byId = {};
      for (const repo of list) {
        if (!repo || repo.id == null) continue;
        byId[repo.id] = { name: repo.name, url: repo.html_url };
      }
      cache = { at: Date.now(), byId };
      return byId;
    })
    .catch(() => null)
    .finally(() => {
      inflight = null;
    });

  return inflight;
}

/**
 * Busca os repositórios atuais do perfil no GitHub e resolve nome/link de
 * cada projeto pelo ID numérico do repositório (o ID não muda quando o repo
 * é renomeado). Se a API falhar (offline, limite de taxa), mantém os valores
 * de fallback definidos em Projects.js.
 */
export function useProjectRepos(projects) {
  const [byId, setById] = useState(() => cache?.byId ?? null);

  useEffect(() => {
    let alive = true;
    fetchRepos().then((map) => {
      if (alive && map) setById(map);
    });
    return () => {
      alive = false;
    };
  }, []);

  return useMemo(
    () =>
      projects.map((project) => {
        const repo = byId?.[project.repoId];
        if (!repo) return project;
        return { ...project, title: repo.name, repoName: repo.name, repoUrl: repo.url };
      }),
    [projects, byId]
  );
}
