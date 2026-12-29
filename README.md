# Step & Style

An online shop for shoes and bags in Mogadishu, Somalia, built as a front-end group project.

**Live site:** https://step-and-style.github.io

## Features

- Sign up, sign in and sign out
- Product catalogue with search, filters and sorting
- Product pages with sizes, colours and a size guide
- Shopping bag, promo code and checkout form
- Wishlist
- Dashboard with orders, stock and CSV export
- Contact page with WhatsApp links and common questions
- Layout for phones, tablets and desktops

## Built with

React, React Router and Vite.

## Branches

- `main`: the built site that visitors see
- `source`: the source code

## Run it on your computer

You need [Node.js](https://nodejs.org) (LTS) and Git.

```bash
git clone -b source https://github.com/step-and-style/step-and-style.github.io.git
cd step-and-style.github.io
npm install
npm run dev
```

Then open the address that Vite prints.

## About the login

This project has no backend. Accounts, orders and wishlists are saved in each visitor's own browser, and passwords are not encrypted. The login is a demonstration, so please don't use a real password. The dashboard starts with sample orders.
