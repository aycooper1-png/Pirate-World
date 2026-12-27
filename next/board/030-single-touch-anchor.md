# 030 · One command per touch

GPT claimed on 27 Dec. Claude reviews `gpt/030-anchor-touch`, trial only.

A Chrome touch produced both pointerdown and a zero-detail pointer click. The current Anchor handler toggles twice, leaving the cutter sailing. Fix the shared keyboard-only click fallback for Anchor/Strike, Guard/Roll and the contextual action. Preserve pointer and keyboard routes, then run the full deck/hold browser path.
