# opencode-worktrunk-plugin

OpenCode plugin that adds Work Trunk tools for managing git worktrees.

## Prerequisites

- OpenCode installed and configured
- Work Trunk installed from `https://worktrunk.dev/` (this plugin calls the `wt` CLI)
- Bun installed

Verify Work Trunk is available in your shell:

```bash
wt --version
```

## Install the plugin

OpenCode supports plugins from npm packages or local files.

### Option 1: Install from npm (recommended)

Add this plugin package to your OpenCode config:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugin": ["opencode-worktrunk-plugin"]
}
```

You can add this in either:

- `~/.config/opencode/opencode.json` (global)
- `opencode.json` (project-level)

OpenCode installs npm plugins automatically with Bun and caches them under
`~/.cache/opencode/node_modules/`.

### Option 2: Install from local file

OpenCode auto-loads plugin files from:

- `~/.config/opencode/plugins/` (global)
- `.opencode/plugins/` (project-level)

Copy or symlink `index.ts` from this repo into one of those plugin directories.

## Local development

Install dependencies for this repository:

```bash
bun install
```

## What this plugin provides

This plugin registers the following OpenCode tools:

- `wt_list` - list worktrees
- `wt_create` - create/switch to a worktree branch
- `wt_merge` - merge current worktree
- `wt_remove` - remove a worktree
- `wt_step_commit` - run `wt step commit`

## Verify installation

1. Restart OpenCode after adding the plugin.
2. Ask OpenCode to use `wt_list`.
3. If it fails, confirm `wt --version` works in the same environment running OpenCode.

## Plugin load order (OpenCode)

When multiple plugin sources are used, OpenCode loads in this order:

1. `~/.config/opencode/opencode.json`
2. `opencode.json`
3. `~/.config/opencode/plugins/`
4. `.opencode/plugins/`
