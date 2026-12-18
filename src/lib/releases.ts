import { extractSha256Digest, fetchGithubJson } from "#lib/github-json"
import { FALLBACK_DOWNLOAD_VERSION } from "#lib/download-artifact"
import { OFFLINE_INSTALLER } from "#lib/download-page-data"
import { normalizeReleaseVersion } from "#lib/release-visibility"
import fallbackReleases from "#lib/releases-fallback.json"

export interface ChangeItem {
  text: string
  subItems?: Array<string | ChangeItem>
  codeBlock?: string
}

export interface ChangeSection {
  title: string
  changes: ChangeItem[]
}

export interface Release {
  version: string
  date: string
  title: string
  sections: ChangeSection[]
  isPrerelease: boolean
  githubUrl: string
  compareUrl?: string
  tarballs: ReleaseTarball[]
  installer?: ReleaseInstaller
  fullInstaller?: ReleaseInstaller
}

export interface ReleaseTarball {
  name: string
  url: string
  sizeBytes: number
  sha256: string
}

export interface ReleaseInstaller {
  name: string
  url: string
  sizeBytes: number
  sha256: string
}

const customFullInstallers: Record<string, ReleaseInstaller> = {
  "0.5.1": {
    name: "tiles-0.5.1-full-signed.pkg",
    url: "https://download.tiles.run/tiles-0.5.1-full-signed.pkg",
    sizeBytes: 7_539_558_820,
    sha256: "a596d58caf8255fee82222a092dc8a0f1044fb755bc30608ca086fa6b0c7d262",
  },
  "0.5.0": {
    name: "tiles-0.5.0-full-signed.pkg",
    url: "https://download.tiles.run/tiles-0.5.0-full-signed.pkg",
    sizeBytes: 7539078982,
    sha256: "Unavailable",
  },
  "0.4.4": {
    name: "tiles-0.4.4-full-signed.pkg",
    url: "https://download.tiles.run/tiles-0.4.4-full-signed.pkg",
    // Source of truth is the checksum file; size is for display only.
    sizeBytes: 11070278205,
    sha256: "93943329953ddaa08de3c47e65532b5ffddeaf282839d7b95cf263ffeac2c5ab",
  },
  "0.4.5": {
    name: "tiles-0.4.5-full.pkg",
    url: "https://download.tiles.run/tiles-0.4.5-full.pkg",
    sizeBytes: 11070278205,
    sha256: "93943329953ddaa08de3c47e65532b5ffddeaf282839d7b95cf263ffeac2c5ab",
  },
  "0.4.7": {
    name: "tiles-0.4.7-full-signed.pkg",
    url: "https://download.tiles.run/tiles-0.4.7-full-signed.pkg",
    sizeBytes: 11070278205,
    sha256: "e2fa2d5339d356c023fb1c13fba8a6cf099fedad07f684b7b090d59292c91032",
  },
  "0.4.8": {
    name: "tiles-0.4.8-full-signed.pkg",
    url: "https://download.tiles.run/tiles-0.4.8-full-signed.pkg",
    sizeBytes: 11070278205,
    sha256: "63acf5ca1673ad4631bea42454a5ecc45d2efd6cc3863a0e8b0e8a0f90549d49",
  },
  "0.4.9": {
    name: "tiles-0.4.9-full-signed.pkg",
    url: "https://download.tiles.run/tiles-0.4.9-full-signed.pkg",
    sizeBytes: 11070278205,
    sha256: "fc2bbaf0408a3355d3079bf3435a2eba145c63bea48c35d3d14bb4a518a9a748",
  },
  "0.4.15": {
    name: "tiles-0.4.15-full-signed.pkg",
    url: "https://download.tiles.run/tiles-0.4.15-full-signed.pkg",
    sizeBytes: 11070278205,
    sha256: "25d27f6284c67a0818746ef118d57951bded5cb98819754b608eea56ecb",
  },
  "0.4.16": {
    name: "tiles-0.4.16-full-signed.pkg",
    url: "https://download.tiles.run/tiles-0.4.16-full-signed.pkg",
    sizeBytes: 11070278205,
    sha256: "25d27f6284c67a0818746ef118d57951bded5cb98819754b608eea56ecb",
  },
  "0.4.17": {
    name: "tiles-0.4.17-full-signed.pkg",
    url: "https://download.tiles.run/tiles-0.4.17-full-signed.pkg",
    sizeBytes: 7_536_225_216,
    sha256: "bdf9dc950ed40695ef5434776d7a757cff902d9fc5c6961ee301eadf004ce7e9",
  },
  [OFFLINE_INSTALLER.version]: {
    name: OFFLINE_INSTALLER.fileName,
    url: OFFLINE_INSTALLER.downloadUrl,
    sizeBytes: OFFLINE_INSTALLER.binarySizeBytes,
    sha256: OFFLINE_INSTALLER.sha256,
  },
}

// Custom changes to supplement or override GitHub release data
const customSections: Record<string, ChangeSection[]> = {
  "0.5.1": [
    {
      title: "Added",
      changes: [
        {
          text: "The Tiles desktop app for macOS and Linux: the chat window, with the menu bar on a Mac and a tray on Linux. `tiles ui` opens it, or the web UI in the browser when there's no app or display",
        },
        {
          text: "A web UI the daemon serves at `http://127.0.0.1:1730`, to chat, download and pick models, and switch the llama.cpp engine",
        },
        {
          text: "Link your devices and sync chats between them. A linked device can be dialed by its nickname as well as its DID",
        },
        {
          text: "Sign in with an ATmosphere account. Sign-in shows its progress and gives up after five minutes",
        },
        {
          text: "Old chats can be continued, also after Tiles restarts",
        },
        {
          text: "Tiles finds the GPU and downloads the llama.cpp build for it the first time a model runs. `tiles run` asks once before downloading",
        },
        {
          text: "Model downloads resume after a pause or a crash, and each file's SHA-256 is checked",
        },
        {
          text: "Pick the model chats use, and delete downloaded models, including the one in use after unloading it",
        },
        {
          text: "Gemma 4 E2B, E4B, 26B-A4B and 31B, next to the default Gemma 4 12B",
        },
        {
          text: "Keep the Mac awake, also with the lid closed",
        },
        {
          text: "`tiles service install` starts the daemon at login",
        },
        {
          text: "`install.sh --headless` installs only the daemon, without the app and the web UI, for servers",
        },
        {
          text: "Tilekit, the daemon's HTTP API for accounts, sessions, the agent, the inference server, models and engines",
        },
      ],
    },
    {
      title: "Changed",
      changes: [
        {
          text: "Automatic model downloads the appropriate llama.cpp GPU build when missing, including after a reinstall",
        },
        {
          text: "Linux ships one tarball with the CPU build of llama.cpp, instead of one per GPU backend",
        },
        {
          text: "Every platform runs the same upstream llama.cpp release. `load_mode` replaces `no_mmap` in `config.toml`",
        },
        {
          text: "The menu bar is part of the desktop app, and the separate menu bar app is gone",
        },
        {
          text: "Routes that change something are POST and need a JSON content type, so websites can't call the daemon through the browser",
        },
      ],
    },
    {
      title: "Removed",
      changes: [
        {
          text: "The gpt-oss and Qwen Modelfiles",
        },
      ],
    },
    {
      title: "Fixed",
      changes: [
        {
          text: "Starting the inference server waits until it's ready, and stopping it waits until it has exited, so no server is left behind",
        },
        {
          text: "Chats are saved with the right model and account, and a failed save leaves no empty session",
        },
      ],
    },
    {
      title: "Security",
      changes: [
        {
          text: "Updated rustls-webpki, webpki-roots and certifi for the eMudhra CA compromise, plus rustls and h2 advisories",
        },
      ],
    },
  ],
  "0.4.19": [
    {
      title: "Added",
      changes: [
        {
          text: "`--mtp` flag for `tiles run` to enable or disable MTP speculative decoding, persisted to `config.toml` like the other llama flags",
        },
        {
          text: "Model-load warnings from the inference server, such as MTP requested but no MTP head GGUF found, now surface in the CLI as yellow `WARNING:` lines before the input prompt",
        },
      ],
    },
    {
      title: "Changed",
      changes: [
        {
          text: "MTP speculative decoding is now opt-in: it no longer auto-enables when an MTP head GGUF is detected next to the model. Enable it with `mtp = true` under `[llama]` in `config.toml` or per-run with `tiles run --mtp`",
        },
      ],
    },
    {
      title: "Fixed",
      changes: [
        {
          text: "Chances of installing multiple versions of Tiles during `tiles update`",
        },
      ],
    },
  ],
  "0.4.18": [
    {
      title: "Added",
      changes: [
        {
          text: "Vulkan support for llama.cpp, enabling GPU acceleration beyond NVIDIA across vendors on Linux",
        },
      ],
    },
    {
      title: "Fixed",
      changes: [
        {
          text: "MTP speculative decoding being disabled by a hardcoded symlink",
        },
        {
          text: "Tool calls on Linux returning 422 errors after the openresponses-types version bump",
        },
        {
          text: "OAuth callback occasionally failing during ATproto login while waiting on the browser child process",
        },
      ],
    },
  ],
  "0.4.17": [
    {
      title: "Added",
      changes: [
        {
          text: "Quantization selection in Modelfiles with Ollama-style tags, defaulting to Q4_K_M when no quantization is specified",
        },
        {
          text: "MTP speculative decoding now enables automatically when a model includes an MTP head",
        },
        {
          text: "Linux release builds now attach x86_64 tarballs and SHA256 checksums to tagged GitHub releases",
        },
        {
          text: "Scripted offline-installer builds that bundle the default Gemma GGUF and MTP head",
        },
      ],
    },
    {
      title: "Changed",
      changes: [
        {
          text: "Default model switched to Unsloth’s Gemma 4 12B GGUF at Q4_K_M",
        },
        {
          text: "Pi upgraded to v0.84.2 from the upstream badlogic/pi-mono project",
        },
      ],
    },
    {
      title: "Fixed",
      changes: [
        {
          text: "macOS notarization for Pi’s bundled native modules",
        },
        {
          text: "Incomplete cached model snapshots now re-download a missing GGUF instead of failing",
        },
      ],
    },
  ],
  "0.4.16": [
    {
      title: "Added",
      changes: [
        {
          text: "Peer-to-peer remote inference powered by Iroh",
        },
        {
          text: "Inference now runs through llama-server across platforms",
        },
      ],
    },
  ],
  "0.3.0": [
    {
      title: "Fixed",
      changes: [
        {
          text: "Tiles binary startup issue when run from outside a project directory",
        },
        {
          text: "Model not unloading after exiting the REPL",
        },
        {
          text: "Updated Python version to 3.13 for development",
        },
        {
          text: "Enabled basic Linux compatibility",
        },
      ],
    },
    {
      title: "Changed",
      changes: [
        {
          text: "Basic refactoring for implementing multiple inference runtimes",
        },
      ],
    },
  ],
  "0.3.1": [
    {
      title: "Added",
      changes: [
        {
          text: "`--relay-count` / `-r` option for `tiles run` (helps if model gets stuck)",
        },
        {
          text: "CLI shows progress status while downloading models",
        },
        {
          text: "Slash commands and placeholder hint in the REPL",
        },
        {
          text: "Ability to set custom memory location via `tiles memory set-path`",
        },
      ],
    },
    {
      title: "Changed",
      changes: [
        {
          text: "Minor internal refactoring",
        },
      ],
    },
  ],
  "0.4.1": [
    {
      title: "Added",
      changes: [
        {
          text: "Identity system for Tiles",
          subItems: [
            "`tiles account` to show account details",
            "`tiles account create <nickname>` to create root identity and optional nickname",
            "`tiles account set-nickname` to set a nickname for root identity",
          ],
        },
        {
          text: "Updated CLI to include default `tiles` command",
        },
      ],
    },
  ],
  "0.4.0": [
    {
      title: "Added",
      changes: [
        {
          text: "Portable Python runtime in the installer (no system Python required)",
        },
        {
          text: "Bundled default Modelfiles and direct reading of system prompt from Modelfile",
        },
        {
          text: "Support for `gpt-oss-20b` in interactive chat",
        },
        {
          text: "Basic support for the Open Responses API (`/v1/responses`) and REST endpoints",
        },
        {
          text: "Token metrics for model responses in the REPL",
        },
        {
          text: "`-m` flag for `tiles run` to execute Tiles in memory mode (experimental)",
        },
        {
          text: "Tilekit 0.2.0: `optimize` subcommand for automatic system-prompt optimization via DSRs",
        },
      ],
    }
  ],
  "0.4.5": [
    {
      title: "Added",
      changes: [
        {
          text: "P2P device linking v1",
          subItems: [
            "Works on both online and offline networks",
            "`tiles link enable` creates a ticket and listens for link requests",
            "`tiles link enable <ticket>` joins with a ticket shared out-of-band",
            "`tiles link list-peers` shows linked device details, including DID and nickname",
            "`tiles link disable <DID>` unlinks a linked device",
          ],
        },
      ],
    },
    {
      title: "Fixed",
      changes: [
        {
          text: "Permission issues when updating Tiles with `tiles update` after moving the binary from `~/.local/` to `/usr/`",
        },
      ],
    },
  ],
  "0.4.6": [
    {
      title: "Added",
      changes: [
        {
          text: "P2P chat sync",
          subItems: [
            "`tiles sync` starts listening for a sync request from linked peers",
            "`tiles sync <DID>` initiates syncing with a linked peer by DID",
          ],
        },
        {
          text: "At rest encryption for local databases",
        },
      ],
    },
    {
      title: "Fixed",
      changes: [
        {
          text: "Loading issue in the qwen 3.5 series",
        },
      ],
    },
  ],
  "0.4.12": [
    {
      title: "Added",
      changes: [
        {
          text: "Full Linux support, including llama.cpp inference, keychain management, and the network installer",
        },
      ],
    },
    {
      title: "Changed",
      changes: [
        {
          text: "Renamed `tiles server` to `tiles inference` with a `run-background <bool>` subcommand so inference can keep running after the REPL exits",
        },
        {
          text: "Extra tool-call metadata in session records for Tiles sessions hosted on an ATproto PDS",
        },
      ],
    },
  ],
  "0.4.13": [
    {
      title: "Added",
      changes: [
        {
          text: "`tiles run` flags for llama.cpp tuning: `--context-length`, `--gpu-layers`, `--offload-kqv`, and `--batch-size`",
        },
        {
          text: "Daemon `/config` endpoint so the Python inference backend can read Rust-owned Tiles config",
        },
      ],
    },
    {
      title: "Changed",
      changes: [
        {
          text: "Persist llama.cpp settings under `[llama]` in `config.toml` instead of `TILES_LLAMA_CPP_*` environment variables",
        },
        {
          text: "Reload the Linux llama.cpp runner when llama configuration changes, even if the selected model path stays the same",
        },
        {
          text: "Renamed inference controls to `tiles server` with `start`, `stop`, and `daemon` subcommands",
        },
        {
          text: "Switched Harmony handling to `tiles-harmony` across active server manifests",
        },
      ],
    },
    {
      title: "Fixed",
      changes: [
        {
          text: "gpt-oss tool call handling by normalizing malformed tool names and passing tool metadata into Harmony conversation replay",
        },
        {
          text: "Tool-call streaming state handling so final answers and function-call arguments are emitted more reliably",
        },
        {
          text: "Dev Modelfile handling so `cargo run -- run modelfiles/gpt-oss-gguf` no longer depends on a pre-existing copied default Modelfile",
        },
      ],
    },
  ],
  "0.4.14": [
    {
      title: "Added",
      changes: [
        {
          text: "Implemented Tiles plugin system",
          subItems: [
            {
              text: "`tiles plugin install <url / filesystem-path>`, `tiles plugin uninstall <plugin-name>`, `tiles plugin list` (for installed plugins)",
              subItems: [
                {
                  text: "Plugins should be a `.zip` or `.tar.gz` file either hosted or available in local filesystem",
                  codeBlock: `## Plugin folder structure

plugin_name
  - extensions
    - extension_1
      - ...
    - extension_2
      - ...
  - skills
    - skill_1
      - SKILLS.md`,
                },
                {
                  text: "Added skills support via plugins",
                  subItems: [
                    "In repl use `/skills` for list of skills and `$<skill-name>` to use the skill directly. Tiles can use available skills as needed too",
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      title: "Changed",
      changes: [
        {
          text: "Upgraded project dependencies",
        },
      ],
    },
  ],
}

// Override release titles when GitHub release names are not user-facing labels
const customTitles: Record<string, string> = {
  "0.5.2": "Alpha 25",
  "0.5.1": "Alpha 24",
  "0.5.0": "Alpha 24",
  "0.4.19": "Alpha 23",
  "0.4.18": "Alpha 22",
  "0.4.17": "Alpha 21",
  "0.4.1": "Alpha 5",
}

const GITHUB_RELEASES_URL = "https://api.github.com/repos/tilesprivacy/tiles/releases"

/** The fields we read from GitHub's release API, validated before use. */
interface GithubAsset {
  name: string
  size?: number
  digest?: string
}

interface GithubRelease {
  tag_name: string
  name: string | null
  body: string | null
  prerelease: boolean
  published_at: string | null
  html_url: string
  assets: GithubAsset[]
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null

const optionalString = (value: unknown) => (typeof value === "string" ? value : null)

function toGithubAsset(value: unknown): GithubAsset | null {
  if (!isRecord(value) || typeof value.name !== "string") return null
  return {
    name: value.name,
    size: typeof value.size === "number" ? value.size : undefined,
    digest: optionalString(value.digest) ?? undefined,
  }
}

function toGithubRelease(value: unknown): GithubRelease | null {
  if (!isRecord(value) || typeof value.tag_name !== "string") return null
  // html_url becomes a link on the page, so only accept GitHub's own.
  if (!normalizeReleaseVersion(value.tag_name) || typeof value.html_url !== "string") return null
  if (!value.html_url.startsWith("https://github.com/")) return null
  return {
    tag_name: value.tag_name,
    name: optionalString(value.name),
    body: optionalString(value.body),
    prerelease: value.prerelease === true,
    published_at: optionalString(value.published_at),
    html_url: value.html_url,
    assets: Array.isArray(value.assets)
      ? value.assets.map(toGithubAsset).filter((asset): asset is GithubAsset => asset !== null)
      : [],
  }
}

/**
 * GitHub's first page of releases, plus any older release we have hand-written
 * notes or a title for, so those never drop off as new releases are published.
 */
async function fetchGithubReleases(): Promise<GithubRelease[]> {
  const releases = await fetchGithubJson<unknown, GithubRelease[]>(GITHUB_RELEASES_URL, toGithubReleases)

  const listed = new Set(releases.map((release) => normalizeReleaseVersion(release.tag_name)))
  const missing = [...new Set([...Object.keys(customSections), ...Object.keys(customTitles)])].filter(
    (version) => !listed.has(version),
  )
  const extra = await Promise.all(
    missing.map((version) =>
      fetchGithubJson<unknown, GithubRelease | null>(`${GITHUB_RELEASES_URL}/tags/${version}`, toGithubRelease).catch(
        () => null,
      ),
    ),
  )

  return publishedNewestFirst([...releases, ...extra.filter((release): release is GithubRelease => release !== null)])
}

function publishedNewestFirst(releases: GithubRelease[]): GithubRelease[] {
  return releases
    .filter((release) => !release.prerelease)
    .sort((a, b) => Date.parse(b.published_at ?? "") - Date.parse(a.published_at ?? ""))
}

function toGithubReleases(data: unknown): GithubRelease[] {
  return Array.isArray(data)
    ? data.map(toGithubRelease).filter((release): release is GithubRelease => release !== null)
    : []
}

function parseVersion(version: string): number[] {
  return normalizeReleaseVersion(version)
    .split(".")
    .slice(0, 3)
    .map((part) => Number(part) || 0)
}

function compareVersions(a: string, b: string): number {
  const aParts = parseVersion(a)
  const bParts = parseVersion(b)
  for (let i = 0; i < 3; i++) {
    const difference = (aParts[i] ?? 0) - (bParts[i] ?? 0)
    if (difference !== 0) return difference
  }
  return 0
}

function releaseFile(name: string, asset?: GithubAsset): ReleaseInstaller {
  return {
    name,
    url: `https://download.tiles.run/${name}`,
    sizeBytes: asset?.size ?? -1,
    sha256: extractSha256Digest(asset?.digest),
  }
}

function extractTarballs(assets: GithubAsset[]): ReleaseTarball[] {
  return assets.filter((asset) => asset.name.endsWith(".tar.gz")).map((asset) => releaseFile(asset.name, asset))
}

/** Network installers start at 0.4.3; older releases had none. */
function extractInstaller(version: string, assets: GithubAsset[]): ReleaseInstaller | undefined {
  if (compareVersions(version, "0.4.3") < 0) return undefined

  const pkgAsset = assets.find((asset) => asset.name.toLowerCase().endsWith(".pkg"))
  return releaseFile(pkgAsset?.name ?? `tiles-${normalizeReleaseVersion(version)}-signed.pkg`, pkgAsset)
}

function extractCompareUrl(body: string): string | undefined {
  return body.match(/\[([^\]]+)\]\((https:\/\/github\.com\/[^/]+\/[^/]+\/compare\/[^)]+)\)/)?.[2]
}

/** Keep notes and downloads available when GitHub is unreachable or rate-limited. */
function buildOfflineReleases(): Release[] {
  return publishedNewestFirst(toGithubReleases(fallbackReleases)).map(toRelease)
}

// GitHub pagination and hidden releases change the row count, not the alpha number.
function releaseTitle(version: string, name: GithubRelease["name"]): string {
  const key = normalizeReleaseVersion(version)
  if (customTitles[key]) return customTitles[key]
  if (name && normalizeReleaseVersion(name) !== key) return name

  const patch = Number(key.split(".")[2])
  if (/^0\.5\.\d+$/.test(key)) return `Alpha ${23 + patch}` // 0.5.0 and 0.5.1 share Alpha 24.
  if (/^0\.4\.\d+$/.test(key)) return `Alpha ${4 + patch}`
  if (key === "0.3.1") return "Alpha 3"
  if (key === "0.3.0") return "Alpha 2"
  if (key === "0.2.0") return "Alpha 1"
  return version
}

function toRelease(release: GithubRelease): Release {
  const body = release.body ?? ""
  const version = release.tag_name
  const key = normalizeReleaseVersion(version)

  // Hand-written sections override what was parsed from the release body.
  const sections = (customSections[key] ?? extractSections(body)).map((section) => ({
    ...section,
    changes: section.changes.map((change) => normalizeChangeItem(change, section.title)),
  }))

  return {
    version,
    date: release.published_at
      ? new Date(release.published_at).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          timeZone: "UTC",
        })
      : "",
    title: releaseTitle(version, release.name),
    sections,
    isPrerelease: release.prerelease,
    githubUrl: release.html_url,
    compareUrl: extractCompareUrl(body),
    tarballs: extractTarballs(release.assets),
    installer: extractInstaller(version, release.assets),
    fullInstaller: customFullInstallers[key],
  }
}

export async function fetchReleases(): Promise<Release[]> {
  try {
    return (await fetchGithubReleases()).map(toRelease)
  } catch {
    return buildOfflineReleases()
  }
}

/** Only needs GitHub's first page, not the older releases `fetchReleases` adds. */
export async function getLatestReleaseVersion(): Promise<string> {
  try {
    const releases = await fetchGithubJson<unknown, GithubRelease[]>(GITHUB_RELEASES_URL, toGithubReleases)
    const [latest] = publishedNewestFirst(releases)
    return latest ? normalizeReleaseVersion(latest.tag_name) : FALLBACK_DOWNLOAD_VERSION
  } catch {
    return FALLBACK_DOWNLOAD_VERSION
  }
}

const KEEP_A_CHANGELOG_SECTION_ORDER = ["Added", "Changed", "Deprecated", "Removed", "Fixed", "Security"]

const SECTION_TITLE_ALIASES: Record<string, string> = {
  added: "Added",
  add: "Added",
  new: "Added",
  features: "Added",
  changed: "Changed",
  change: "Changed",
  changes: "Changed",
  enhancements: "Changed",
  improved: "Changed",
  improvements: "Changed",
  fixed: "Fixed",
  fixes: "Fixed",
  "bug fixes": "Fixed",
  bugfixes: "Fixed",
  deprecated: "Deprecated",
  removed: "Removed",
  security: "Security",
}

function extractSections(body: string): ChangeSection[] {
  const sections: ChangeSection[] = []
  const lines = body.split("\n")
  let currentSection: ChangeSection | null = null
  let currentChange: ChangeItem | null = null
  let currentMainIndent = 0

  const getOrCreateSection = (rawTitle: string) => {
    const title = normalizeSectionTitle(rawTitle)
    if (!title) {
      return null
    }

    const existing = sections.find((section) => section.title === title)
    if (existing) {
      return existing
    }

    const next = { title, changes: [] }
    sections.push(next)
    return next
  }

  const pushCurrentChange = () => {
    if (currentSection && currentChange) {
      currentSection.changes.push(currentChange)
    }
    currentChange = null
    currentMainIndent = 0
  }

  for (const line of lines) {
    const trimmed = line.trim()
    const indentLevel = line.length - line.trimStart().length

    const sectionHeaderMatch = trimmed.match(/^#{2,6}\s+(.+)$/)
    if (sectionHeaderMatch) {
      pushCurrentChange()
      currentSection = getOrCreateSection(sectionHeaderMatch[1] || "")
      continue
    }

    const isBullet =
      trimmed.startsWith("- ") ||
      trimmed.startsWith("* ") ||
      trimmed.startsWith("• ")

    // Treat indented bullets as sub-bullets relative to the current main bullet.
    if (isBullet && currentChange && indentLevel > currentMainIndent) {
      const subItem = trimmed.replace(/^[-*•]\s*/, "").trim()
      if (subItem.length > 0) {
        if (!currentChange.subItems) {
          currentChange.subItems = []
        }
        currentChange.subItems.push(sanitizeBulletText(subItem))
      }
      continue
    }

    // Otherwise, treat as a main bullet point.
    if (isBullet) {
      pushCurrentChange()

      const rawBulletText = trimmed.replace(/^[-*•]\s*/, "")
      const change = sanitizeBulletText(rawBulletText)
      const targetSection =
        currentSection || getOrCreateSection(inferSectionTitle(change))

      if (change && !change.startsWith("@") && change.length > 5) {
        currentSection = targetSection
        currentChange = { text: change }
        currentMainIndent = indentLevel
      } else {
        currentChange = null
      }
    }
  }

  pushCurrentChange()
  return sortSections(
    sections.filter((section) => section.changes.length > 0)
  )
}

function normalizeSectionTitle(rawTitle: string): string | null {
  const title = rawTitle
    .replace(/:$/, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase()

  return SECTION_TITLE_ALIASES[title] || null
}

function inferSectionTitle(changeText: string): string {
  const text = changeText.toLowerCase()

  if (/\b(fix|fixed|bug|issue|crash|error)\b/.test(text)) {
    return "Fixed"
  }
  if (/\b(add|added|new|introduc|support|enable)\b/.test(text)) {
    return "Added"
  }
  if (/\b(change|changed|update|updated|refactor|improv)\b/.test(text)) {
    return "Changed"
  }

  return "Changed"
}

function sanitizeBulletText(text: string): string {
  if (!text) {
    return ""
  }

  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\s+by\s+@[\w-]+\b(?:\s+in\s+https?:\/\/[^\s]+)?/gi, "")
    .replace(/\s+(?:in|via|through|under)\s+#\d+\b/gi, "")
    .replace(/\s*\((?:#\d+(?:,\s*#\d+)*)\)/g, "")
    .replace(/(^|\s)#\d+\b(?:,\s*#\d+\b)*/g, "$1")
    .replace(/\s+in\s+https?:\/\/[^\s]+/gi, "")
    .replace(/\s+https?:\/\/github\.com\/[^\s]+\/pull\/\d+\b/gi, "")
    .replace(/\s+@[\w-]+\b/g, "")
  // Cleanup dangling trailing connectors left after stripping issue references.
    .replace(/\s+(?:in|via|through|under)\s*:?\s*$/gi, "")
    .replace(/\s+([,.;:!?])/g, "$1")
    .replace(/\s+/g, " ")
    .trim()
}

function normalizeChangeItem(
  change: ChangeItem,
  sectionTitle?: string
): ChangeItem {
  const normalizedSubItems = change.subItems
    ?.map((sub) =>
      typeof sub === "string"
        ? { text: normalizeChangeText(sub, sectionTitle) }
        : normalizeChangeItem(sub, sectionTitle)
    )
    .filter((sub) => sub.text.length > 0 || sub.codeBlock)

  return {
    ...change,
    text: normalizeChangeText(change.text, sectionTitle),
    subItems:
      normalizedSubItems && normalizedSubItems.length > 0
        ? normalizedSubItems
        : undefined,
    codeBlock: change.codeBlock?.trim() || undefined,
  }
}

/** Leading verbs that repeat the section heading, e.g. "Added" under Added. */
const REDUNDANT_SECTION_PREFIXES: Record<string, RegExp> = {
  Added: /^Added\s+/i,
  Changed: /^(?:Changed|Updated)\s+/i,
  Deprecated: /^Deprecated\s+/i,
  Removed: /^Removed\s+/i,
  Fixed: /^Fixed\s+/i,
  Security: /^Security:\s*/i,
}

function normalizeChangeText(text: string, sectionTitle?: string): string {
  let normalized = sanitizeBulletText(text).replace(/\.$/, "").replace(/enoints/g, "endpoints")
  const prefix = sectionTitle ? REDUNDANT_SECTION_PREFIXES[sectionTitle] : undefined
  if (prefix) normalized = normalized.replace(prefix, "")

  return capitalizeLeadingText(normalized.trim())
}

function capitalizeLeadingText(text: string): string {
  // Product names that stay lowercase, and leading `code`, are left alone.
  if (text.toLowerCase().startsWith("gpt-oss")) return `gpt-oss${text.slice("gpt-oss".length)}`
  if (/^`[^`]+`/.test(text)) return text

  return text.replace(/^([^A-Za-z]*)([a-z])/, (_, lead: string, letter: string) => `${lead}${letter.toUpperCase()}`)
}

/** Keep a Changelog order. Titles are already normalized to one of these. */
function sortSections(sections: ChangeSection[]): ChangeSection[] {
  return [...sections].sort(
    (a, b) => KEEP_A_CHANGELOG_SECTION_ORDER.indexOf(a.title) - KEEP_A_CHANGELOG_SECTION_ORDER.indexOf(b.title),
  )
}
