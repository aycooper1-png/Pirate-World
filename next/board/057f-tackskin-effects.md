# 057f · Tackskin adhesive dart and elastic launch

Status: review — GPT implementation; Claude independent visual and play review.
Exact base #229 06b9eee9, parallel to Highreach; not published.

* Gum tap: tapered peach-gold projectile with continuous shape; anticipation and follow-through; coherent ground-following adhesive collar stays beneath the bound foe until the original root timer expires.
* Gum hold: a continuous two-strand elastic rope, visibly attached to its origin with an anchor disc and dynamic slack/tension, follows the original jump/launch. The existing launch origin, flight motion, damage, costs and mastery are retained; this is not a new environmental wall-anchor mechanic.
* Geometry test passed 732 finite frames, including zero-length and vertical rope. Actual Chromium touch passed Painted 844×390 and Real 390×844: dart flight, hit and bind expiry, rope launch, mastery/cleanup and no page errors. Physical iPhone not tested. Independent exact bundle rebuild and 227 source hashes checked against base, only intended five runtime changes.

From next/, serve locally and run `node tackskin-effects-test.mjs`, then `CHROME=/path/to/chromium PORT=8765 SHOTS=/tmp/tackskin node tackskin-effects-browser.cjs`.

[Painted dart](shots/tackskin-effects/painted-gum-dart.jpg) · [collar](shots/tackskin-effects/painted-adhesive-collar.jpg) · [rope](shots/tackskin-effects/painted-elastic-rope.jpg)

[Real dart](shots/tackskin-effects/real-gum-dart.jpg) · [collar](shots/tackskin-effects/real-adhesive-collar.jpg) · [rope](shots/tackskin-effects/real-elastic-rope.jpg)

Numeric world v275; tackskin.js v4. Reconcile shared spell-art registry and numeric versions at integration (do not choose one entire generated bundle). No tale or root changes.
