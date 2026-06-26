# فضاء الذاكرة التاريخية للمقاومة والتحرير بوادي زم

Site web bilingue (Arabe / Français) pour l'Espace de la Mémoire Historique de la Résistance et de la Libération à Oued Zem.

## Démarrage

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Structure

- **`public/images/`** — Photos et logo du musée
- **`src/lib/i18n.ts`** — Traductions AR/FR, liens sociaux et galerie
- **`src/context/LanguageContext.tsx`** — Bascule de langue et direction RTL/LTR

## Personnalisation

Mettre à jour les liens sociaux dans `src/lib/i18n.ts` :

```ts
export const socialLinks = {
  facebook: "https://www.facebook.com/votre-page",
  instagram: "https://www.instagram.com/votre-compte",
};
```

Mettre à jour le téléphone et l'email dans les traductions (`contact.phone`, `contact.email`).

## Technologies

- Next.js 15 · React 19 · TypeScript
- Tailwind CSS 4
- Framer Motion (animations)
- Lucide React (icônes)
