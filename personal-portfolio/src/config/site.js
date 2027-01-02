// Nome/caminho do repositório vêm do build (GitHub Actions); local usa o padrão.
const FALLBACK_REPO_URL = "https://github.com/lincolnsantiago07/Portfolio";

export const BASE_PATH =
  process.env.REACT_APP_BASE_PATH || process.env.PUBLIC_URL || "/Portfolio";

export const REPO_URL = process.env.REACT_APP_REPO_URL || FALLBACK_REPO_URL;

export const REPO_SLUG =
  process.env.REACT_APP_REPO_SLUG || REPO_URL.replace(/^https?:\/\/github\.com\//, "");

// Dono do perfil no GitHub (os repositórios dos projetos são buscados lá).
export const GITHUB_OWNER = REPO_SLUG.split("/")[0] || "lincolnsantiago07";
