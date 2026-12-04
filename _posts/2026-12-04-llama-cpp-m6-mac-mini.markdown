---
layout: single
classes: wide
title:  "Doubling llama.cpp generation speed on an M6 Mac mini"
date:   2026-12-04 09:00:00 +0000
categories: llm performance
---

There's an ongoing trend with optimising llama.cpp binaries for the hardware you're running it on. Here's my attempt for my mac mini using Claude Opus 5.5. My takeaway from this is to ensure the full extent of the
model is used (in this case Qwen's MTP, multi-token-prediction) before considering code changes.

* Using stock llama.cpp (`115deee8e`), it ran Qwen3.8-27B (IQ4_XS) at about 8.7 tokens/s on my 24 GB M6 Mac mini. This is quite close to the ~10 tokens/s ceiling set by reading 14.4 GiB of weights per token at ~154 GB/s.
* The big win for me was the model's built-in MTP layer used via llama.cpp's speculative draft feature (`--spec-type draft-mtp --spec-draft-n-max 4`). It guesses a few tokens ahead, taking the average to 17.8 tokens/s.
* I also registered the M6 in llama.cpp's Metal backend and tuned its flash-attention kernel using the tuning scripts, which made attention over a q8_0 KV cache 1.6-1.7x faster with no measurable quality loss that I could see (KL divergence 0.000018 vs f16).
* Changing some compiler flags (`-mcpu=apple-m6` instead of `native`, which clang reads as an M4, plus LTO) were worth doing, because the GPU does almost all the work so no serious loss or noise.
* I had to cap context at 48K with `-ngl all`, because beyond that llama.cpp quietly moves layers to the CPU and the speedup disappears.

![generation speed before and after](/assets/llm/m6_llama/01_headline.png)

![MTP draft length sweep](/assets/llm/m6_llama/07_mtp_sweep.png)

Is it worth doing? Yes! You might have missed a crucial setting that further increases t/s.
