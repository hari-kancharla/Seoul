# S00 spike results

Measured on Nov 20, 2026 on the Linux build machine: 8 CPUs (Intel Xeon), 31 GB, Linux 6.8 on AWS, no graphics card. Node 24.22.3. Code is in `spike/`, raw numbers in `spike/results/`. Run again with `npm ci && npx playwright install --with-deps chromium webkit && npm run spike` in `spike/`.

Versions: @xyflow/react 13.0.2, vite 8.3.8, react 19.3.1, @sqlite.org/sqlite-wasm 3.54.1-build1, @tiptap/* 3.35.0, @huggingface/transformers 4.3.2, playwright 1.65.1 (Chromium 159.0.8154.6, WebKit 27.2).

All four pass.

## 1. Board speed: pass

2,000 card nodes (picture, title, one to three lines, site) and 200 edges on React Flow 13 built by Vite 8, headless Chromium at 1440 by 900. The pass drags the board, zooms out until all 2,000 cards are on screen, then zooms back in, while every `requestAnimationFrame` gap is recorded. The script checks that the viewport transform moved.

| Run | Cards in the DOM | Frames | Median | p95 | Worst | Ready |
|---|---|---|---|---|---|---|
| Baseline | 2,000 | 515 | 16.7ms | 16.7ms | 33.3ms | 411ms |
| CPU slowed 4 times | 2,000 | 642 | 16.7ms | 66.8ms | 200.0ms | 1,911ms |
| `onlyRenderVisibleElements` | 30 | 537 | 16.7ms | 33.2ms | 116.7ms | 355ms |

The speed baseline for this machine is the first row, saved in `spike/results/speed-baseline.json`: median 16.7ms, worst 33.3ms. The median is under 50ms, so no Mac run is needed.

Headless Chromium paces frames at 60 Hz, so 16.7ms is the floor and the median cannot go lower. A median of 16.7ms means most frames finished inside one frame. The run with the CPU slowed 4 times shows where the cost starts to show: the median holds and the slow tail grows. `onlyRenderVisibleElements` did not help here and made the worst frame much slower, because zooming out mounts many cards at once.

## 2. SQLite on opfs-sahpool: pass

The database runs in a Worker with `installOpfsSAHPoolVfs()`. Each browser writes 100 rows with a fresh token, then reads them back after navigating away, after a reload, and after quitting and relaunching the browser on the same profile.

| Browser | Profile | Write | Navigate | Reload | Relaunch |
|---|---|---|---|---|---|
| Chromium 159 | persistent | 100 rows, 85ms | 100 rows | 100 rows | 100 rows |
| WebKit 27.2 | persistent | 100 rows, 69ms | 100 rows | 100 rows | 100 rows |
| Chromium 159 | ephemeral | works | | | |
| WebKit 27.2 | ephemeral | fails | | | |

Each later read takes 36ms to 53ms including opening the pool. Rows survive in both browsers.

One finding for later sessions: Playwright's WebKit on Linux has OPFS only with a persistent profile (`launchPersistentContext`). In an ordinary `newContext`, `navigator.storage.getDirectory()` fails with "UnknownError: The operation failed for an unknown transient reason (e.g. out of memory)". Tests that touch storage in WebKit must use a persistent profile. Safari on the Mac is still checked in S07.

## 3. TipTap markdown: pass, 4 of 20 change

Each note in `spike/fixtures/notes/` goes in as markdown and comes out with `getMarkdown()`, then goes through a second time. 16 of 20 come back identical. All 20 are stable on the second pass, so a note changes at most once. Full diff in `spike/results/notes-diff.md`.

TipTap extensions loaded, all official, MIT licensed, version 3.35.0, installed from public npm with no account, token or payment:

| Package | Extensions used |
|---|---|
| @tiptap/core | Editor |
| @tiptap/pm | ProseMirror, needed by core |
| @tiptap/starter-kit | StarterKit: Document, Paragraph, Text, Heading, Bold, Italic, Strike, Underline, Code, CodeBlock, Blockquote, BulletList, OrderedList, ListItem, ListKeymap, HardBreak, HorizontalRule, Link, Dropcursor, Gapcursor, and the UndoRedo and TrailingNode helpers |
| @tiptap/extension-list | TaskList, TaskItem (nested) |
| @tiptap/extension-image | Image |
| @tiptap/extension-table | TableKit: Table, TableRow, TableHeader, TableCell |
| @tiptap/markdown | Markdown |

No paid or account-gated TipTap package is used.

| Note | In | Out | Cause |
|---|---|---|---|
| 08-links | `<https://www.cleardarksky.com>` | `[https://www.cleardarksky.com](https://www.cleardarksky.com)` | Autolinks are written as full links |
| 15-table | a 4 row table | the same table with padded columns and a blank line before it | Formatting only, cells unchanged |
| 17-escapes | `2 * 3`, `moon_2026_11_20.jpg` | `2 \* 3`, `moon\_2026\_11\_20.jpg` | Extra escapes, same rendered text |
| 20-html | `<p>Moon phase: <b>waxing gibbous</b></p>` | `Moon phase: **waxing gibbous**` | HTML becomes markdown |

Headings, emphasis, bullet, ordered, nested and task lists, code, quotes, rules, hard breaks, images, strikethrough, Korean and other Unicode, and a long mixed note are unchanged. No content is lost in any note.

Before the image and table extensions were added, 13-image lost its image and 15-table collapsed onto one line. The Page part needs both.

## 4. Moonshine: pass

`public/clip.wav` is 11 seconds of speech, 16 kHz mono. It is decoded in the page and transcribed by transformers.js in a Worker on the wasm backend, fp32, three runs per model. Load time includes downloading the model from Hugging Face into a fresh browser.

| Model | Load | Run 1 | Run 2 | Run 3 | Word errors |
|---|---|---|---|---|---|
| moonshine-tiny-ONNX | 2,681ms | 559ms | 485ms | 474ms | 0 of 22 |
| moonshine-base-ONNX | 4,461ms | 1,099ms | 1,022ms | 1,047ms | 0 of 22 |

Text heard by tiny: "And so my fellow Americans ask not what your country can do for you, ask what you can do for your country."

Both run much faster than real time. The page was not cross-origin isolated, so the wasm backend ran on one thread. Tiny is enough for the voice pill.
