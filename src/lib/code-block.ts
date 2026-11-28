import hljs from "highlight.js";

/**
 * Fields accepted by the code-block renderer. Typed loosely because drafts
 * come from model JSON: fields may be missing or wrong-typed at runtime.
 */
export interface CodeBlockFields {
  code?: unknown;
  language?: unknown;
  filename?: unknown;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Render a code block to the markup used by live article pages.
 *
 * This is the single code-block renderer: ContentBlocks renders it live and
 * ContentPreview renders it in the admin preview, so the two cannot drift.
 * It deliberately does not pass through markdown: mdBlock's math
 * preprocessing would rewrite `\(...\)`, `$$...$$`, and LaTeX inside a
 * snippet before the fence is parsed.
 */
export function renderCodeBlockHtml(block: CodeBlockFields): string {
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

  return `<div class="my-xxl rounded-lg overflow-hidden border border-border-default bg-surface-container-high">
  <div class="flex items-center gap-sm px-xl py-sm bg-surface-container-high border-b border-border-default">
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
  </div>
</div>`;
}
