/**
 * Regression check: math preprocessing must not rewrite code.
 *
 * Run: npx tsx scripts/check-math-code.ts
 *
 * Feeds the known corruptions through renderMathDelimiters, then through
 * marked, and asserts the code survives verbatim while math outside code
 * still renders.
 */
import assert from "node:assert/strict";
import { marked } from "marked";
import { renderMathDelimiters } from "../src/lib/markdown";

let checks = 0;

function check(name: string, fn: () => void): void {
  try {
    fn();
  } catch (error) {
    console.error(`FAIL: ${name}`);
    throw error;
  }
  checks += 1;
}

function assertBlockCode(label: string, source: string): void {
  const math = renderMathDelimiters(source);
  assert.equal(math, source, `${label}: math pass changed the source`);
  assert.ok(!math.includes("\u0000"), `${label}: placeholder leaked`);
  const html = marked.parse(math, { async: false }) as string;
  assert.ok(!html.includes("katex"), `${label}: KaTeX leaked into code`);
  assert.ok(!html.includes(`class="text-on-surface"`), `${label}: inline math leaked into code`);
  assert.ok(!html.includes("\u0000"), `${label}: placeholder leaked into HTML`);
}

function assertInlineCode(label: string, source: string): void {
  const math = renderMathDelimiters(source);
  assert.equal(math, source, `${label}: math pass changed the source`);
  assert.ok(!math.includes("\u0000"), `${label}: placeholder leaked`);
  const html = marked.parseInline(math, { async: false }) as string;
  assert.ok(!html.includes("katex"), `${label}: KaTeX leaked into code`);
  assert.ok(!html.includes(`class="text-on-surface"`), `${label}: inline math leaked into code`);
  assert.ok(!html.includes("\u0000"), `${label}: placeholder leaked into HTML`);
}

check("fenced sed snippet", () =>
  assertBlockCode("fenced sed", ["```bash", String.raw`sed "s/\(.*\)/\1/" file.txt`, "```"].join("\n")),
);

check("fenced SQL dollar quoting", () =>
  assertBlockCode(
    "fenced sql",
    ["```sql", "CREATE FUNCTION add(a int) RETURNS int AS $$ SELECT a + 1; $$ LANGUAGE sql;", "```"].join("\n"),
  ),
);

check("fenced LaTeX environment", () =>
  assertBlockCode(
    "fenced latex",
    ["```latex", String.raw`\begin{equation}`, "x = y", String.raw`\end{equation}`, "```"].join("\n"),
  ),
);

check("tilde fence", () =>
  assertBlockCode("tilde fenced", ["~~~", String.raw`\(x\) $$y$$`, "~~~"].join("\n")),
);

check("indented code block", () =>
  assertBlockCode("indented code", '    const s = "$$not math$$";'),
);

check("fenced code inside a blockquote", () =>
  assertBlockCode("blockquote fenced", ["> ```sql", "> SELECT $$body$$;", "> ```"].join("\n")),
);

check("fenced code inside a list item", () =>
  assertBlockCode(
    "list fenced",
    ["- item", "", "  ```bash", String.raw`  sed "s/\(.*\)/\1/" f`, "  ```"].join("\n"),
  ),
);

check("indented code inside a blockquote", () =>
  assertBlockCode(
    "blockquote indented",
    ["> quote", ">", String.raw`>     const s = "\(not math\)";`].join("\n"),
  ),
);

check("inline code span", () =>
  assertInlineCode("inline code", "Use `\\(.*\\)` to match."),
);

check("inline code in a table cell", () =>
  assertBlockCode(
    "table code",
    ["| A | B |", "|---|---|", "| `c \\(d\\)` | text |"].join("\n"),
  ),
);

check("code dollars do not pair with prose math", () => {
  const source = ["```sh", "echo '$$", "```", "", "Prose $$x^2$$ here."].join("\n");
  const math = renderMathDelimiters(source);
  assert.ok(math.includes(["```sh", "echo '$$", "```"].join("\n")), "code block changed");
  assert.ok(math.includes("katex"), "prose math did not render");
});

check("fence followed immediately by prose math", () => {
  const source = ["```sh", "echo hi", "```", String.raw`Math \(a+b\) after`].join("\n");
  const math = renderMathDelimiters(source);
  assert.ok(math.includes("echo hi"), "code changed");
  assert.ok(math.includes("katex"), "math after the fence did not render");
  assert.ok(!math.includes("\u0000"), "placeholder leaked");
});

check("adjacent fenced blocks with math in each", () =>
  assertBlockCode(
    "adjacent fences",
    ["```", "a $$x$$", "```", "```", "b $$y$$", "```"].join("\n"),
  ),
);

check("indented code followed immediately by prose math", () => {
  const source = [String.raw`    const s = "\(x\)";`, String.raw`Math \(a+b\) after`].join("\n");
  const math = renderMathDelimiters(source);
  assert.ok(math.includes(String.raw`\(x\)`), "indented code changed");
  assert.ok(math.includes("katex"), "math after indented code did not render");
  assert.ok(!math.includes("\u0000"), "placeholder leaked");
});

check("fence immediately followed by inline dollar math", () => {
  const source = ["```sh", "echo hi", "```", String.raw`$a \frac{1}{2}$ done`].join("\n");
  const math = renderMathDelimiters(source);
  assert.ok(math.includes("echo hi"), "code changed");
  assert.ok(math.includes("katex"), "inline dollar math after the fence did not render");
  assert.ok(!math.includes("\u0000"), "placeholder leaked");
});

check("inline code immediately followed by inline dollar math", () => {
  const source = "Use `x`" + String.raw`$a \frac{1}{2}$ done`;
  const math = renderMathDelimiters(source);
  assert.ok(math.includes("`x`"), "inline code changed");
  assert.ok(math.includes("katex"), "inline dollar math after code did not render");
  assert.ok(!math.includes("\u0000"), "placeholder leaked");
});

check("inline dollar math spanning a code span stays literal", () => {
  // Control: the same math body matches the inline $...$ regex without code.
  const control = String.raw`Before $a \frac{1}{2} b$ after`;
  assert.ok(
    renderMathDelimiters(control).includes("katex"),
    "fixture does not exercise inline dollar math",
  );

  const source = String.raw`Before $a \frac{1}{2} ` + "`code`" + String.raw` b$ after`;
  const math = renderMathDelimiters(source);
  assert.equal(math, source, "crossing math match changed the source");
  assert.ok(math.includes("`code`"), "inline code changed");
  assert.ok(!math.includes("katex"), "crossing math match rendered");
  assert.ok(!math.includes("\u0000"), "placeholder leaked");
});

check("fence followed immediately by a table row with math", () => {
  const source = ["```", "code", "```", "| A | B |", "|---|---|", String.raw`| \(x\) | y |`].join("\n");
  const math = renderMathDelimiters(source);
  assert.ok(math.includes("code"), "code changed");
  assert.ok(math.includes("katex"), "math in the following table row did not render");
  assert.ok(!math.includes("\u0000"), "placeholder leaked");
});

check("math spanning a masked block leaves the placeholder intact", () => {
  const source = ["Before $$start", "", "```sh", "echo hi", "```", "", "end$$ after"].join("\n");
  const math = renderMathDelimiters(source);
  assert.ok(math.includes("echo hi"), "code changed");
  assert.ok(math.includes("$$start"), "crossing math match was not left literal");
  assert.ok(!math.includes("katex"), "crossing math match rendered");
  assert.ok(!math.includes("\u0000"), "placeholder leaked");
});

check("math outside code still renders", () => {
  for (const source of [
    String.raw`\(x^2\)`,
    "$$x^2$$",
    String.raw`\[\frac{1}{2}\]`,
    String.raw`\begin{equation}x = y\end{equation}`,
  ]) {
    const math = renderMathDelimiters(source);
    assert.ok(math.includes("katex"), `${source} did not render`);
  }
});

check("currency and shell dollars stay literal", () => {
  for (const source of ["$7,000 to $12,000", "echo $1 ${HOME}", "cost is $5 and $10"]) {
    const math = renderMathDelimiters(source);
    assert.equal(math, source, `${source} changed`);
    assert.ok(!math.includes("katex"), `${source} rendered as math`);
  }
});

console.log(`math/code masking: ${checks} checks passed`);
