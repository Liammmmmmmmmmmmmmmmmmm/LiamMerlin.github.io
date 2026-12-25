# Portfolio – Liam Merlin-Le Vourch

Portfolio statique (HTML / CSS / JS, sans dépendance), repris de mon site Webflow.
Il se déploie tel quel sur **GitHub Pages**.

## Structure

```
index.html        page unique (À propos, Projets, Compétences, Contact)
css/style.css     styles (thème clair/sombre automatique)
js/data.js        projets, compétences, lien GitHub  ← le seul fichier à modifier
js/main.js        rendu des cartes et filtres
assets/           images des projets (à créer au besoin)
```

## Ajouter un projet

Ouvre `js/data.js` et copie un bloc dans la liste `PROJECTS` :

```js
{
  title: "Mon super projet",
  category: "personnel",          // academique | personnel | professionnel
  kind: "Projet perso · 2026",
  tags: ["Godot", "GDScript"],
  description: "Ce que fait le projet, ce que j'ai appris.",
  images: ["assets/mon-projet/1.png"],
  links: [{ label: "Code", url: "https://github.com/pseudo/mon-projet" }]
}
```

Puis : `git add . && git commit -m "Ajoute le projet X" && git push`.

## Tester en local

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

## Publier sur GitHub Pages

1. Crée un dépôt GitHub (ex. `portfolio`), puis :
   ```bash
   git remote add origin https://github.com/<pseudo>/portfolio.git
   git push -u origin main
   ```
2. Sur GitHub : **Settings → Pages → Deploy from a branch → `main` / `(root)`**.
3. Le site sera en ligne sur `https://<pseudo>.github.io/portfolio/`.

> Les images actuelles pointent encore vers le CDN Webflow. Pense à les télécharger
> dans `assets/` et à mettre à jour les chemins, au cas où le site Webflow serait supprimé.   
