# NOUMU — Portfolio professionnel

Portfolio React + TypeScript pour une entreprise à trois pôles :
- NOUMU Métallerie
- NOUMU Studio
- NOUMU Digital

## Prérequis
- Node.js 20 ou supérieur recommandé
- npm

## Installation
```bash
npm install
npm run dev
```
Ouvrir l'adresse locale indiquée par Vite (généralement http://localhost:5173).

## Vérifier la version de production
```bash
npm run build
npm run preview
```
Le site compilé se trouve dans `dist/`.

## Personnalisation indispensable avant publication
Ouvrir `src/App.tsx` et modifier :
- `WHATSAPP_NUMBER` : numéro WhatsApp au format international, sans `+` ni espaces.
- `EMAIL` : adresse e-mail officielle.

Remplacer les images de démonstration dans `src/data.ts` et `src/App.tsx` par les photos authentiques des réalisations NOUMU. Les visuels actuels sont des images distantes utilisées comme placeholders.

Compléter les liens des réseaux sociaux dans le footer et ajouter les coordonnées réelles.

## Formulaire
Le formulaire ouvre l'application e-mail de l'utilisateur (`mailto:`). Il ne stocke pas les demandes et ne nécessite pas de serveur. Pour recevoir les demandes directement sur le site, connecter ultérieurement une API ou un service de formulaire sécurisé.

## Stack
- React + TypeScript + Vite
- Framer Motion
- GSAP + ScrollTrigger
- Lucide React
- CSS responsive personnalisé

## Structure
```text
src/
  App.tsx       composants et sections du site
  data.ts       contenus des services et projets
  main.tsx      point d'entrée
  styles.css    identité visuelle, responsive et animations
```
