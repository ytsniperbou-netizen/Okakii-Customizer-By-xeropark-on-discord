# lpxenotestgod

A browser extension that restyles **okakii.lol** (and its subdomains, like the blog) on **your own screen**.
Nothing changes for anyone else, and nothing is sent to a server.

> Unofficial. Not made by or affiliated with okakii.lol. It only changes how pages *look* in your browser:
> it can't change your account, trades or anything on the server.

## Features

- **Colors:** background, words, headings, links, buttons, boxes, borders, inputs, scrollbar, highlighted text, hover colors.
- **Gradients:** a second color on any color setting, optionally moving.
- **Picture / video background:** PNG, JPG, WebP, or an MP4/WebM video (up to 25 MB) with fit, darken, blur, brightness and color controls.
- **Text:** fonts, size, spacing, thickness, capitals, glow.
- **Shapes:** transparent boxes, frosted glass, rounded corners, shadows, picture effects.
- **Effects:** snow, rain, stars, bubbles, confetti, mouse trails, custom cursors.
- **Pick:** click any part of the page and restyle just that part.
- **Themes:** presets, random theme, saved themes, share codes, custom CSS.
- **Drops:** a ding and pop-up when new item links appear on a watched page. (MAY NOT WORK)
- **Menu:** restyle the customizer itself.
- Separate settings for the whole site, admin pages and trading pages.
- Troubleshooting switches, undo, **Alt+O** (theme on/off), **Alt+H** (hide the button).

## Install (Chrome, Edge, Brave)

1. Download or clone this repo.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose this folder (the one with `manifest.json`).
4. Open okakii.lol and click **Customize**.

## How it works

Everything is in `theme.js`, a content script. Settings live in `chrome.storage.local`.
Plain colors only change `background-color`, so pictures drawn as backgrounds are left alone.
Big pictures and videos are served from short blob addresses instead of pasted into the page.

## Known limits

- Built without access to the live site, so some page parts may need **Pick** or the **Show what is being changed** outline in **Shapes**.
- The **Drops** watcher only works while the page is open in a tab. By default it counts links containing "catalog"; change that in the Drops tab. (MAY NOT WORK)

## License

MIT, see [LICENSE](LICENSE).
