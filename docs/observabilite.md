# Stratégie d'observabilité

## Objectifs

- Détecter une indisponibilité avant qu'elle ne soit signalée par l'utilisateur.
- Distinguer une panne du frontend d'une panne de l'API externe.
- Mesurer la latence perçue et accélérer le diagnostic.
- Conserver des signaux exploitables sans exposer de données sensibles.

## Signaux et indicateurs

| Signal | Indicateur | Cible proposée |
|---|---|---|
| Disponibilité | Succès des sondes HTTP | 99,5 % sur 30 jours |
| Latence | Durée des sondes | p95 inférieur à 2 s |
| Erreurs | Échecs frontend/API | Moins de 1 % |
| Livraison | Taux de pipeline réussi | Supérieur à 95 % |
| Récupération | MTTR | Inférieur à 30 min |

Prometheus collecte les sondes du Blackbox Exporter. Grafana présente les tableaux de bord. Les alertes distinguent l'indisponibilité du frontend, celle de Fake Store API et une latence excessive.

## Logs et confidentialité

Nginx émet des logs structurables contenant horodatage, route, statut, durée et identifiant de corrélation. Les mots de passe, jetons et corps des requêtes d'authentification ne doivent jamais être journalisés. Une conservation de 30 jours suffit pour la démonstration et limite le coût.

## Réaction et feedback

Une alerte critique déclenche la vérification du healthcheck, du dernier déploiement et de l'image active. En cas de régression, le retour à l'image précédente est privilégié. Les incidents et faux positifs donnent lieu à l'ajustement des seuils et à un test de non-régression.
