# DomainForSale.biz

Vitrine de noms de domaine de Med Adel — Astro, hébergé sur GitHub Pages (déploiement automatique à chaque modification de `main`).

## Où modifier quoi

| Fichier | Rôle |
|---|---|
| `src/data/domains.json` | La liste des NDD (ajouter, retirer, prix, étiquettes, mise en avant, vendu) |
| `src/data/collections.json` | Les collections / catégories (titre, texte d'intro SEO) |
| `src/data/bundles.json` | Les lots de NDD (bundles) |
| `src/data/site.json` | Réglages généraux (email, clé Web3Forms, nom) |
| `src/content/news/*.md` | Les articles News & offres (un fichier par article) |

## Fiche NDD — champs

```json
{
  "name": "Exemple.com",
  "status": "available",        // available | sold | hidden
  "featured": false,            // true = affiché en page d'accueil
  "priceMode": "bin",           // bin = prix fixe | offer = faire une offre
  "price": 749,                 // prix BIN identique à Afternic (null si offer)
  "minOffer": null,             // optionnel : "Offers from $X"
  "tags": ["brandable", "tech-ai"],   // collections (slugs de collections.json, ou nouveau slug)
  "tagline": "Une phrase d'accroche.",
  "meaning": "Sens / origine du nom.",
  "description": ["Paragraphe 1.", "Paragraphe 2."],
  "useCases": ["Usage 1", "Usage 2", "Usage 3"],
  "links": { "sedo": true, "atom": "https://…", "afternic": false },  // optionnel. Afternic actif par défaut.
  "lang": "en",
  "added": "2026-12-03"
}
```

- Un nouveau tag crée automatiquement sa page collection (ajouter son texte dans `collections.json` pour le SEO).
- `status: "sold"` garde la page (preuve sociale) et l'affiche dans « Recently sold ».
- `status: "hidden"` retire le NDD du site sans supprimer sa fiche.
- Le prix floor Afternic n'est jamais affiché.

## Bundle — exemple

```json
{ "name": "Almond Pack", "slug": "almond-pack", "domains": ["GoldenAlmonds.com", "Amandes.bio"],
  "priceMode": "offer", "price": null, "tagline": "…", "description": ["…"], "added": "2026-12-10" }
```

## Formulaires

Web3Forms (clé dans `site.json`) → MedAdelDomainer@gmail.com. Sujets : `[DFS] Offer – …`, `[DFS] Broker request`, `[DFS] Contact`.
