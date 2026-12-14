# Paradise Nursery

A React storefront for 18 indoor plants across Easy Care, Tropical and Flowering collections. Prices are in US dollars. Plant imagery is AI-generated and stored locally.

## Run locally

Use Node.js 22.12+ and npm. Run `npm ci` followed by `npm run dev`. Run `npm run build` to refresh the production files in docs after editing the source.

## Publish on GitHub Pages

1. Create a public repository named paradise-nursery on GitHub.
2. Extract the ZIP and upload the contents, keeping src, public and docs alongside README.md at the repository root. Commit to main.
3. In Settings → Pages, select Deploy from a branch, main and /docs. Save.
4. Open the published URL shown on the Pages screen and check all three pages. Hash navigation supports project subdirectories.

## Submission files

Open each link on GitHub and copy the resulting address for the assessment.

- [Project overview](README.md)
- [Company details](src/AboutUs.jsx)
- [Landing page styles](src/App.css)
- [Landing page and navigation](src/App.jsx)
- [Redux Toolkit slice and store](src/CartSlice.jsx)
- [Product catalog and shared navigation](src/ProductList.jsx)
- [Shopping cart](src/CartItem.jsx)

## Check the cart

Add a Snake Plant and a ZZ Plant. Both buttons should become disabled. The cart should show two plants totaling $42. Increase Snake Plant to two for a $36 line and $60 total. Decrease it, then delete it. The remaining plant costs $24. Checkout shows Coming Soon. Continue Shopping allows adding the Snake Plant again. Decreasing a quantity to zero removes that item. Reloading clears the in-memory cart.
