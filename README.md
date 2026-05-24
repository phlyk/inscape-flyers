# Flyer workflow

This repo now keeps each event in its own folder and exports slides from the active event or a folder you pass in.

## Structure

- `events/april-26/` is the archived April 2026 flyer pack.
- `events/june-26/` is the current June 2026 event pack.
- `stems/event-starter/` is the reusable starter kit for future events.
- `assets/` stays at the repo root and is shared by all event folders.

## Export slides

Export the active event from `flyer.config.json`:

```bash
npm run export
```

Export a specific event folder:

```bash
node export.js events/june-26
node export.js august-26
```

## Start a new event

1. Copy `stems/event-starter/` into `events/<new-event>/`.
2. Update the HTML copy for the new event.
3. If needed, point `activeEvent` in `flyer.config.json` to the new folder.
4. Run `npm run export`.
