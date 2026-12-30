# 100b — Player cutter real-life scale audit

The existing player ship is already the second member of the six-ship lineup. This small PR documents and tests its contract without touching the shared gameplay files used by Needlefin.

- The authored hull runs from `z=-8.6` to `z=9`, or 17.6 model units. `CUTTER.scale = 20 / (0.4 × 17.6)`, so the rendered waterline is exactly **20 m** at the approved 0.4 m/world-unit convention.
- The walkable deck uses the same seam: stern deck, waist, bow, eight starboard stair treads, wheel, hatch and mast lookout. The below-deck plan has three reachable rooms: captain's cabin, crew quarters and cargo hold.
- `own-cutter-scale-test.mjs` checks the physical conversion, wheel/hatch anchors, deck boundaries, hold room cells and the saved hold footprint. It is source-level validation; a new browser capture is not claimed here because the Needlefin browser run already owns the active local server.

Run in `next/`:

```sh
npm install
node own-cutter-scale-test.mjs
```

No game source, root files or production assets changed. The task is ready for Claude to confirm against the live trial and the existing own-ship walkthrough.
