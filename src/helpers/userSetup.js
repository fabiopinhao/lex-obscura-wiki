const { noteTitle, spellIndex, enSpellByUrl, backlinksOf } = require("./userUtils");

function userMarkdownSetup(md) {
  // The md parameter stands for the markdown-it instance used throughout the site generator.
  // Feel free to add any plugin you want here instead of /.eleventy.js

  // Articles put their sections in ### right under the # title, with no ##, so
  // screen readers and outlines saw H1 -> H3. When a note has an H1 and no H2,
  // every heading below the title moves up so the first level under it is H2.
  // The original level stays as a class (lex-h3, lex-h4) and lex.scss keeps the
  // look it had. The sources in 09_WIKI are untouched. (audit, 2026-11-30)
  md.core.ruler.push("lex_promote_headings", (state) => {
    const opens = state.tokens.filter((t) => t.type === "heading_open");
    const levels = opens.map((t) => Number(t.tag.slice(1)));
    if (!levels.includes(1) || levels.includes(2)) return;
    const below = levels.filter((l) => l > 1);
    if (!below.length) return;
    const shift = Math.min(...below) - 2;
    if (shift <= 0) return;
    for (const t of state.tokens) {
      if (t.type !== "heading_open" && t.type !== "heading_close") continue;
      const level = Number(t.tag.slice(1));
      if (level === 1) continue;
      t.tag = `h${level - shift}`;
      if (t.type === "heading_open") t.attrJoin("class", `lex-h${level}`);
    }
  });

  // Blood drop cap (author's decision, 2026-11-30): only on the first paragraph
  // after the H1 when it opens with running text. An italic epigraph ("As
  // Palavras Vivas.") or a paragraph that opens with a link stays without it,
  // which CSS alone could not tell apart. (audit, round 2)
  md.core.ruler.push("lex_dropcap", (state) => {
    const tokens = state.tokens;
    const h1 = tokens.findIndex((t) => t.type === "heading_close" && t.tag === "h1");
    if (h1 < 0) return;
    const open = tokens[h1 + 1];
    const inline = tokens[h1 + 2];
    if (!open || open.type !== "paragraph_open" || !inline || inline.type !== "inline") return;
    const first = (inline.children || [])[0];
    if (!first || first.type !== "text" || !/^\s*[“"'‘«(]?\p{L}/u.test(first.content)) return;
    open.attrJoin("class", "lex-dropcap");
  });
}
function userEleventySetup(eleventyConfig) {
  // Notes are exported without a `title` in the frontmatter, so the template
  // falls back to the file slug ("arothistar", "Home"). Take the title from the
  // note's own H1 instead: it feeds <title>, search, backlinks and the TOC.
  eleventyConfig.addGlobalData("eleventyComputed.title", () => (data) => {
    const inputPath = (data.page && data.page.inputPath) || "";
    if (!inputPath.replace(/\\/g, "/").includes("/notes/")) {
      return undefined;
    }
    return noteTitle(data) || data.page.fileSlug;
  });

  // "Pages that cite this one" with count, top ten and groups by section.
  eleventyConfig.addFilter("lexBacklinks", (graph, url, lang) => backlinksOf(graph, url, lang));

  // Finds the collection item of a spell so its rendered body can be shown
  // inside the page of its school.
  eleventyConfig.addFilter("lexNoteBySlug", (notes, folder, slug, dir) => {
    const end = `/${dir || "_wiki"}/${folder}/${slug}.md`;
    return (notes || []).find((n) => n.inputPath.replace(/\\/g, "/").endsWith(end));
  });

  // Body of a spell as a block of the school page: no H1 of its own, inner
  // headings one level below the spell name, and no heading ids (ten spells
  // would repeat id="custo" on the same page).
  eleventyConfig.addFilter("lexSpellBody", (html) =>
    (html || "")
      .replace(/<h1[^>]*>[\s\S]*?<\/h1>/, "")
      .replace(/ class="lex-dropcap"/, "")
      .replace(/<(\/?)h[2-4]\b[^>]*>/g, (m, close) => `<${close}h4>`)
  );

  // On phones the collapsible "On this page" came before the title, so a
  // reader met the navigation before knowing where they were. It is rendered
  // in beforeContent, ahead of the note's H1; move it to right after the H1.
  // (audit, round 2, 2026-11-30)
  eleventyConfig.addTransform("lex-toc-after-title", function (content) {
    const out = (this.page && this.page.outputPath) || "";
    if (!out.endsWith(".html")) return content;
    const toc = content.match(/<details class="lex-toc-mobile">[\s\S]*?<\/details>/);
    if (!toc) return content;
    const rest = content.replace(toc[0], "");
    const h1 = rest.search(/<\/h1>/);
    if (h1 < 0) return content;
    const at = h1 + "</h1>".length;
    return rest.slice(0, at) + toc[0] + rest.slice(at);
  });

  // Links to a spell point to its block in the school page.
  eleventyConfig.addTransform("lex-spell-links", function (content) {
    const out = (this.page && this.page.outputPath) || "";
    if (!out.endsWith(".html")) return content;
    const { byUrl } = spellIndex();
    const enUrl = enSpellByUrl();
    return content.replace(/href="(\/(?:(?:wiki|pt)\/)?feiticos\/[^"#]+\/)"/g, (m, url) =>
      byUrl[url] ? `href="${byUrl[url]}"` : enUrl[url] ? `href="${enUrl[url]}"` : m
    );
  });
}
exports.userMarkdownSetup = userMarkdownSetup;
exports.userEleventySetup = userEleventySetup;
