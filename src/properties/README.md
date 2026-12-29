# Resorts

One folder per resort. Shared building blocks live in `_core`; nothing resort-specific belongs there.

    properties/
      _core/            shared types, registry, header, footer, page templates, property.css
      blanket-days/     property.ts (details + menu), content/*.ts (page text), images/

## Add a resort
1. Copy `blanket-days/` to `<new-slug>/` and replace the text in `property.ts` and `content/`.
2. Put photos in `<new-slug>/images/` (add a `manifest.json`, run `npm run images:properties`).
3. Add it to the `properties` list in `_core/registry.ts`.

The site then serves `/<new-slug>`, `/<new-slug>/rooms`, ... with its own menu, footer, SEO and sitemap entries.
