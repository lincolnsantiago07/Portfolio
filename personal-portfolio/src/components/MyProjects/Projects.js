import { useMemo, useState, useEffect, useRef, useCallback } from "react";
import { Container } from "react-bootstrap";
import { ProjectCard } from "../ProjectCard/ProjectCard";
import { PixelIcon } from "../PixelIcon/PixelIcon";
import { Reveal } from "../Reveal/Reveal";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { useProjectRepos } from "../../hooks/useProjectRepos";
import Fuse from "fuse.js";
import styles from "./Projects.module.css";

/** Project images import */

import pokecards from "../../assets/img/webp/pokecards.webp";
import ninjaRegistry from "../../assets/img/webp/ninja-registry.webp";
import pantryApi from "../../assets/img/webp/pantry-api.webp";
import peopleDirectory from "../../assets/img/webp/people-directory.webp";
import premierLeague from "../../assets/img/webp/premier-league.webp";

/** >>> 1) DADOS E OPTIONS FORA DO COMPONENTE (referência estável) */
const PROJECTS = [
  {
    // #1
    title: "Poke-Cards-Tracker",
    description: "Fullstack card catalog with data scraping",
    imgUrl: pokecards,
    category: "Fullstack",
    stack: ["Java", "Spring Boot", "Vite"],
    tags: [
      "spring boot",
      "api",
      "rest",
      "java",
      "postgresql",
      "crud",
      "data scraping",
      "pokemon",
      "pokecards",
      "full stack",
      "vite",
    ],
    repoId: 1056316510,
    repoName: "Poke-Cards-Tracker",
    repoUrl: "https://github.com/lincolnsantiago07/Poke-Cards-Tracker",
  },
  {
    // #2
    title: "CadastroDeNinjas",
    description: "Ninja registry REST API & CRUD",
    imgUrl: ninjaRegistry,
    category: "Back-end",
    stack: ["Java", "Spring Boot", "PostgreSQL"],
    tags: [
      "spring boot",
      "api",
      "rest",
      "java",
      "postgresql",
      "crud",
      "naruto",
      "ninja",
      "registry",
    ],
    repoId: 1050181081,
    repoName: "CadastroDeNinjas",
    repoUrl: "https://github.com/lincolnsantiago07/CadastroDeNinjas",
  },
  {
    // #3
    title: "Cadastro-comida-spring-boot",
    description: "Food inventory REST API & CRUD",
    imgUrl: pantryApi,
    category: "Back-end",
    stack: ["Java", "Spring Boot", "MVC"],
    tags: [
      "spring boot",
      "api",
      "rest",
      "java",
      "postgresql",
      "crud",
      "food",
      "pantry",
      "mvc",
      "comida",
    ],
    repoId: 1042680085,
    repoName: "Cadastro-comida-spring-boot",
    repoUrl: "https://github.com/lincolnsantiago07/Cadastro-comida-spring-boot",
  },
  {
    // #4
    title: "cadastro-usuario-spring-boot",
    description: "User directory REST API & CRUD",
    imgUrl: peopleDirectory,
    category: "Back-end",
    stack: ["Java", "Spring Boot", "PostgreSQL"],
    tags: [
      "spring boot",
      "api",
      "rest",
      "java",
      "postgresql",
      "crud",
      "people",
      "directory",
      "usuario",
    ],
    repoId: 1039309799,
    repoName: "cadastro-usuario-spring-boot",
    repoUrl: "https://github.com/lincolnsantiago07/cadastro-usuario-spring-boot",
  },
  {
    // #5
    title: "Premier-League-Website",
    description: "Football dashboard with data scraping",
    imgUrl: premierLeague,
    category: "Fullstack",
    stack: ["Java", "Spring Boot", "Data scraping"],
    tags: [
      "spring boot",
      "api",
      "rest",
      "java",
      "postgresql",
      "crud",
      "data scraping",
      "premier",
      "football",
      "full stack",
    ],
    repoId: 1052423913,
    repoName: "Premier-League-Website",
    repoUrl: "https://github.com/lincolnsantiago07/Premier-League-Website",
  },
];

const CATEGORIES = ["All", "Front-end", "Back-end", "Fullstack", "Cybersecurity", "Studies"];
const CAT_ICON = {
  All: "diamond",
  "Front-end": "monitor",
  "Back-end": "database",
  Fullstack: "cartridge",
  Cybersecurity: "lock",
  Studies: "terminal",
};

const FUSE_OPTIONS = {
  includeScore: true,
  threshold: 0.35,
  ignoreLocation: true,
  keys: [
    { name: "title", weight: 0.5 },
    { name: "category", weight: 0.18 },
    { name: "description", weight: 0.14 },
    { name: "tags", weight: 0.1 },
    { name: "repoName", weight: 0.08 },
  ],
};

const isTypingTarget = (el) => {
  if (!el) return false;
  const tag = el.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable;
};

export const Projects = () => {
  // ---------- state ----------
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [term, setTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSug, setShowSug] = useState(false);
  const [activeSug, setActiveSug] = useState(-1);
  const inputRef = useRef(null);
  const isWide = useMediaQuery("(min-width: 768px)");

  /** >>> 1.5) REPOS ATUAIS DO GITHUB (nome/link resolvidos pelo ID do repo) */
  const projects = useProjectRepos(PROJECTS);
  const resolvedById = useMemo(
    () => Object.fromEntries(projects.map((p) => [p.repoId, p])),
    [projects]
  );

  /** >>> 2) FUSE (reindexa quando os nomes de repo chegam do GitHub) */
  const fuse = useMemo(() => new Fuse(projects, FUSE_OPTIONS), [projects]);
  const catFuse = useMemo(
    () =>
      new Fuse(CATEGORIES.filter((c) => c !== "All"), {
        threshold: 0.32,
        ignoreLocation: true,
      }),
    []
  );

  /** >>> 3) Funções memorizadas */
  const matchCategoryByText = useCallback(
    (text) => {
      const hit = catFuse.search(text)[0];
      return hit?.item ?? null;
    },
    [catFuse]
  );

  // ---------- sugestões ----------
  useEffect(() => {
    if (!term.trim()) {
      setSuggestions([]);
      setActiveSug(-1);
      return;
    }
    const projSugs = fuse
      .search(term)
      .slice(0, 6)
      .map((r) => ({
        type: "project",
        label: r.item.title,
        payload: r.item.title,
      }));
    const cat = matchCategoryByText(term);
    const catSug = cat ? [{ type: "category", label: `Category: ${cat}`, payload: cat }] : [];
    setSuggestions([...catSug, ...projSugs]);
    setActiveSug(-1);
  }, [term, fuse, matchCategoryByText]);

  // ---------- lista filtrada ----------
  const filtered = useMemo(() => {
    const byText = term.trim() ? fuse.search(term).map((r) => r.item) : projects;

    const byCat =
      selectedCategory === "All" ? byText : byText.filter((p) => p.category === selectedCategory);

    if (term.trim() && byCat.length === 0) {
      const cat = matchCategoryByText(term);
      if (cat) return projects.filter((p) => p.category === cat);
    }
    return byCat;
  }, [term, selectedCategory, fuse, matchCategoryByText, projects]);

  // ---------- handlers ----------
  const handleSelectSuggestion = (sug) => {
    if (sug.type === "category") setSelectedCategory(sug.payload);
    else setTerm(sug.payload);
    setShowSug(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cat = matchCategoryByText(term);
    if (cat) setSelectedCategory(cat);
    setShowSug(false);
  };

  const clearAll = () => {
    setTerm("");
    setSelectedCategory("All");
    setSuggestions([]);
    setActiveSug(-1);
    setShowSug(false);
    inputRef.current?.focus();
  };

  // fecha as sugestões ao rolar a página ou tocar fora da busca
  useEffect(() => {
    if (!showSug) return undefined;
    const onScroll = () => setShowSug(false);
    const onPointerDown = (e) => {
      if (e.target instanceof Element && !e.target.closest("[data-search-root]")) {
        setShowSug(false);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [showSug]);

  // atalhos: "/" foca a busca, "Esc" fecha sugestões
  // (não sequestra a tecla quando o usuário está digitando em outro campo)
  useEffect(() => {
    const onKey = (e) => {
      if (
        e.key === "/" &&
        document.activeElement !== inputRef.current &&
        !isTypingTarget(document.activeElement)
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === "Escape") setShowSug(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const onInputKeyDown = (e) => {
    if (!showSug || suggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveSug((i) => Math.min(i + 1, suggestions.length - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveSug((i) => Math.max(i - 1, 0));
    }
    if (e.key === "Enter" && activeSug >= 0) {
      e.preventDefault();
      handleSelectSuggestion(suggestions[activeSug]);
    }
  };

  const hasSuggestions = showSug && suggestions.length > 0;
  const hasFilters = term.trim() !== "" || selectedCategory !== "All";

  return (
    <section className={styles.section} id="projects" aria-labelledby="projects-heading">
      <Container>
        <div className={styles.layout}>
          <div className={styles.sidebar}>
            <Reveal className={styles.sidebarInner} y={24} amount={0.12}>
              <h2 id="projects-heading" className={styles.title}>
                Projects
              </h2>
              <p className={styles.description}>
                Things I&apos;ve built. Search by name, tag or category, or pick a filter.
              </p>

              <form
                onSubmit={handleSubmit}
                className={styles.searchForm}
                autoComplete="off"
                role="search"
                data-search-root
              >
                <div className={styles.searchBox}>
                  <PixelIcon name="search" size={17} className={styles.searchIcon} />
                  <input
                    ref={inputRef}
                    id="project-search"
                    type="search"
                    value={term}
                    onChange={(e) => {
                      setTerm(e.target.value);
                      setShowSug(true);
                    }}
                    onFocus={() => term && setShowSug(true)}
                    onKeyDown={onInputKeyDown}
                    placeholder="Search tags..."
                    aria-label="Search projects by name, tag or category"
                    role="combobox"
                    aria-expanded={hasSuggestions}
                    aria-controls="project-search-suggestions"
                    aria-autocomplete="list"
                    aria-activedescendant={
                      activeSug >= 0 ? `project-suggestion-${activeSug}` : undefined
                    }
                    enterKeyHint="search"
                    className={styles.searchInput}
                  />
                  {!term && (
                    <span className={styles.kbdHint} aria-hidden="true">
                      <kbd>/</kbd>
                    </span>
                  )}
                  {hasFilters && (
                    <button
                      type="button"
                      className={styles.clearBtn}
                      onClick={clearAll}
                      aria-label="Clear search and filters"
                    >
                      <PixelIcon name="close" size={12} />
                    </button>
                  )}
                </div>

                {hasSuggestions && (
                  <div
                    id="project-search-suggestions"
                    className={styles.suggestions}
                    role="listbox"
                    aria-label="Search suggestions"
                  >
                    {suggestions.map((s, i) => (
                      <button
                        type="button"
                        key={`${s.type}-${s.payload}-${i}`}
                        id={`project-suggestion-${i}`}
                        role="option"
                        aria-selected={i === activeSug}
                        className={`${styles.suggestionItem} ${
                          i === activeSug ? styles.suggestionActive : ""
                        }`}
                        onMouseEnter={() => setActiveSug(i)}
                        onClick={() => handleSelectSuggestion(s)}
                      >
                        <PixelIcon
                          name={s.type === "category" ? "filter" : "cartridge"}
                          size={14}
                          className={styles.suggestionIcon}
                        />
                        <span>{s.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </form>

              <div
                className={styles.categoryChips}
                role="group"
                aria-label="Filter projects by category"
              >
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSelectedCategory(c)}
                    aria-pressed={selectedCategory === c}
                    className={`${styles.chip} ${selectedCategory === c ? styles.chipActive : ""}`}
                  >
                    <PixelIcon name={CAT_ICON[c]} size={13} className={styles.chipIcon} />
                    {c}
                  </button>
                ))}
              </div>

              <div className={styles.resultBar}>
                <span className={styles.resultCount} role="status" aria-live="polite">
                  {filtered.length} project{filtered.length !== 1 ? "s" : ""}
                </span>
                {hasFilters && (
                  <button type="button" className={styles.resetInline} onClick={clearAll}>
                    Clear filters
                  </button>
                )}
              </div>
            </Reveal>
          </div>

          <Reveal className={styles.results} y={28} amount={0.06}>
            {filtered.length > 0 ? (
              <ul className={styles.grid}>
                {filtered.map((project, index) => (
                  <ProjectCard
                    key={project.title}
                    {...(resolvedById[project.repoId] || project)}
                    distance={isWide ? (index % 2 === 0 ? 10 : 22) : 8}
                  />
                ))}
              </ul>
            ) : (
              <div className={styles.emptyState}>
                <PixelIcon name="search" size={30} />
                <p role="status">
                  No projects match {term.trim() ? `“${term.trim()}”` : "these filters"}. Try another
                  tag or category.
                </p>
                <button type="button" className={styles.emptyBtn} onClick={clearAll}>
                  Clear filters
                </button>
              </div>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
};
