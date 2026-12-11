# GLOWÉ SKIN — Premium Skincare Storefront

A responsive skincare e-commerce frontend built with HTML, CSS and vanilla JavaScript.

## Run locally
1. Extract the ZIP file.
2. Open `index.html` in a modern browser.
3. For best results, use VS Code with the Live Server extension and open the project folder.

## Included features
- Luxury responsive storefront and mobile navigation
- Product catalogue with category filters, search and sorting
- Add-to-cart, quantity controls, remove item and subtotal
- Wishlist
- Cart and wishlist persistence using LocalStorage
- Skin preference quiz with general AM/PM routine suggestions
- Ingredient education section
- Newsletter form interaction
- Demo checkout flow and toast notifications

## Project structure
- `index.html` — page markup
- `css/style.css` — styling and responsive layout
- `js/products.js` — sample product catalogue
- `js/app.js` — interactions and LocalStorage logic
- `assets/` — reserved for your own local images and assets

## Customization
- Edit product details and image URLs in `js/products.js`.
- Change brand colors and typography at the top of `css/style.css`.
- Replace remote image URLs with optimized images stored in `assets/` before production.

## Important production notes
This is a frontend portfolio/demo project. Checkout does not process payments. Login, real accounts, inventory administration, order storage, and secure payment processing require a backend and appropriate security controls. Do not store real passwords or payment details in LocalStorage. The skin quiz is educational and is not a medical diagnosis.

Some editorial/product photos are loaded from Unsplash and require an internet connection.
