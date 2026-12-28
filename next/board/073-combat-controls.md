# 073 · Whom you mean: lunge, lock, sliding to aim, camera

Rules in `play/focus.js`, plain first shapes in `play/focus-art.mjs`, test `focus-test.cjs`.

- **Strike** turns to the enemy and lunges up to about 20 units (locked), 17 (not locked). Never through walls, never across the court. In the air as before.
- **Lock** (above Strike; upright phone: above Jump; Tab): tap = next threat (near, in view, about to strike, shooting from afar come first), hold = let go. The camera keeps them in view a little over the shoulder, the stick is meant from them, so sideways is a circle. If one falls, the lock moves to the next within 30.
- **Power button, tap**: goes to the locked enemy, else the most fitting one in view, whichever way the camera looks. The camera does not jerk.
- **Power button, slide**: outline on the ground (line, cone, circle). Slide at once = the tap power, aimed. Hold first, then slide = the hold power, aimed. Back on the button = cancelled, nothing spent.
- **Camera** steps back for enemies beside and behind you, and frames a parry and the third cut of a combo.
- `F.shape(id, slot, big)` holds what each power draws. A power that is placed asks `P.focus.point()`; `P.focus.casting` tells who or where during the cast.

Changed on the way: Daylace's two lanes passed left and right of a single enemy; they close in on them now. Chokewisp's cloud reaches the one it is meant for.

AI: Claude
