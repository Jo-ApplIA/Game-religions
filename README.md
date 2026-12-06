# Les Gardiens du Lien

**Partie 1/20 : Le Pont impossible**

## 🎮 Essayer
**Aperçu immédiat :** https://htmlpreview.github.io/?https://github.com/Jo-ApplIA/Game-religions/blob/feat/guardian-link-foundation/index.html

Le prototype est une page web sans dépendance ni API IA. GitHub Pages est aussi préparé via le workflow `.github/workflows/pages.yml` ; il faut simplement activer Pages dans les réglages du dépôt sur **Settings → Pages → Source: GitHub Actions**.

## Intention
Le gameplay porte le message : le joueur ne peut progresser qu'en écoutant plusieurs personnes et en réunissant leurs contributions.

La première partie reste volontairement interconvictionnelle. Les futures zones pourront présenter des traditions chrétiennes et d'autres traditions religieuses avec une attention particulière à l'exactitude, à la diversité interne et au respect des personnes.

## Lancer localement
Aucune dépendance :
```bash
python3 -m http.server 8000
```
Puis ouvrir `http://localhost:8000`.

## Documentation
- [PLAN-20-PARTIES.md](PLAN-20-PARTIES.md) — architecture narrative en 20 parties.
- [PARTIE-01.md](PARTIE-01.md) — scénario et objectifs de la première partie.

## Branche
`feat/guardian-link-foundation`

## Contraintes
- aucune API IA côté visiteur ;
- pas de coût par partie ;
- mobile-first ;
- contenus religieux précis documentés et vérifiés avant intégration ;
- les fonctionnalités expérimentales restent hors de `main` jusqu'à validation.
