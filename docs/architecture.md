# Architecture cible et chaîne de valeur

```mermaid
flowchart TB
  U[Utilisateur / navigateur] -->|HTTPS| F[Frontend React dans Nginx]
  F -->|HTTPS / JSON| A[Fake Store API]
  D[Développeur / dépôt Git] --> P[Pipeline CI/CD]
  P --> Q[Tests et contrôles de sécurité]
  Q --> R[Registre d'images GHCR]
  R --> F
  F -. métriques et logs .-> O[Prometheus / Grafana]
  A -. disponibilité et latence .-> O
```

```mermaid
flowchart LR
  C[Commit] --> V[Validation]
  V --> B[Build]
  B --> S[Scans]
  S --> I[Image immuable]
  I --> D[Déploiement]
  D --> M[Mesure]
  M --> C
```

La première vue sépare les flux utilisateurs des flux de livraison. La seconde représente la boucle de feedback : chaque mesure de production alimente le prochain changement.
