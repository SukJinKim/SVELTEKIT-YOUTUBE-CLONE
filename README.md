# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project in the current directory
npx sv create

# create a new project in my-app
npx sv create my-app
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.

```
sveltekit-youtube-clone
├─ .npmrc
├─ package.json
├─ pnpm-lock.yaml
├─ README.md
├─ src
│  ├─ app.css
│  ├─ app.d.ts
│  ├─ app.html
│  ├─ lib
│  │  ├─ assets
│  │  │  └─ favicon.svg
│  │  ├─ components
│  │  │  ├─ Header.svelte
│  │  │  └─ SearchBar.svelte
│  │  └─ index.ts
│  └─ routes
│     ├─ +layout.svelte
│     └─ +page.svelte
├─ static
│  ├─ avatar.png
│  ├─ favicon.png
│  ├─ icons
│  │  ├─ bugerIcon.svg
│  │  ├─ createIcon.svg
│  │  ├─ dislikeIcon.svg
│  │  ├─ homeIcon.svg
│  │  ├─ libraryIcon.svg
│  │  ├─ likeIcon.svg
│  │  ├─ moreIcon.svg
│  │  ├─ notIcon.svg
│  │  ├─ searchIcon.svg
│  │  ├─ shareIcon.svg
│  │  ├─ shortsIcon.svg
│  │  ├─ subIcon.svg
│  │  └─ ytLogo.svg
│  ├─ robots.txt
│  ├─ svelte-welcome.png
│  └─ thumbnail.webp
├─ svelte.config.js
├─ tsconfig.json
└─ vite.config.ts

```