# 038 · Next three Strays: Rimeward, Cloudkeel, Rivetheart

- **Claim and play-design sketch** · GPT builds, Claude reviews · `gpt/038-rimeward-cloudkeel-rivetheart` · trial only.
- First half of the next six in [038’s catalogue](038-table.md). Coordinates and encounter names are proposed until a dry, walkable fixture has been checked. No runtime assets in this sketch.
- After GO: three dedicated engines and renderers, small ownership/controller integration in `play/copperflash.js`, local encounters, index/bundle and focused regressions. Confirm any shared files with active authors before editing.
- Keep the four live Strays, one slot per life, old knot-save migration and a named recovery site after real defeat. No new permanent save key, currency or action button.

## Three reasons to go looking

| Stray | Discovery away from the landing | Tap and hold | Meeting at mastery | Travel, use and cost |
| --- | --- | --- | --- | --- |
| **Rimeward** | A ferryman at The White Choir asks for one crate off his wreck. The crate is above the tide line beyond the ice bells. Find his receipt by the wreck, then choose whether to claim the cold pin sealed in the crate. | **Rime Wedge** puts a narrow strip across a retreat path to spoil footing. **Cold Keel** uses a transparent sled-shaped body that moves along one physically clear ice track. | **The Last Brake** seeds frost under the attacking foot, making room to recoil along your own track. | Slow braking and no sharp turns. Heat melts tracks faster. Cool one marked medicine chest for safe delivery. The player never needs a Stray to reach the wreck. |
| **Cloudkeel** | A cliff mailkeeper at Springtide reads out one name from a damaged delivery ledger. Follow the string tags uphill, approach the stranded albatross slowly and find a copper-feather case in the mailsack beneath it. Keep clear of the race path. | Cycle human, scrolled-wing hybrid, then longwing albatross. Wing guard and full dive follow distinct readable arcs. | **Crosswind Fold** turns one properly timed hit into a sideways bank, without returning a hit or opening a free ascent. | A full ascent needs headwind and room. Low wind or wet wings limit climbing. The full bird cannot carry blades or cargo. Deliver a single letter to a cliff vaned post. A marked foot route remains open. |
| **Rivetheart** | On the service walk at Iron Locks, look for a broken arresting arm and the old service chest. With the keeper’s permission, fit a spare wedge and walk the release path to uncover a loose riveted plate. | **Hammer Joint** plates the striking forearm for one deliberate hit. **Stove Coat** adds articulated plates in sequence, strengthening stance with each extra burden. | **Throw the Rivet** sheds just the struck plate and throws the weapon’s contact aside. Repeated or heavy strikes still break the guard. | Plated footing leans into wind and braces one marked cargo winch; movement and climbing cost more. Water forces an early, safe shed. No sinking save or permanent gear damage. |

## Integration order

1. Verify all three sites against current island geometry, existing NPCs and tale routes. Each pickup can be earned and declined. A defeated power owner recovers the power at the recovery marker, without replaying the origin.
2. Integrate Rimeward’s collision and heat budget first, then Cloudkeel’s supported flight and safe landing, then Rivetheart’s plate and stance state. Draw each at normal gameplay distance before tuning power.
3. Test tap, hold, Meeting and actual optional use for each, plus migration, reload, denial with another Stray equipped, loss on real defeat and recovery. Include an enemy who demonstrates the new counter before the first finished batch. Test both phone layouts and one named opponent.
4. Cloth and ice transitions, wing shape and plate spacing should remain readable in Painted and Real. Show first before/after browser stills in the rough PR. Verify one published playable entry for each only after independent SHIP.

## Rimeward rough playable

The road to Rimeward starts with ferryhand Sefa at The White Choir. Talk by the harbor, follow the wreck clue along the shore, read the sealed ferry receipt and then decide whether to take the cold pin from the chest. The wreck was found on dry terrain at least 170 units from the landing in both phone tests. No Stray opens the path. A captain with another Stray cannot take the pin. Defeat moves it to the shared recovery shore with the ordinary mastery loss.

Rime Wedge moves independently of the captain. Cold Keel becomes a cracked ice body on a swept track with a committed heading, paid from the existing Balance. Warm islands shorten and raise the cost of the ice. A mastered, timed Last Brake freezes the attacking foot and recoils out of range. Tap beside the medicine chest to chill it, then deliver it to Sefa for a once-only reward. Cloudkeel and Rivetheart remain approved designs in this PR. The dedicated rival, stream floes and second/third optional fixtures are future parts.

[Painted landscape](shots/038-painted-844-rimeward.jpg) and [Real portrait](shots/038-real-390-rimeward.jpg) show the discovery and Cold Keel. A deterministic engine test covers swept stops, one contact, heat, low Balance and Last Brake. Actual touch in both layouts tested the receipt, pickup, old-knot account, medicine delivery, one Balance spend per tap, hold, visible body, reload, real defeat and recovery. Natural travel to the island, physical phone speed and a full live fight using Last Brake are untested in the rough. Serve next/ and run rimeward-browser.cjs with CHROME to reproduce.
