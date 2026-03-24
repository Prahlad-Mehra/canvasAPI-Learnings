# Canvas API Examples (TypeScript + Bun)

A small, curated collection of focused Canvas API examples written in TypeScript. Each example lives in its own top-level `.ts` file and demonstrates a single Canvas concept (animation, interaction, transforms, rendering techniques, etc.).

Quick workflow:

- Swap the `<script>` in [index.html](index.html) to point at the `.ts` example you want to run.
- Start the local runner with Bun (hot reload) — Bun runs TypeScript modules directly, so no build step is required. Run:

```bash
bun --hot index.html
```

**Prerequisites**

- Install Bun (v1.x+). See https://bun.sh for install instructions.
- A modern browser for viewing the Canvas output.

**Quick Start**

Install dependencies:

```bash
bun install
```

Run the project (hot-reload):

```bash
bun --hot index.html
```

Open the served page in your browser (the project serves `index.html`) to view the chosen Canvas example.

**Running a specific example**

- Open [index.html](index.html).
- Replace the `src` value of the top-level `<script type="module">` with the example file you want, for example:

```html
<script type="module" src="./rotating_cube.ts"></script>
```

- Save and reload the browser page served by Bun.

Because Bun can import and run `.ts` modules directly, you don't need a separate bundler or transpile step for these demos.

**Project structure**

- [index.html](index.html) — Host page; edit the `<script>` to choose an example.
- [package.json](package.json) — Project manifest and Bun scripts.
- [tsconfig.json](tsconfig.json) — Editor/IDE TypeScript settings.
- [rotating_cube.ts](rotating_cube.ts) — Example: rotating cube / animation.
- [selection.ts](selection.ts) — Example: selection / interaction.
- [README.md](README.md) — This file.

**Adding a new example**

1. Create a new top-level TypeScript file, e.g. `my_example.ts`.
2. Keep the example focused on a single Canvas concept.
3. Update the `<script>` in [index.html](index.html) to point at your new file.
4. If you add runtime dependencies, run `bun install`.

Tips for examples:

- Keep demos minimal and self-contained.
- Use requestAnimationFrame for animations and cancel when not needed.
- Expose simple UI or URL params for toggling features if helpful.

**Troubleshooting**

- If Bun fails to start, confirm Bun is installed and on your PATH.
- If TypeScript editor tooling warns about types, the `tsconfig.json` is for the editor only; Bun will still run the `.ts` modules.

