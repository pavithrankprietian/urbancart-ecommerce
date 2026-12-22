# UrbanCart — E-Commerce Website

A responsive front-end e-commerce storefront built with **HTML, CSS and vanilla JavaScript**. It includes a product collection, category filters, search, sorting, a shopping cart and browser-based cart persistence.

## Features

- Responsive layout for desktop, tablet and mobile
- Product cards with category, price and sale labels
- Search products by name or category
- Filter products by Tech, Home and Style
- Sort by featured order or price
- Add items to cart and adjust quantities
- Automatic subtotal and cart item count
- Cart saved in `localStorage`
- Accessible labels and keyboard Escape support for closing the cart
- No framework or build step required

## Project structure

```text
urban-cart-ecommerce/
├── index.html
├── style.css
├── script.js
├── README.md
└── .gitignore
```

## Run locally

1. Download or clone this repository.
2. Open the project folder.
3. Double-click `index.html` to open it in a browser.

You can also use the **Live Server** extension in Visual Studio Code for a local development server.

## Upload to GitHub

### Option A — GitHub website

1. Sign in at [GitHub](https://github.com/).
2. Click **New repository**.
3. Enter `urbancart-ecommerce` as the repository name.
4. Choose **Public** or **Private**, then click **Create repository**.
5. Extract this ZIP file on your computer.
6. In the new repository, choose **Add file → Upload files**.
7. Upload the project files and folders (not the ZIP itself).
8. Click **Commit changes**.

### Option B — Git command line

```bash
git init
git add .
git commit -m "Initial commit: UrbanCart e-commerce website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/urbancart-ecommerce.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

## Customization

- Edit the `products` array in `script.js` to add or update products.
- Update colors and layout in `style.css`.
- Change the store name, hero content and sections in `index.html`.

## Important note

This is an educational/demo storefront. It does **not** include a backend, user accounts, inventory management, order processing or real payment gateway. The checkout button intentionally displays a demo notice. Do not collect or enter real payment information.

## License

This project is provided for learning and personal portfolio use. You may modify it for your own projects.
