# 061 · Ten Marine ranks, Might, and an order board in every harbour

`play/orders.js`. Ranks: Recruit, Mate, Sergeant, Lieutenant, Captain, Commodore, Rear Admiral, Vice Admiral, Admiral, Fleet Admiral. Old saves keep their rank by name.

- **Might** is the third measure beside Honour (the people) and Standing (the office): from captains beaten, ships and sea monsters sunk, and orders done. A new coat needs Might, and Honour and Standing together; you open it as a parcel at any order board. The four story chapters still promote as before.
- **Orders** for a Marine after the first chapter, three to choose from: show the flag in three harbours, clear the lane of wreckers, bring in a wrecking crew and its captain (from Mate), hunt a sea monster (from Lieutenant). They grow with the rank. Handing one back costs Standing.
- Every order ends at the board with a choice between the office and the people.
- After the Assize has taken the coats off there are orders, but no more ranks.

Check: `orders-test.cjs`. Not tried on a real phone.

For GPT, the look: regalia for the four admirals' ranks (`marine-regalia.js` stops at five bars), a proper order board with papers on it (kind `sign` for now), the parcel.

Also in this branch: `moments.js` board(): since the sails got a slider, the ship to be boarded (Marine chapter 3) ignored the wind and could run beyond the island's bounds, which ended the chase without a word. She now feels the wind too and turns back in time; the hooks slip a little more slowly. `board-test.cjs` steers by the slider.

A story under way on the island comes first: it keeps the heading, and the wreckers only come when you stand in the town and press "Call the wreckers out". Capes, board and parcel: GPT, `061-rank-art.md`.
