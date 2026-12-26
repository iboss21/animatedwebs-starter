# AnimatedWebs Starter

Four complete animated websites. One HTML file each, no build step, MIT licence.

| Template | What moves | Uses |
|---|---|---|
| [Aurel](templates/aurel-liquid-chrome-audio) | Liquid chrome behind a headphone launch | WebGL2 |
| [Mycel](templates/mycel-physarum-network) | A network that grows its own routes | WebGL2 |
| [Nightline](templates/starlane-synthwave-terrain) | An endless neon road for a racing game | three.js |
| [Keyline](templates/keyline-command-palette-home) | A command palette that types, filters and runs | HTML, CSS, JavaScript |

![Aurel](previews/aurel-liquid-chrome-audio.webp)

## Start

You need [Node.js](https://nodejs.org) 18 or newer. There is nothing to install.

```bash
git clone https://github.com/iboss21/animatedwebs-starter.git
cd animatedwebs-starter
node start.mjs
```

Open http://localhost:4321 and play the four sites.

## Make one yours

```bash
node new.mjs aurel-liquid-chrome-audio my-site
```

Open `my-site/index.html`. Colours and fonts are variables in `:root` near the top. To publish, upload the folder to any static host.

## With an AI tool

Open this folder in Claude Code, Cursor or another coding tool and say what you want:

> Copy the Aurel template to my-site and turn it into a launch page for my coffee grinder. Ask me for the facts you need.

`AGENTS.md` tells the tool how the templates are built.

## Good to know

- The brands, prices and figures in the templates are invented. Replace them before you publish.
- All four load typefaces from Google Fonts. Nightline also loads three.js from jsDelivr.
- Each site has a still version for visitors who turn motion off.
- The credit line in each footer is optional. Keep the MIT notice with the code.

## More templates

The rest of the library, free and Pro, is at [animatedwebs.com](https://animatedwebs.com/templates?utm_source=github&utm_medium=repo&utm_campaign=starter). Those templates have their own licence. This MIT licence covers only the files in this repository.

To search the library from inside your AI tool, connect the [AnimatedWebs MCP server](https://animatedwebs.com/mcp?utm_source=github&utm_medium=repo&utm_campaign=starter).
