# kanaru-jp

My personal website

## application

```
app/
├── index.ts          # all routes and middlewares
├── handlers/
├── lib/
└── views/
    ├── layout.tsx
    ├── global.css    # design tokens, element styles and @imports of all CSS
    ├── components/
    └── pages/
```

## development

```sh
npm install
npm run dev
npm run check
npm run fix
npm test
npm run build
```

Merging into main deploys the app. Opening or updating a pull request deploys a preview to `pr-<number>.preview.kanaru.jp`, and closing or merging it deletes the preview. Set `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in the repository secrets.
