# Product Detail Swatch Gallery Demo

A clean product detail page demo built with **HTML + CSS + JavaScript**, featuring a **default image gallery**, **color swatch-linked gallery switching**, **Swiper thumbnails**, and **Fancybox zoom**.

This version is intentionally structured to be easier to migrate into a **WordPress** or **WooCommerce** product page later.

---

## Preview

> Put your screenshots into the `images/` folder using the file names below.

### Main preview

![Main Preview](images/product-gallery-preview-main.png)

---

## Why this demo is useful

This project is not just a visual gallery demo. It is also a **good starting structure** for these scenarios:

- Static product detail demos hosted on GitHub Pages
- WordPress theme prototyping before dynamic PHP integration
- WooCommerce product pages that need swatch-based image switching
- B2B catalog or inquiry pages that do not require checkout
- Internal design reviews for product gallery interaction

---

## Key features

- Default gallery separated from swatch-linked gallery sets
- Color swatches switch the image gallery instantly
- Main slider + thumbnail slider interaction via Swiper
- Fancybox lightbox zoom for large image viewing
- Separate reset button for returning to the default gallery
- Inquiry modal that stays synced with the selected gallery state
- Cleaner data structure using **color slugs** instead of display text as keys
- Split file structure that is easier to maintain in GitHub repositories

---

## Folder structure

```text
product-detail-swatch-gallery-demo/
├── index.html
├── README.md
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── gallery-data.js
│       └── main.js
└── images/
    ├── Color-CF.png
    ├── Color-SG.png
    ├── Color-TK.png
    ├── coffee-01.png
    ├── coffee-02.png
    ├── coffee-03.png
    ├── coffee-04.png
    ├── coffee-05.png
    ├── coffee-06.png
    ├── default01.png
    ├── default02.png
    ├── default03.png
    ├── default04.png
    ├── smoke-grey-01.png
    ├── smoke-grey-02.png
    ├── smoke-grey-03.png
    ├── teak-01.png
    ├── teak-02.png
    └── product-gallery-preview-main.png
```

---

## How it works

### 1. `index.html`
This file contains the main page structure:

- the product gallery layout
- the product summary area
- the swatch section
- the inquiry modal
- third-party library loading
- custom CSS and JavaScript file references

This file is intentionally kept clean so it can later be moved into:

- a static HTML demo page
- a WordPress template
- a WooCommerce single product template override

---

### 2. `assets/css/style.css`
This file contains all custom styles for:

- page spacing and layout
- gallery card appearance
- Swiper arrows and thumbnails
- swatch button styles
- modal styling
- responsive adjustments

Keeping the styles in a dedicated file makes future maintenance much easier than using inline styles inside the HTML file.

---

### 3. `assets/js/gallery-data.js`
This file contains the demo data source.

Example structure:

```js
window.ProductGalleryData = {
  product: {
    title: 'Composite Decking Board Gallery Demo'
  },
  attribute: {
    name: 'Color',
    defaultLabel: 'Default Gallery'
  },
  defaultGallery: {
    slug: 'default',
    label: 'Default Gallery',
    images: ['images/default01.png', 'images/default02.png']
  },
  colorCollections: {
    'smoke-grey': {
      label: 'Smoke Grey',
      swatch: 'images/Color-SG.png',
      images: ['images/smoke-grey-01.png']
    }
  }
};
```

### Why this is better than the original static approach

The original version used display names such as `Smoke grey` as the main key.
This optimized version uses **stable slugs** such as `smoke-grey`.

That matters because future WooCommerce integration usually works better with:

- attribute term slugs
- variation IDs
- backend-generated JSON data

---

### 4. `assets/js/main.js`
This file handles the interactive behavior:

- rendering main slides
- rendering thumbnails
- building swatches
- switching between the default gallery and a color gallery
- syncing the inquiry form title
- initializing Fancybox
- handling form validation and demo submission

This file is where you would later connect the demo to WooCommerce variation logic.

---

## Better structure for future WooCommerce integration

This project is already organized in a way that is easier to migrate later.

### Current demo logic

- Click a swatch
- Load the gallery set tied to that swatch slug
- Update the selected color label
- Sync the inquiry title

### Recommended WooCommerce upgrade path

Later, instead of only switching images in the front end, you can:

1. connect swatches to `select[name="attribute_pa_color"]`
2. update the WooCommerce variation select value
3. trigger the `change` event
4. let WooCommerce match the variation
5. use the matched variation data to update the gallery, price, SKU, and stock state together

That approach is more stable for real product pages.

---

## Why the reset button is important

The original prototype switched back to the default gallery when the same swatch was clicked twice.

This repository uses a separate **Reset to Default** button instead because it is usually closer to real WooCommerce UX and easier to understand for users.

If you still want the original “click active swatch again to reset” behavior, you can add that back in `assets/js/main.js`.

---

## How to run locally

This is a static project.

You can open `index.html` directly in a browser, or run it with a simple local server.

Examples:

```bash
# Python
python -m http.server 8000

# Node.js (if you use serve)
npx serve .
```

Then open the local address shown in your terminal.

---

## How to publish on GitHub Pages

1. Create a new GitHub repository.
2. Upload all project files.
3. Go to **Settings > Pages**.
4. Choose the branch, usually `main`.
5. Select the root folder as the publish source.
6. Save the settings.
7. Wait for GitHub Pages to generate the site URL.

A typical GitHub Pages link looks like this:

```text
https://your-username.github.io/product-detail-swatch-gallery-demo/
```

---

## Suggested usage scenarios

### Scenario 1: Static design demo
Use this repo when you want to show a client how a product gallery and color swatches will behave before moving into WordPress or WooCommerce.

### Scenario 2: WooCommerce prototype
Use this repo as the front-end prototype before connecting real product attributes, product gallery images, and variation data.

### Scenario 3: B2B inquiry page
Use this structure for a product page where the main goal is image presentation plus inquiry submission instead of online checkout.

### Scenario 4: Internal UI testing
Use it to test gallery interaction, thumbnail counts, image quality, or swatch behavior with your team.

---

## Customization guide

### Change the product title
Edit this value in `assets/js/gallery-data.js`:

```js
product: {
  title: 'Composite Decking Board Gallery Demo'
}
```

### Change the default gallery
Edit:

```js
defaultGallery: {
  images: [ ... ]
}
```

### Add or remove swatches
Edit:

```js
colorCollections: {
  'smoke-grey': { ... },
  teak: { ... },
  coffee: { ... }
}
```

### Change styling
Edit `assets/css/style.css` to customize:

- brand color
- spacing
- card borders
- thumbnail style
- button style
- modal style

---

## Code walkthrough

### Gallery data layer
The gallery source is separated from the UI logic.
That makes it easier to replace the static JSON with:

- PHP-generated JSON
- WordPress localized script data
- WooCommerce variation data
- REST API data

### Rendering layer
The sliders are rendered dynamically from the data object.
That means the page structure stays mostly unchanged even when the image sets change.

### Interaction layer
Swatches do not directly hard-code image HTML.
They only tell the gallery which collection should be rendered.
This is the main reason the code is easier to scale later.

### Form sync layer
The inquiry form title is updated automatically based on the selected gallery state.
This is useful if you want leads or inquiry entries to remember which color the user was viewing.

---

## Recommended repository details

### Repository name
`product-detail-swatch-gallery-demo`

### Description
A product detail page demo with default gallery images, swatch-based gallery switching, Swiper thumbnails, Fancybox zoom, and a structure that is easier to migrate into WooCommerce later.

### Topics
`html` `css` `javascript` `bootstrap` `swiper` `fancybox` `product-gallery` `woocommerce` `swatches` `github-pages`

### Website
```text
https://your-username.github.io/product-detail-swatch-gallery-demo/
```

---

## Future improvements

- Connect swatches to real WooCommerce variation selects
- Load gallery data dynamically from PHP or JSON
- Add image/video mixed media support
- Add more product attributes such as size or finish
- Replace the demo inquiry handler with a real form submission endpoint
- Add lazy loading or performance optimizations for large galleries

---

## License

You can use this project as a personal demo, client prototype, or development starter.
Add your own license if you want to publish it publicly.
