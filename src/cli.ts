#!/usr/bin/env bun

import { homedir } from "node:os"
import { dirname } from "node:path"

const CONFIG_PATH = `${homedir()}/.config/opencode/opencode.json`
const TOKEN_PATH = `${homedir()}/.config/moshi/token`
const PLUGIN_SPEC = "opencode-moshi-live"

async function loadConfig(): Promise<Record<string, unknown>> {
  try {
    const file = Bun.file(CONFIG_PATH)
    if (!file.size) return {}
    return await file.json()
  } catch {
    return {}
  }
}

async function saveConfig(config: Record<string, unknown>): Promise<void> {
  await Bun.write(CONFIG_PATH, JSON.stringify(config, null, 2) + "\n")
}

async function ensureParent(path: string): Promise<void> {
  const { mkdir } = await import("node:fs/promises")
  await mkdir(dirname(path), { recursive: true })
}

function getPlugins(config: Record<string, unknown>): string[] {
  return Array.isArray(config.plugin) ? config.plugin.filter((value): value is string => typeof value === "string") : []
}

async function setup(): Promise<void> {
  await ensureParent(CONFIG_PATH)
  const config = await loadConfig()
  const plugins = getPlugins(config).filter((entry) => entry !== PLUGIN_SPEC)
  plugins.push(PLUGIN_SPEC)
  config.plugin = plugins
  await saveConfig(config)
  console.log(`opencode-moshi-live: registered in ${CONFIG_PATH}`)
}

async function uninstall(): Promise<void> {
  await ensureParent(CONFIG_PATH)
  const config = await loadConfig()
  config.plugin = getPlugins(config).filter((entry) => entry !== PLUGIN_SPEC)
  await saveConfig(config)
  console.log(`opencode-moshi-live: removed from ${CONFIG_PATH}`)
}

async function setToken(value: string): Promise<void> {
  await ensureParent(TOKEN_PATH)
  await Bun.write(TOKEN_PATH, value + "\n")
  console.log(`opencode-moshi-live: token saved to ${TOKEN_PATH}`)
}

async function showToken(): Promise<void> {
  try {
    const text = await Bun.file(TOKEN_PATH).text()
    console.log(text.trim() || `no token found (expected at ${TOKEN_PATH})`)
  } catch {
    console.log(`no token found (expected at ${TOKEN_PATH})`)
  }
}

async function main() {
  const command = process.argv[2]

  if (command === "setup") {
    await setup()
    return
  }

  if (command === "uninstall") {
    await uninstall()
    return
  }

  if (command === "token") {
    const value = process.argv[3]
    if (value) {
      await setToken(value)
    } else {
      await showToken()
    }
    return
  }

  console.log("Usage:")
  console.log("  opencode-moshi-live setup")
  console.log("  opencode-moshi-live uninstall")
  console.log("  opencode-moshi-live token [value]")
}

main().catch((error) => {
  console.error("opencode-moshi-live: error:", error)
  process.exit(1)
})
