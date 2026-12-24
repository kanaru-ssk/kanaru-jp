# kanaru-jp

My personal website

## application

```
app/
├── index.ts              # Worker entry point
├── http/
│   ├── app.ts            # all routes and middlewares
│   ├── factory.ts        # Env type and handler / middleware factories
│   ├── handlers/         # one endpoint per file; pages go in page/
│   ├── middleware/
│   └── views/
│       ├── layout.tsx
│       ├── global.css    # design tokens, element styles and @imports of all CSS
│       ├── components/
│       └── pages/
└── lib/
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
