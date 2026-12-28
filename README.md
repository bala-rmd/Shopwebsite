# Raja Paints | Product Catalog

Raja Paints helps visitors explore paint products and compare features before contacting the shop. The home page also introduces services such as color consultation, custom mixing, bulk orders and delivery.

## Explore the catalog

- Browse products by category, then select an item to see its description, brands and features.
- Use the navigation menu to explore shop services and contact information.
- Follow the return link when a category is unavailable.

## Run locally

With Node.js and npm installed, run:

```bash
git clone https://github.com/bala-rmd/Shopwebsite.git
cd Shopwebsite
npm install
npm start
```

Open [the storefront](http://localhost:3000). Run `npm run build` to create a production build in `build/`.

## Project structure

| Path | Responsibility |
| --- | --- |
| `src/App.js` | Routes for the home, category and product pages |
| `src/pages/Home.jsx` | Store introduction, services and contact section |
| `src/pages/CategoryPage.jsx` | Looks up a category using the URL parameter |
| `src/pages/ProductDetail.jsx` | Displays product information and handles missing items |
| `src/utils/productsData` | Local catalog data |
| `src/styles/` | Page styling |

## Scope

This is a frontend catalog. Product data comes from the local JavaScript module. No database or payment service is required. To add a product, follow the existing data structure, give the item a unique ID and verify that its detail page opens from the category list.
