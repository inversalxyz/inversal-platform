# Inversal

The web app for [Inversal](https://inversal.xyz). Pay the machine, not the middleman.

## About

Inversal connects AI tools directly to independent GPUs. A small router on your computer finds a node serving the model you want, sends the request straight to it, and pays its owner in USDC on Solana. Nodes set their own prices and keep everything they charge. The protocol fee is 0%.

This repository holds the website and the browser app: the landing page, chat, the node dashboard and account screens. Documentation is at [docs.inversal.xyz](https://docs.inversal.xyz).

## Deployments

The Solana program is live on devnet at `DoCcC8XxZL3zZXoAFJcViru6f6tdExghZT2mLg1j8y35`. It is not on mainnet-beta yet. Mint and config addresses are in [programs/README.md](programs/README.md#deployments) and on the [Deployments](https://docs.inversal.xyz/resources/deployments) docs page.

## Built with

- **Next.js 16** using the App Router, the Turbopack dev server, and standalone output
- **React 19** under strict TypeScript
- **Tailwind CSS v4**, with design tokens defined in oklch
- **shadcn/ui** as the base component library

## Running locally

You need Node.js 24 or later.

```bash
npm install
npm run dev
```

`npm run check` chains lint, typecheck, the test suite, and a production build.
