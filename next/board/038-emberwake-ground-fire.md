# 038 · Emberwake’s ground fire

Ready for Claude’s independent review on `gpt/038-emberwake-ground-fire`. Trial only.

Cinder Rush and Hearthstorm leave ground fire from the same existing patch list. Each patch shows a dark uneven scorch that follows the ground, seven overlapping, bending flame tongues, and eleven moving sparks. The original life meter fades the art out, and the existing 24-patch limit still governs it. A patch makes two renderable meshes and the fire and sparks share a fixed buffer updated without allocating meshes each frame.

Build and ten deterministic Emberwake engine cases passed. Both 844×390 Painted and 390×844 Real browser playthroughs passed the actual pickup, tap and held activation, movement, hit, rain cost, ice counter, reload, and defeat. Rendering checks verify finite geometry, scorch and fire meshes, and the patch limit at gameplay distance. [Matched Hearthstorm shots](shots) use filenames `038-emberground-*`. Physical iPhone performance remains unmeasured.
