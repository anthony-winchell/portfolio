"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import CommandPalette from "@/components/CommandPalette";
import { projectFiles, rootFiles } from "@/data/files";
import { site } from "@/data/site";

function locate(pathname) {
  const root = rootFiles.find((file) => file.href === pathname);
  if (root) return `~/${root.name}`;

  const project = projectFiles.find((file) => file.href === pathname);
  // A 404 page is prerendered without knowing its URL, so it can't show one.
  return project ? `~/projects/${project.name}` : "[No Name]";
}

// The filetype Neovim would show, from the file's extension.
const filetypes = { go: "go", md: "markdown", tsx: "typescriptreact" };

function filetype(pathname) {
  if (pathname === "/") return "dashboard";
  const file = [...rootFiles, ...projectFiles].find(
    (item) => item.href === pathname,
  );
  return filetypes[file?.name.split(".").at(-1)] ?? "";
}

// Where the window is in the page, the way Neovim says it: All when the whole
// page fits, Top and Bot at the ends, and a percentage in between.
function useScrollPosition() {
  const [position, setPosition] = useState("Top");

  useEffect(() => {
    function update() {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;

      if (scrollable <= 0) setPosition("All");
      else if (y <= 0) setPosition("Top");
      else if (y >= scrollable - 1) setPosition("Bot");
      else setPosition(`${Math.round((y / scrollable) * 100)}%`);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return position;
}

// INSERT while a text field has focus, NORMAL the rest of the time.
function useMode() {
  const [mode, setMode] = useState("NORMAL");

  useEffect(() => {
    function enter(event) {
      setMode(event.target.matches("input, textarea") ? "INSERT" : "NORMAL");
    }
    function leave() {
      setMode("NORMAL");
    }

    document.addEventListener("focusin", enter);
    document.addEventListener("focusout", leave);
    return () => {
      document.removeEventListener("focusin", enter);
      document.removeEventListener("focusout", leave);
    };
  }, []);

  return mode;
}

export default function StatusLine() {
  const pathname = usePathname();
  const mode = useMode();
  const position = useScrollPosition();
  const type = filetype(pathname);
  const modeColor = mode === "INSERT" ? "bg-green" : "bg-purple";

  return (
    <footer className="sticky bottom-0 z-10 flex items-stretch bg-bg-dark font-mono text-sm">
      <span
        aria-hidden="true"
        className={`segment relative z-[2] hidden py-2 pl-4 font-bold text-bg-dark sm:block ${modeColor}`}
      >
        {mode}
      </span>
      <span className="segment relative z-[1] min-w-0 truncate bg-line py-2 pl-4 text-fg sm:-ml-4 sm:pl-7">
        {locate(pathname)}
      </span>
      <span className="flex-1" />
      <CommandPalette />
      <a
        href={site.github}
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-2 text-cyan -outline-offset-2 hover:text-pink"
      >
        GitHub
      </a>
      <a
        href={`mailto:${site.email}`}
        className="hidden px-4 py-2 text-cyan -outline-offset-2 hover:text-pink sm:block"
      >
        Email
      </a>
      {type && (
        <span
          aria-hidden="true"
          className="segment-end hidden bg-line py-2 pr-7 text-muted lg:block"
        >
          {type}
        </span>
      )}
      <span
        aria-hidden="true"
        className={`segment-end hidden w-24 py-2 pr-4 text-right font-bold text-bg-dark sm:block ${
          type ? "lg:-ml-4" : ""
        } ${modeColor}`}
      >
        {position}
      </span>
    </footer>
  );
}
