# Bric à Broc

Vitrine d'objets anciens. Site statique, hébergé par GitHub Pages.

## Organisation du dépôt

```
index.html              page unique du site (accueil, collection, fiche, contact)
assets/css/site.css     styles
assets/js/site.js       code du site
boutique.json           réglages : nom, accroche, lieu, lien Facebook, textes d'accueil
pieces.json             liste publique des pièces, GÉNÉRÉE par le panneau : ne pas modifier à la main
pieces/
  013-ensemble-console-et-miroir.../
    piece.json          les informations de la pièce
    photos/01.jpg …     ses photos, dans l'ordre d'affichage
admin/index.html        panneau de gestion (ajouter, modifier, masquer, supprimer)
```

Chaque pièce unique a son propre dossier `pieces/NNN-titre/`. Le numéro `NNN` ne change jamais, même si le titre est modifié. Supprimer une pièce supprime son dossier entier.

## Panneau de gestion

Adresse : `/admin/` sur le site. Il se connecte à GitHub avec un jeton personnel limité à ce dépôt, et enregistre chaque modification dans un seul commit. `pieces.json` est regénéré à chaque enregistrement.

Le site n'affiche ni prix ni mention de vente : ces informations ne sont pas stockées dans le dépôt.

## Statistiques (facultatif)

Le site peut mesurer son audience avec [GoatCounter](https://www.goatcounter.com), sans cookie. Pour l'activer, saisir le code GoatCounter dans « Ma boutique » du panneau. Sans code, aucun suivi n'est chargé. Le nombre de visites peut aussi s'afficher en bas du site (case à cocher dans le même écran).

L'écran « Statistiques » du panneau affiche les visites en direct (mise à jour toutes les 30 secondes) à partir de l'API de lecture de GoatCounter. La clé GoatCounter reste dans le navigateur, jamais dans le dépôt.

## Partage sur la page Facebook

Chaque pièce a, dans son dossier, une petite page `index.html` (balises Open Graph : titre, début de description, première photo) qui renvoie vers la fiche du site. Elle est créée et mise à jour automatiquement par le panneau à chaque enregistrement, et retirée quand une pièce est masquée.

Dans le panneau, le bouton **Facebook** d'une pièce prépare le texte de la publication (modifiable), avec le lien vers cette page. On le copie puis on le colle sur la page Facebook, avec les photos ajoutées depuis l'appareil.

### Publication automatique (facultatif)

Dans la vue « Facebook » d'une pièce, on peut enregistrer la clé d'accès de la page (application Meta en mode développement). La clé et l'identifiant de la page restent dans le navigateur (localStorage), jamais dans le dépôt. Le bouton « Publier sur Facebook » envoie chaque photo par son adresse (non publiée), puis crée une seule publication avec toutes les photos et le texte.
