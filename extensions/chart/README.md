# Chart

This Pi package adds `tools.chart` to Codemode. It renders one line chart inside the Pi process, without a shell or renderer process.
The tool accepts only `x`, `y`, and an optional `title`. It does not expose legends, color controls, or multiple series.

```mermaid
flowchart LR
  Codemode -->|calls| Chart
  Chart -->|renders| PNG
  PNG -->|displays| Image
```

Use Node 24 or later and a Pi version that supports `exposure: "codemode"`, `outputSchema`, and `structuredContent` (tested with Pi 1.6.0).

From this directory, install the dependency:

```sh
npm ci --legacy-peer-deps --no-audit --no-fund
```

The flag skips automatic installation of peer dependencies. Pi supplies these packages at runtime.
The lockfile pins MPL to an upstream commit. MPL builds its JavaScript package during installation. You do not need a separate MPL checkout.

For a one-session trial, run this from the pi-config repository root:

```sh
pi --tools +codemode -e ./extensions/chart
```

In a Codemode script, call:

```js
image(await tools.chart({x:[0,1,2],y:[0,1,0],title:"Example"}))
```

`x` and `y` must each contain 2 to 10000 finite numbers.
Their lengths must match. The optional title has at most 120 characters.
Send only actual finite numbers. In a live stress test, Pi sometimes converted null or non-numeric values before validation.
Do not rely on the tool to reject all bad inputs.
The result is a 640×480 PNG encoded as base64 in `{type:"image",data,mimeType:"image/png"}`.
Each figure uses MPL's `pro-dark` style with transparent canvas and axes, a pastel blue line,
subtle grid, light ticks, and a bold left-aligned title for a dark TUI.
These settings apply only to this figure. The font is the bundled Inter.
Use `image()` to display it. Do not print the base64 data as text.

For a global install, run this from the chart directory after `npm ci`:

```sh
pi install "$PWD"
```

If Codemode is not enabled globally, add `+codemode` to `defaultTools` in `~/.pi/agent/settings.json`. If `defaultTools` is absent, set it to `["+codemode"]`. Start a new Pi session. Pi loads the package from this directory, so keep the directory and its installed dependency in place.

From the chart directory, run the input validation assertions:

```sh
npm test
```

From the same directory, run the integration check with the installed Pi SDK entry path. Replace this example path if needed:

```sh
node integration.mjs /opt/homebrew/lib/node_modules/@earendil-works/pi-coding-agent/dist/index.js
```

The integration check uses a temporary `PI_CODING_AGENT_DIR`, in-memory settings, and no model or provider calls.
It loads this package through Pi, checks Codemode-only exposure, and runs the example through QuickJS.
It asserts the PNG signature and dimensions, and checks unequal-length rejection.
It removes the temporary agent directory after the check.
`npm test` checks only input validation and does not need the Pi runtime. It does not test rendering or QuickJS.
