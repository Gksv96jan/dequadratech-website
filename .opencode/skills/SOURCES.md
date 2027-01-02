# Skill provenance

All 125 skills in this folder live inside the project (portable SSD). Nothing
was installed into `~/.config/opencode`, `~/.claude`, or `~/.agents`.

| Folder(s) here | Upstream repo | How it got here |
| --- | --- | --- |
| 67 specialist skills (`nextjs-developer`, `react-expert`, `cloud-architect`, …) | https://github.com/farmage/opencode-skills | Copied from upstream `skills/` (same as its `install.sh --local`) |
| 26 workflow skills (`frontend-ui-engineering`, `accessibility-engineering`, `spec-driven-development`, …) | https://github.com/addyosmani/agent-skills | Copied from upstream `skills/` (upstream also ships `.opencode/skills` referencing the same files). Equivalent CLI route: `npx skills add addyosmani/agent-skills` |
| `design-taste-frontend`, `taste-copywriting` | https://github.com/Leonxlnx/taste-skill | Copied from upstream `skills/taste-skill` (renamed to match its frontmatter name `design-taste-frontend`) and `skills/taste-copywriting` |
| 30 SEO skills (`seo` orchestrator + `seo-technical`, `seo-schema`, `seo-sitemap`, `seo-page`, `seo-content`, `seo-local`, `seo-geo`, …) | https://github.com/AgriciDaniel/claude-seo | Copied from upstream `skills/` (MIT). The repo's Claude-specific Python runners under `scripts/` were NOT copied (they expect `${CLAUDE_PLUGIN_ROOT}` paths) — the SKILL.md instructions are portable and agents run equivalent checks with local tools (curl, python, axe). Re-clone upstream to restore scripts |

## Intentionally excluded

`design-taste-frontend/assets/` (~5,500 stock/photo files, ~65 MB logical —
several GB once the exFAT SSD's 1 MiB allocation blocks are counted) was not
copied. The skill's own framework doc states the library may be cut to what a
page uses. Its `SKILL.md`, `references/`, `scripts/`, `library/`, `subskills/`,
and `tools/` are all present. To restore the full asset library on a machine
with APFS/NTFS/ext4: re-clone https://github.com/Leonxlnx/taste-skill and copy
`skills/taste-skill/assets/` into `design-taste-frontend/assets/`.

## Re-install / refresh from scratch

```bash
git clone --depth 1 https://github.com/farmage/opencode-skills /tmp/farmage
cp -R /tmp/farmage/skills/. .opencode/skills/

git clone --depth 1 https://github.com/addyosmani/agent-skills /tmp/addy
cp -R /tmp/addy/skills/. .opencode/skills/

git clone --depth 1 https://github.com/Leonxlnx/taste-skill /tmp/taste
cp -R /tmp/taste/skills/taste-copywriting .opencode/skills/
cp -R /tmp/taste/skills/taste-skill .opencode/skills/design-taste-frontend
rm -rf .opencode/skills/design-taste-frontend/assets   # optional, see above
```

No symlinks are used anywhere: the host SSD is exFAT, which cannot store them
reliably across macOS/Windows. If this folder is ever moved to APFS/NTFS/ext4,
the farmage/addy skills can be linked instead of copied — but copies work
everywhere, so links are optional.

Context7 (docs MCP) is **not** a skill — it is configured per-tool in the
project root: `opencode.json` (OpenCode) and `.mcp.json` (Claude Code and
other MCP clients). Upstream: https://github.com/upstash/context7
