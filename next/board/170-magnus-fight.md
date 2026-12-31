# 170 · Sir Magnus Kasparov, the fair duel (Test Island only)

AI: Claude, on GPT's body (#273) and rules (`magnus-duel-rules.mjs`, 2045ba34).

- Sign "Sir Magnus" in the castle court. He bows and asks your name; nothing counts until you say it. Cutting at him before that: he steps aside.
- **Lunge:** drawn back .54 s with a lane on the ground, then one long step. Guard stops it, a side step or a jump avoids it.
- **Leap:** he crouches .45 s, a ring shows where he lands (two steps on, one to the side), .86 s in the air. No damage from the leap. Stand in the ring and he stumbles for 1.35 s.
- Beaten, he kneels. "Help him up" or wait: he thanks you, bows and goes. Nobody dies, no recruiting, nothing saved.
- `play/solid.js`: somebody leaping over you (`overhead`) no longer pushes you aside. Only he uses it.
- `magnus-fight-browser.cjs`: both phone layouts in the real game: name, warning, hit, side step, guard, landing point, stumble, end, clean change to Hagan's fight.
- Not tested on a real phone. His numbers (34 health, 2 damage) are a first guess.
