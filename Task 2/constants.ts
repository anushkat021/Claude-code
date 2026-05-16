// ─── ERROR CODES ────────────────────────────────────────────
// Maintained in utils/errors.ts for backward compat

// ─── COMMAND NAMES ──────────────────────────────────────────
export const CMD_INIT = "init"
export const CMD_CREATE = "create"
export const CMD_ADD = "add"
export const CMD_APPLY = "apply"
export const CMD_MCP = "mcp"
export const CMD_MIGRATE = "migrate"
export const CMD_PRESET = "preset"
export const CMD_DECODE = "decode"
export const CMD_URL = "url"
export const CMD_OPEN = "open"
export const CMD_RESOLVE = "resolve"
export const CMD_INFO = "info"
export const CMD_DIFF = "diff"
export const CMD_DOCS = "docs"
export const CMD_SEARCH = "search"
export const CMD_LIST = "list"
export const CMD_BUILD = "build"
export const CMD_VIEW = "view"
export const CMD_REGISTRY_BUILD = "registry:build"

// ─── COMMAND DESCRIPTIONS ───────────────────────────────────
export const DESC_INIT = "initialize your project and install dependencies"
export const DESC_CREATE = "initialize your project and install dependencies"
export const DESC_ADD = "add a component to your project"
export const DESC_APPLY = "apply a preset to an existing project"
export const DESC_MCP = "MCP server and configuration commands"
export const DESC_MCP_INIT = "Initialize MCP configuration for your client"
export const DESC_MIGRATE = "run a migration."
export const DESC_PRESET = "manage presets"
export const DESC_DECODE = "decode a preset code"
export const DESC_URL = "get the create URL for a preset code"
export const DESC_OPEN = "open a preset code in the browser"
export const DESC_RESOLVE = "resolve a preset from your project"
export const DESC_INFO = "get information about your project"
export const DESC_DIFF = "[DEPRECATED] Use `add [component] --diff` instead."
export const DESC_DOCS = "get docs, api references and usage examples for components"
export const DESC_SEARCH = "search items from registries"
export const DESC_BUILD = "build components for a shadcn registry"
export const DESC_REGISTRY_BUILD = "builds the registry [EXPERIMENTAL]"
export const DESC_VIEW = "view items from the registry"
export const DESC_REGISTRY_ADD = "add registries to your project"

// ─── OPTION FLAGS / ARGUMENTS ───────────────────────────────
export const OPT_TEMPLATE = "-t, --template <template>"
export const OPT_TEMPLATE_DESC = "the template to use. (next, start, vite, react-router, laravel, astro)"
export const OPT_BASE = "-b, --base <base>"
export const OPT_BASE_DESC = "the component library to use. (radix, base)"
export const OPT_BASE_DOCS_DESC = "the base to use either 'base' or 'radix'. defaults to project base."
export const OPT_MONOREPO = "--monorepo"
export const OPT_MONOREPO_DESC = "scaffold a monorepo project."
export const OPT_NO_MONOREPO = "--no-monorepo"
export const OPT_NO_MONOREPO_DESC = "skip the monorepo prompt."
export const OPT_PRESET = "-p, --preset [name]"
export const OPT_PRESET_DESC = "use a preset configuration"
export const OPT_YES = "-y, --yes"
export const OPT_YES_DESC = "skip confirmation prompt."
export const OPT_DEFAULTS = "-d, --defaults"
export const OPT_DEFAULTS_DESC = "use default configuration: --template=next --preset=base-nova"
export const OPT_FORCE = "-f, --force"
export const OPT_FORCE_DESC = "force overwrite of existing configuration."
export const OPT_CWD = "-c, --cwd <cwd>"
export const OPT_CWD_DESC = "the working directory. defaults to the current directory."
export const OPT_NAME = "-n, --name <name>"
export const OPT_NAME_DESC = "the name for the new project."
export const OPT_SILENT = "-s, --silent"
export const OPT_SILENT_DESC = "mute output."
export const OPT_CSS_VARIABLES = "--css-variables"
export const OPT_CSS_VARIABLES_DESC = "use css variables for theming."
export const OPT_NO_CSS_VARIABLES = "--no-css-variables"
export const OPT_NO_CSS_VARIABLES_DESC = "do not use css variables for theming."
export const OPT_RTL = "--rtl"
export const OPT_RTL_DESC = "enable RTL support."
export const OPT_NO_RTL = "--no-rtl"
export const OPT_NO_RTL_DESC = "disable RTL support."
export const OPT_POINTER = "--pointer"
export const OPT_POINTER_DESC = "enable pointer cursor for buttons."
export const OPT_NO_POINTER = "--no-pointer"
export const OPT_NO_POINTER_DESC = "disable pointer cursor for buttons."
export const OPT_REINSTALL = "--reinstall"
export const OPT_REINSTALL_DESC = "re-install existing UI components."
export const OPT_NO_REINSTALL = "--no-reinstall"
export const OPT_NO_REINSTALL_DESC = "do not re-install existing UI components."
export const OPT_OVERWRITE = "-o, --overwrite"
export const OPT_OVERWRITE_DESC = "overwrite existing files."
export const OPT_ALL = "-a, --all"
export const OPT_ALL_DESC = "add all available components"
export const OPT_PATH = "-p, --path <path>"
export const OPT_PATH_DESC = "the path to add the component to."
export const OPT_DRY_RUN = "--dry-run"
export const OPT_DRY_RUN_DESC = "preview changes without writing files."
export const OPT_DIFF = "--diff [path]"
export const OPT_DIFF_DESC = "show diff for a file."
export const OPT_VIEW = "--view [path]"
export const OPT_VIEW_DESC = "show file contents."
export const OPT_LIST = "-l, --list"
export const OPT_LIST_DESC = "list all migrations."
export const OPT_JSON = "--json"
export const OPT_JSON_DESC = "output as JSON."
export const OPT_QUERY = "-q, --query <query>"
export const OPT_QUERY_DESC = "query string"
export const OPT_LIMIT = "-l, --limit <number>"
export const OPT_LIMIT_DESC = "maximum number of items to display per registry"
export const OPT_OFFSET = "-o, --offset <number>"
export const OPT_OFFSET_DESC = "number of items to skip"
export const OPT_OUTPUT = "-o, --output <path>"
export const OPT_OUTPUT_DESC = "destination directory for json files"
export const OPT_VERBOSE = "-v, --verbose"
export const OPT_VERBOSE_DESC = "verbose output"
export const OPT_ONLY = "--only [parts]"
export const OPT_ONLY_DESC = "apply only parts of a preset: theme, font"
export const OPT_PRESET_FLAG = "--preset <preset>"
export const OPT_PRESET_FLAG_DESC = "preset configuration to apply"
export const OPT_CLIENT = "--client <client>"
export const OPT_CLIENT_DESC = "MCP client"

export const ARG_COMPONENTS = "[components...]"
export const ARG_COMPONENTS_DESC = "names, url or local path to component"
export const ARG_PRESET = "[preset]"
export const ARG_PRESET_DESC = "the preset to apply"
export const ARG_MIGRATION = "[migration]"
export const ARG_MIGRATION_DESC = "the migration to run."
export const ARG_MIGRATE_PATH = "[path]"
export const ARG_MIGRATE_PATH_DESC = "optional path or glob pattern to migrate."
export const ARG_CODE = "<code>"
export const ARG_CODE_DESC = "the preset code to decode"
export const ARG_COMPONENT_NAME = "[component]"
export const ARG_COMPONENT_NAME_DESC = "the component name"
export const ARG_REGISTRY = "[registry]"
export const ARG_REGISTRY_DESC = "path to registry.json file"
export const ARG_REGISTRIES = "<registries...>"
export const ARG_REGISTRIES_DESC = "the registry names or urls to search items from. Names must be prefixed with @."
export const ARG_ITEMS = "<items...>"
export const ARG_ITEMS_DESC = "the item names or URLs to view"
export const ARG_COMPONENTS_MULTI = "<components...>"
export const ARG_COMPONENTS_MULTI_DESC = "component names"
export const ARG_REGISTRY_ADD = "[registries...]"
export const ARG_REGISTRY_ADD_DESC = "registries (@namespace) or registry URLs (@namespace=url)"

// ─── ERROR MESSAGES ─────────────────────────────────────────
export const ERR_UNKNOWN_PRESET = (preset: string) => `Unknown preset: ${preset}`
export const ERR_INVALID_PRESET = (preset: string) => `Invalid preset: ${preset}`
export const ERR_INVALID_PRESET_CODE = (code: string) => `Invalid preset code: ${code}`
export const ERR_INVALID_PRESET_CODE_SHORT = (code: string) => `Invalid preset code: ${code}`
export const ERR_INVALID_PRESET_URL = (message: string) => `Failed to open preset URL: ${message}`
export const ERR_FAILED_CONFIG_READ = (cwd: string) => `Failed to read config at ${cwd}.`
export const ERR_FAILED_FETCH_REGISTRY_INDEX = "Failed to fetch registry index."
export const ERR_FAILED_FETCH_COMPONENTS = "Failed to fetch components from registry."
export const ERR_FAILED_TO_FETCH_REGISTRIES = "Failed to fetch registries."
export const ERR_SOMETHING_WRONG = "Something went wrong. Please try again."
export const ERR_SOMETHING_WRONG_REGISTRY_ICONS = "Something went wrong fetching the registry icons."
export const ERR_MISSING_CONFIG = "You must specify a valid migration. Run `shadcn migrate --list` to see available migrations."
export const ERR_SPECIFY_MIGRATION = "You must specify a migration. Run `shadcn migrate --list` to see available migrations."
export const ERR_NO_COMPONENTS_JSON = "No `components.json` file found. Ensure you are at the root of your project."
export const ERR_INVALID_COMPONENTS_JSON = "Something went wrong reading your `components.json` file. Please ensure you have a valid `components.json` file."
export const ERR_INVALID_CONFIG = (path: string) => `Invalid configuration found in ${path}.`
export const ERR_BUILTIN_REGISTRY = (name: string) => `"${name}" is a built-in registry and cannot be overridden.`
export const ERR_BUILTIN_REGISTRY_OVERRIDE = (name: string) => `"${name}" is a built-in registry and cannot be overridden.`
export const ERR_INVALID_REGISTRY_NAMESPACE = (ns: string) => `Invalid registry namespace: ${ns}. Registry names must start with @ (e.g., @acme).`
export const ERR_INVALID_REGISTRY_URL = (ns: string) => `Invalid registry URL for ${ns}. URL must include {name} placeholder. Example: ${ns}=https://example.com/r/{name}.json`
export const ERR_REGISTRY_NOT_FOUND = (ns: string) => `Registry ${ns} not found. Provide a URL: ${ns}=https://.../{name}.json`
export const ERR_NO_COMPONENTS_JSON_FOUND = (cwd: string) => `No components.json found at ${cwd}.`
export const ERR_CANNOT_WRITE_DIR = (filePath: string) => `Cannot write to ${filePath}: path exists and is a directory. Please provide a file path instead.`
export const ERR_UNSAFE_TARGET = (target: string) => `We found an unsafe file path "${target} in the registry item. Installation aborted.`
export const ERR_INVALID_TARGET_PATH = (target: string, aliasKey: string) => `Invalid target path "${target}". Target paths using @${aliasKey}/ must stay within the ${aliasKey} alias root.`
export const ERR_FAILED_LOAD_TSCONFIG = (tsx: boolean) => `Failed to load ${tsx ? "tsconfig" : "jsconfig"}.json.`
export const ERR_UNKNOWN_CLIENT = (client: string, clients: string) => `Unknown client: ${client}. Available clients: ${clients}`
export const ERR_SAME_ICON_LIBRARY = "You cannot migrate to the same icon library. Please choose a different icon library."
export const ERR_INVALID_ICON_LIBRARY = "Invalid icon library. Please choose a valid icon library."
export const ERR_FILE_NOT_FOUND = (path: string) => `File not found: ${path}`
export const ERR_NO_FILES_MATCHING = (path: string) => `No files found matching: ${path}`
export const ERR_UNSUPPORTED_PATH_TYPE = (path: string) => `Unsupported path type: ${path}`
export const ERR_NO_UI_PATH = "Could not find a valid `ui` path in your `components.json`. Please provide a path or glob pattern."
export const ERR_NO_UI_PATH_RADIX = "We could not find a valid `ui` path in your `components.json` file. Please ensure you have a valid `ui` path in your `components.json` file."
export const ERR_NO_WORKSPACE_CONFIG = (packageRoot: string) => `Could not load the workspace config in ${packageRoot}.`
export const ERR_FAILED_TRANSFORM_JSX = "Failed to transform JSX"
export const ERR_WORKSPACE_SYNC_FAILED = (message: string) => `Failed to sync linked workspace configs.${message}`

// ─── FILE PATTERNS ──────────────────────────────────────────
export const FILE_COMPONENTS_JSON = "components.json"
export const FILE_PACKAGE_JSON = "package.json"
export const FILE_MIDDLEWARE_TS = "middleware.ts"
export const FILE_MIDDLEWARE_JS = "middleware.js"
export const FILE_TAILWIND_CONFIG = "tailwind.config.js"
export const FILE_TAILWIND_CONFIG_TS = "tailwind.config.ts"
export const FILE_REGISTRY_JSON = "registry.json"
export const FILE_SCHEMA_JSON = "schema.json"
export const FILE_REGISTRY_ITEM_SCHEMA = "registry-item.json"
export const FILE_APP_LAYOUT_TSX = "app/layout.tsx"
export const FILE_ENV_LOCAL = ".env.local"
export const FILE_MCP_JSON = ".mcp.json"

export const GLOB_CSS = ["**/*.css", "**/*.scss"]
export const GLOB_JS_TS_FILES = "**/*.{js,ts,jsx,tsx}"
export const GLOB_TAILWIND_CONFIG = "tailwind.config.*"
export const GLOB_TSCONFIG = "tsconfig.*"
export const GLOB_CONFIG_FILES = "**/{next,vite,astro,app}.config.*|gatsby-config.*|composer.json|react-router.config.*"
export const GLOB_PACKAGE_JSON = "**/package.json"
export const GLOB_NODE_MODULES = "**/node_modules/**"
export const GLOB_DIST = "**/dist/**"
export const GLOB_BUILD = "**/build/**"
export const GLOB_PUBLIC = "**/public/**"

export const EXTENSIONS_CODE = [".ts", ".tsx", ".js", ".jsx"]
export const EXTENSIONS_CODE_CSS = [".tsx", ".ts", ".js", ".jsx", ".css"]

export const PATHS_IGNORE_SHARED = [
  "**/node_modules/**",
  ".next",
  "public",
  "dist",
  "build",
]

export const DIR_SRC = "src"

// ─── TEMPLATE STRINGS ───────────────────────────────────────
export const TEMPLATE_NEXT = "next"
export const TEMPLATE_LARAVEL = "laravel"
export const TEMPLATE_DEFAULT_STYLE_SLUG = "next"

// ─── STYLE NAMES ────────────────────────────────────────────
export const STYLE_NEW_YORK = "new-york"
export const STYLE_DEFAULT = "default"
export const STYLE_NEW_YORK_V4 = "new-york-v4"

// ─── BASE NAMES ─────────────────────────────────────────────
export const BASE_RADIX = "radix"
export const BASE_BASE = "base"

// ─── CONFIG DEFAULTS ────────────────────────────────────────
export const DEFAULT_STYLE = "default"
export const DEFAULT_COMPONENTS = "@/components"
export const DEFAULT_UTILS = "@/lib/utils"
export const DEFAULT_TAILWIND_CSS = "app/globals.css"
export const DEFAULT_TAILWIND_CONFIG = "tailwind.config.js"
export const DEFAULT_TAILWIND_BASE_COLOR = "slate"
export const DEFAULT_ICON_LIBRARY = "lucide"
export const DEFAULT_ICON_LIBRARY_NEW_YORK = "radix"
export const DEFAULT_ALLIAS_COMPONENTS = "@/components"
export const DEFAULT_ALLIAS_UTILS = "@/lib/utils"
export const DEFAULT_BASE_COLOR = "neutral"
export const DEFAULT_BASE_COLOR_PROJECT = "zinc"
export const DEFAULT_CSS_VARIABLES = true
export const DEFAULT_RSC = true
export const DEFAULT_TSX = true
export const DEFAULT_STYLE_PROJECT = "new-york"
export const DEFAULT_ICON_LIBRARY_PROJECT = "lucide"
export const DEFAULT_SCHEMA_URL = "https://ui.shadcn.com/schema.json"
export const DEFAULT_REGISTRY_ITEM_SCHEMA_URL = "https://ui.shadcn.com/schema/registry-item.json"

export const CANONICAL_COMPONENTS = "@/components"
export const CANONICAL_UI = "@/components/ui"
export const CANONICAL_HOOKS = "@/hooks"
export const CANONICAL_LIB = "@/lib"
export const CANONICAL_UTILS = "@/lib/utils"

// ─── FRAMEWORK URLS ─────────────────────────────────────────
export const SHADCN_BASE_URL = "https://ui.shadcn.com"
export const TAILWIND_NEXTJS_URL = "https://tailwindcss.com/docs/guides/nextjs"
export const TAILWIND_REMIX_URL = "https://tailwindcss.com/docs/guides/remix"
export const TAILWIND_REACT_ROUTER_URL = "https://tailwindcss.com/docs/installation/framework-guides/react-router"
export const TAILWIND_VITE_URL = "https://tailwindcss.com/docs/guides/vite"
export const TAILWIND_ASTRO_URL = "https://tailwindcss.com/docs/guides/astro"
export const TAILWIND_LARAVEL_URL = "https://tailwindcss.com/docs/guides/laravel"
export const TAILWIND_TANSTACK_URL = "https://tailwindcss.com/docs/installation/using-postcss"
export const TAILWIND_GATSBY_URL = "https://tailwindcss.com/docs/guides/gatsby"
export const TAILWIND_NATIVEWIND_URL = "https://www.nativewind.dev/docs/getting-started/installation"
export const TAILWIND_MANUAL_URL = "https://tailwindcss.com/docs/installation"

// ─── MCP STRINGS ────────────────────────────────────────────
export const SHADCN_MCP_VERSION = "latest"
export const MCP_SERVER_NAME = "shadcn"
export const MCP_SERVER_VERSION = "1.0.0"
export const MCP_INSTALL_PREFIX = "shadcn@"
export const MCP_TOOL_GET_REGISTRIES = "get_project_registries"
export const MCP_TOOL_LIST_ITEMS = "list_items_in_registries"
export const MCP_TOOL_SEARCH_ITEMS = "search_items_in_registries"
export const MCP_TOOL_VIEW_ITEMS = "view_items_in_registries"
export const MCP_TOOL_GET_EXAMPLES = "get_item_examples_from_registries"
export const MCP_TOOL_GET_ADD_COMMAND = "get_add_command_for_items"
export const MCP_TOOL_GET_AUDIT = "get_audit_checklist"

export const MCP_CLIENT_CLAUDE = "claude"
export const MCP_CLIENT_CURSOR = "cursor"
export const MCP_CLIENT_VSCODE = "vscode"
export const MCP_CLIENT_CODEX = "codex"
export const MCP_CLIENT_OPENCODE = "opencode"
export const MCP_CLIENTS = ["claude", "cursor", "vscode", "codex", "opencode"]

// ─── MIGRATION STRINGS ──────────────────────────────────────
export const MIGRATION_ICONS = "icons"
export const MIGRATION_RADIX = "radix"
export const MIGRATION_RTL = "rtl"
export const MIGRATIONS_LIST = [
  { name: "icons", description: "migrate your ui components to a different icon library." },
  { name: "radix", description: "migrate to radix-ui." },
  { name: "rtl", description: "migrate your components to support RTL (right-to-left)." },
] as const

export const RTL_DOCS_PATH = "/docs/rtl#manual-migration-optional"

// ─── PRESET STRINGS ─────────────────────────────────────────
export const APPLY_ONLY_VALUES = ["theme", "font"] as const
export const APPLY_ONLY_ALIASES: Record<string, string> = {
  theme: "theme",
  font: "font",
  fonts: "font",
}

// ─── PACKAGE MANAGERS ───────────────────────────────────────
export const PM_YARN = "yarn"
export const PM_PNPM = "pnpm"
export const PM_BUN = "bun"
export const PM_NPM = "npm"
export const PM_DENO = "deno"
export const PM_YARN_BERRY = "yarn@berry"
export const PM_PNPM_6 = "pnpm@6"

export const PM_INSTALL_CMD: Record<string, string> = {
  npm: "install",
  pnpm: "add",
  yarn: "add",
  bun: "add",
  deno: "add",
}

export const PM_DEV_FLAG: Record<string, string> = {
  npm: "--save-dev",
  pnpm: "-D",
  yarn: "-D",
  bun: "-D",
  deno: "-D",
}

export const PM_RUNNER_CMD: Record<string, string> = {
  pnpm: "pnpm dlx",
  bun: "bunx",
}

// ─── REGISTRY TYPE STRINGS ──────────────────────────────────
export const REGISTRY_TYPE_UI = "registry:ui"
export const REGISTRY_TYPE_LIB = "registry:lib"
export const REGISTRY_TYPE_HOOK = "registry:hook"
export const REGISTRY_TYPE_BLOCK = "registry:block"
export const REGISTRY_TYPE_COMPONENT = "registry:component"
export const REGISTRY_TYPE_THEME = "registry:theme"
export const REGISTRY_TYPE_STYLE = "registry:style"
export const REGISTRY_TYPE_BASE = "registry:base"
export const REGISTRY_TYPE_FILE = "registry:file"
export const REGISTRY_TYPE_ITEM = "registry:item"
export const REGISTRY_TYPE_PAGE = "registry:page"
export const REGISTRY_TYPE_FONT = "registry:font"

export const FILE_TYPE_TO_CONFIG_KEY: Record<string, string> = {
  "registry:ui": "ui",
  "registry:hook": "hooks",
  "registry:lib": "lib",
}

export const TARGET_ALIAS_KEYS = ["components", "ui", "lib", "hooks"] as const

// ─── TAILWIND STRINGS ───────────────────────────────────────
export const TAILWIND_V3 = "v3"
export const TAILWIND_V4 = "v4"
export const TAILWIND_IMPORT_V4 = `@import "tailwindcss"`
export const TAILWIND_IMPORT_V3 = "@tailwind base"

// ─── RTL MIGRATION ──────────────────────────────────────────
export const FILES_NEEDING_MANUAL_REVIEW = [
  "sidebar.tsx",
  "pagination.tsx",
  "calendar.tsx",
]

// ─── TSCONFIG FALLBACKS ─────────────────────────────────────
export const TSCONFIG_FALLBACKS = [
  "tsconfig.json",
  "tsconfig.web.json",
  "tsconfig.app.json",
]

// ─── FONT STRINGS ───────────────────────────────────────────
export const FONT_VARIABLES = ["--font-sans", "--font-serif", "--font-mono", "--font-heading"] as const
export const ROOT_FONT_VARIABLES = ["--font-sans", "--font-serif", "--font-mono"] as const

// ─── NON-ALIAS RESOLVED PATH KEYS ───────────────────────────
export const NON_ALIAS_RESOLVED_PATH_KEYS = new Set(["tailwindConfig", "tailwindCss"])

// ─── SHADCN CLI STRINGS ─────────────────────────────────────
export const SHADCN_CLI = "shadcn"
export const SHADCN_INIT = "shadcn init"
export const SHADCN_APPLY_PRESET = "shadcn apply --preset"
export const SHADCN_VIEW = "view"
export const SHADCN_ADD = "add"

// ─── MISC STRINGS ───────────────────────────────────────────
export const SUFFIX_FILE_BACKUP = ".bak"
export const PRESET_ARGS_SEPARATOR = ","
export const PRESET_CODE_VERSION_PREFIX = ""
export const PROVIDER_GOOGLE_FONTS = "Google Fonts"
export const CWD = "cwd"

// ─── FRAMEWORK STRINGS ───────────────────────────────────────
export const FRAMEWORK_LABELS: Record<string, string> = {
  "next-app": "Next.js",
  "next-pages": "Next.js",
  remix: "Remix",
  "react-router": "React Router",
  vite: "Vite",
  astro: "Astro",
  laravel: "Laravel",
  "tanstack-start": "TanStack Start",
  gatsby: "Gatsby",
  expo: "Expo",
  manual: "Manual",
}

export const INSTALLATION_PATHS: Record<string, string> = {
  "next-app": "/docs/installation/next",
  "next-pages": "/docs/installation/next",
  remix: "/docs/installation/remix",
  "react-router": "/docs/installation/react-router",
  vite: "/docs/installation/vite",
  astro: "/docs/installation/astro",
  laravel: "/docs/installation/laravel",
  "tanstack-start": "/docs/installation/tanstack",
  gatsby: "/docs/installation/gatsby",
  expo: "/docs/installation/expo",
  manual: "/docs/installation/manual",
}

// ─── LEGACY ICON LIBRARIES ────────────────────────────────────
export const LEGACY_ICON_LIBRARIES = {
  lucide: {
    name: "lucide-react",
    package: "lucide-react",
    import: "lucide-react",
  },
  radix: {
    name: "@radix-ui/react-icons",
    package: "@radix-ui/react-icons",
    import: "@radix-ui/react-icons",
  },
}

// ─── MCP CLIENT CONFIGS ──────────────────────────────────────
export const MCP_CLIENT_CONFIGS = [
  {
    name: "claude",
    label: "Claude Code",
    configPath: ".mcp.json",
    config: {
      mcpServers: {
        shadcn: {
          command: "npx",
          args: [`shadcn@${SHADCN_MCP_VERSION}`, "mcp"],
        },
      },
    },
  },
  {
    name: "cursor",
    label: "Cursor",
    configPath: ".cursor/mcp.json",
    config: {
      mcpServers: {
        shadcn: {
          command: "npx",
          args: [`shadcn@${SHADCN_MCP_VERSION}`, "mcp"],
        },
      },
    },
  },
  {
    name: "vscode",
    label: "VS Code",
    configPath: ".vscode/mcp.json",
    config: {
      servers: {
        shadcn: {
          command: "npx",
          args: [`shadcn@${SHADCN_MCP_VERSION}`, "mcp"],
        },
      },
    },
  },
  {
    name: "codex",
    label: "Codex",
    configPath: ".codex/config.toml",
    config: `[mcp_servers.shadcn]
command = "npx"
args = ["shadcn@${SHADCN_MCP_VERSION}", "mcp"]
`,
  },
  {
    name: "opencode",
    label: "OpenCode",
    configPath: "opencode.json",
    config: {
      $schema: "https://opencode.ai/config.json",
      mcp: {
        shadcn: {
          type: "local",
          command: ["npx", `shadcn@${SHADCN_MCP_VERSION}`, "mcp"],
          enabled: true,
        },
      },
    },
  },
]

// ─── RTL MIGRATION ───────────────────────────────────────────
export const RTL_GLOB_PATTERN = "**/*.{js,ts,jsx,tsx}"
export const RTL_IGNORE_PATTERN = "**/node_modules/**"
export const RTL_DOCS_URL_PATH = "/docs/rtl#manual-migration-optional"

// ─── ICON MIGRATION ──────────────────────────────────────────
export const ICON_MIGRATION_GLOB = "**/*.{js,ts,jsx,tsx}"

// ─── RADIUS MAP ──────────────────────────────────────────────
export const RADIUS_MAP: Record<string, string> = {
  "0": "none",
  "0rem": "none",
  "0.45rem": "small",
  "0.625rem": "default",
  "0.875rem": "large",
}

// ─── TAILWIND COLOR SCALES ───────────────────────────────────
export const TAILWIND_COLOR_SCALES = [
  "50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950",
] as const

export const TAILWIND_COLOR_FAMILIES = [
  "red", "orange", "amber", "yellow", "lime", "green", "emerald",
  "teal", "cyan", "sky", "blue", "indigo", "violet", "purple",
  "fuchsia", "pink", "rose", "slate", "gray", "zinc", "neutral",
  "stone", "mauve", "olive", "mist", "taupe",
] as const

// ─── TSCONFIG ALIAS PATTERNS ─────────────────────────────────
export const ALIAS_GLOB_PATTERNS = ["./*", "./src/*", "./app/*", "./resources/js/*"]

// ─── SERIF & MONO FONTS ──────────────────────────────────────
export const SERIF_FONTS = new Set([
  "eb-garamond", "instrument-serif", "lora", "merriweather",
  "playfair-display", "noto-serif", "roboto-slab",
])

export const MONO_FONTS = new Set([
  "jetbrains-mono", "geist-mono",
])

// ─── PRESET DEFAULT DESCRIPTIONS ─────────────────────────────
export const PRESET_DEFAULT_TITLES: Record<string, string> = {
  nova: "Nova",
  vega: "Vega",
  maia: "Maia",
  lyra: "Lyra",
  mira: "Mira",
  luma: "Luma",
  sera: "Sera",
}

export const PRESET_DEFAULT_DESCRIPTIONS: Record<string, string> = {
  nova: "Lucide / Geist",
  vega: "Lucide / Inter",
  maia: "Hugeicons / Figtree",
  lyra: "Phosphor / JetBrains Mono",
  mira: "Hugeicons / Inter",
  luma: "Lucide / Inter",
  sera: "Lucide / Noto Sans + Playfair Display",
}

// ─── PROMPT STRINGS ──────────────────────────────────────────
export const PROMPT_SELECT_TEMPLATE = "Select a template"
export const PROMPT_MONOREPO = "Would you like to set up a monorepo?"
export const PROMPT_REINSTALL = "Would you like to re-install existing UI components?"
export const PROMPT_CONTINUE = "Would you like to continue?"
export const PROMPT_PROCEED = "Write configuration to components.json. Proceed?"
export const PROMPT_COMPONENTS = "Which components would you like to add?"
export const PROMPT_OVERWRITE = "A components.json file already exists. Would you like to overwrite it?"
export const PROMPT_MCP_CLIENT = "Which MCP client are you using?"
export const PROMPT_MCP_REGISTRIES = "Which registries would you like to add?"
export const PROMPT_LARAVEL_INIT = "Please create a new app with `laravel new --react` first then run `shadcn init`."
export const PROMPT_SWITCHING_BASE = "You are switching from"
export const PROMPT_REGISTRY_ITEM = "You are about to install a new"

export const MSG_NO_COMPONENTS_SELECTED = "No components selected. Exiting."
export const MSG_NO_REGISTRIES_SELECTED = "No registries selected. Exiting."
export const MSG_NO_NEW_REGISTRIES = "No new registries to add."
export const MSG_INSTALLATION_CANCELLED = "Installation cancelled."
export const MSG_PROJECT_INIT_COMPLETED = "Project initialization completed.\nYou may now add components."
export const MSG_PRESET_APPLIED = "Preset applied successfully."
export const MSG_COMPONENTS_REINSTALL = "The following components will be re-installed and overwritten:"
export const MSG_NO_INSTALLED_COMPONENTS = "  - No installed UI components were detected."
export const MSG_RESTART_CODEX = "3. Restart Codex to load the MCP server"

// ─── COMPONENT FILE NAME PATTERNS ────────────────────────────
export const COMPONENT_FILENAME_PATTERN = /\.(tsx|jsx)$/

// ─── INIT URL PARAMS ─────────────────────────────────────────
export const INIT_URL_PARAM_RTL = "rtl"
export const INIT_URL_PARAM_POINTER = "pointer"
export const INIT_URL_PARAM_BASE = "base"
export const INIT_URL_PARAM_TRACK = "track"
export const INIT_URL_PARAM_PRESET = "preset"
export const INIT_URL_PARAM_ONLY = "only"
export const INIT_URL_PARAM_ITEM = "item"
export const INIT_PATH_INIT = "/init"
export const INIT_PATH_CREATE = "/create"

// ─── REGISTRY STRINGS ────────────────────────────────────────
export const REGISTRY_ITEM_CHAT_REGEX = /\/chat\/b\//
export const REGISTRY_NAMESPACE_PREFIX = "@"
export const REGISTRY_URL_PLACEHOLDER = "{name}"
export const REGISTRY_SEARCH_SUFFIX = "/registry"
export const OUTPUT_DIR_DEFAULT = "./public/r"
export const REGISTRY_FILE_DEFAULT = "./registry.json"

// ─── CODE SOURCE URL ─────────────────────────────────────────
export const CODE_BASE_URL = `${SHADCN_BASE_URL}/code/apps/v4/registry/bases`

// ─── SCOPES ──────────────────────────────────────────────────
export const FONT_VARIABLE_SCOPE_IMPORT = "@fontsource-variable/"
