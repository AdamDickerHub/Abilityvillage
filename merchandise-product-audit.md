# Ability Village Shirt Listing Audit

Reviewed August 25, 2026 from the two user-provided Polar Magic Designs listings.

| Item | Store listing | Price | Support message | Variants observed |
|---|---|---:|---|---|
| Ability Village 1 | `https://polarmagicdesigns.com/products/ability-village-1?variant=48636421341425` | $17.95 | Listing says $2.00 from every shirt sold is donated to Ability Village. | White, Spearmint, Natural, Lavender, Cherry Blossom, Ash; sizes S–6XL. |
| Helpipedia Shirt3 | `https://polarmagicdesigns.com/products/helpipedia-shirt3?variant=48619299406065` | $17.95 | Listing says $2 from every shirt sold is donated to HELPipedia.org. | Pistachio, Olive Drab Green Heather, Lavender, Heather Purple, Aquatic Blue, Aqua; sizes S–6XL. |

The site will use the user-supplied store listings as the purchase destination, make the external-store relationship clear, and present the donation language exactly as described by each store listing. Product images will be copied into managed project storage for reliable display.

## Approved image source references

- Ability Village 1 front: `https://polarmagicdesigns.com/cdn/shop/files/ninjapod_13459016_f_PC43_3495_f.jpg?v=1787444135&width=1200`
- Helpipedia Shirt3 front: `https://polarmagicdesigns.com/cdn/shop/files/ninjapod_13447517_f_PC43_0eef_f.jpg?v=1787289067&width=1200`

## Implementation verification

The local public destination at `/shop` renders both managed product images, both exact Polar Magic Designs purchase URLs, the external-checkout disclosure, current store-listed support context, and a link back to free Resources. Desktop and 390px mobile presentation were reviewed; both product cards and their purchase actions remain visible and usable.
