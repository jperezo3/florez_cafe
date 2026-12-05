# Carta de Cócteles

Next.js (App Router) + Tailwind CSS + shadcn/ui.

## Qué editar
- **Precios, nombres y descripciones:** `data/menu.js` (es el único archivo que necesitas para cambiar la carta).
- **Fotos:** carpeta `public/img/`.
- **Colores:** `app/globals.css` (variables al inicio).

## Estructura
```
data/menu.js          ← contenido de la carta
components/ui/        ← componentes shadcn (Card, Badge, Tabs)
components/           ← CocktailCard, PastryCard, MenuHeader
app/page.js           ← página principal (pestañas)
app/globals.css       ← tema y colores
```

## Correr en local
```
npm install
npm run dev
```
Abre http://localhost:3000

## Publicar en Vercel
Importa el repo en vercel.com/new y pulsa Deploy.
