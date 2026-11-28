import hljs from "highlight.js";
import { escapeHtml } from "@/lib/escape-html";

/** Classes on the code-block root element in both live pages and preview. */
export const CODE_BLOCK_CLASS =
  "my-xxl rounded-lg overflow-hidden border border-border-default bg-surface-container-high";

/**
 * Fields accepted by the code-block renderer. Typed loosely because drafts
 * come from model JSON: fields may be missing or wrong-typed at runtime.
 */
export interface CodeBlockFields {
  code?: unknown;
  language?: unknown;
  filename?: unknown;
}

/**
 * Render the inner markup (header + highlighted snippet) of a typed
 * `{ type: "code" }` content block.
 *
 * Shared by ContentBlocks (live pages) and ContentPreview (admin). Prose
 * strings that embed fenced code still go through marked in markdown.ts;
 * this helper covers typed code blocks only. It deliberately does not pass
 * through markdown: mdBlock's math preprocessing would rewrite `\(...\)`,
 * `$$...$$`, and LaTeX inside a snippet before the fence is parsed.
 */
export function renderCodeBlockInnerHtml(block: CodeBlockFields): string {
  const code = typeof block.code === "string" ? block.code : "";
  const language = typeof block.language === "string" ? block.language.trim() : "";
  const filename = typeof block.filename === "string" ? block.filename.trim() : "";

  const lang = (language || "plaintext").toLowerCase().replace(/[^a-z0-9_+.#-]/g, "") || "plaintext";

  const highlighted = (() => {
    try {
      if (hljs.getLanguage(lang)) {
        return hljs.highlight(code, { language: lang }).value;
      }
      return hljs.highlightAuto(code).value;
    } catch {
      return escapeHtml(code);
    }
  })();

  return `<div class="flex items-center gap-sm px-xl py-sm bg-surface-container-high border-b border-border-default">
    <div class="flex gap-xs">
      <div class="w-3 h-3 rounded-full bg-error/50"></div>
      <div class="w-3 h-3 rounded-full bg-accent-orange/50"></div>
      <div class="w-3 h-3 rounded-full bg-secondary/50"></div>
    </div>
    ${filename ? `<span class="ml-md font-sora text-xs text-on-surface-muted">${escapeHtml(filename)}</span>` : ""}
    ${language ? `<span class="ml-auto font-sora text-xs text-on-surface-muted">${escapeHtml(language)}</span>` : ""}
  </div>
  <div class="relative">
    <pre class="overflow-x-auto p-xl text-sm leading-relaxed"><code class="hljs language-${lang}">${highlighted}</code></pre>
  </div>`;
}

/** Full code-block markup for contexts that inject a whole HTML fragment. */
export function renderCodeBlockHtml(block: CodeBlockFields): string {
  return `<div class="${CODE_BLOCK_CLASS}">${renderCodeBlockInnerHtml(block)}</div>`;
}
