// Starts `next dev --turbopack` and warms up all pages in the background.
import { spawn } from "node:child_process";

const isWin = process.platform === "win32";
const next = spawn(isWin ? "npx.cmd" : "npx", ["next", "dev", "--turbopack"], { stdio: "inherit", shell: isWin });
const warm = spawn(process.execPath, ["scripts/warmup.mjs"], { stdio: "inherit" });
warm.on("error", () => {});

const stop = () => { next.kill(); warm.kill(); process.exit(); };
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
next.on("exit", (code) => process.exit(code ?? 0));
