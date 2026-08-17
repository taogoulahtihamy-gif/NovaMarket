# NovaMarket

Boutique e-commerce React moderne consommant la [Fake Store API](https://fakestoreapi.com). L’expérience client comprend une landing page, un catalogue filtrable, des fiches produits, un panier persistant et une connexion utilisateur.

Le projet conserve une chaîne DevSecOps complète autour de l’application : conteneurisation, reverse proxy sécurisé, tests, lint, monitoring et documentation d’architecture.

## Développement

```bash
npm install
npm run dev
```

L’URL API peut être configurée avec `VITE_API_URL`. Un catalogue local réaliste prend automatiquement le relais si l’API produits est indisponible.

## Qualité et production

```bash
npm run lint
npm test
npm run build
docker compose up --build
```

La documentation technique se trouve dans `docs/`, et la configuration d’observabilité dans `monitoring/`.
