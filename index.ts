import type { Plugin } from "@opencode-ai/plugin"
import { tool } from "@opencode-ai/plugin"

function text(stream?: ReadableStream<Uint8Array> | null) {
  if (!stream) return ""
  return new Response(stream).text()
}

function message(error: unknown) {
  if (error instanceof Error) return error.message
  return String(error)
}

async function wt(cwd: string, args: string[]) {
  const p = Bun.spawn({
    cmd: ["wt", ...args],
    cwd,
    stdout: "pipe",
    stderr: "pipe",
  })
  const [code, out, err] = await Promise.all([p.exited, text(p.stdout), text(p.stderr)])
  const body = out.trim() || err.trim()
  if (code !== 0) {
    throw new Error(body || `wt ${args.join(" ")} failed`)
  }
  return body
}

export const WorktrunkPlugin: Plugin = async ({ worktree }) => {
  return {
    tool: {
      wt_list: tool({
        description: "List git worktrees with worktrunk",
        args: {},
        async execute(_, ctx) {
          return wt(ctx.worktree || worktree, ["list"])
        },
      }),
      wt_create: tool({
        description: "Create git worktree with worktrunk",
        args: {
          branch: tool.schema.string(),
        },
        async execute(args, ctx) {
          return wt(ctx.worktree || worktree, ["switch", "--create", args.branch, "--yes"])
        },
      }),
      wt_merge: tool({
        description: "Merge current worktree with worktrunk",
        args: {
          target: tool.schema.string().optional(),
          keep: tool.schema.boolean().optional(),
        },
        async execute(args, ctx) {
          const cmd = ["merge", "--yes"]
          if (args.target) cmd.push(args.target)
          if (args.keep) cmd.push("--no-remove")
          return wt(ctx.worktree || worktree, cmd)
        },
      }),
      wt_remove: tool({
        description: "Remove worktree with worktrunk",
        args: {
          branch: tool.schema.string().optional(),
        },
        async execute(args, ctx) {
          const cmd = ["remove", "--yes"]
          if (args.branch) cmd.push(args.branch)
          return wt(ctx.worktree || worktree, cmd)
        },
      }),
      wt_step_commit: tool({
        description: "Commit staged changes with worktrunk",
        args: {},
        async execute(_, ctx) {
          return wt(ctx.worktree || worktree, ["step", "commit", "--yes"])
        },
      }),
    }
  }
}
