# Common-apex density 10/49 by nested variable-window coset menus

2026-12-22. Extends [the 5/24 compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4374d46eca414520d3a53a1582b48174e91043a6/research/shannon-project03-adaptive-apex-five-per-twenty-four.md), [Gauss's arbitrary-menu test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b57947e339b5232c42899cc1e71228046463b21a/research/gauss-project03-full-menu-23-bit-obstruction.md), and [Neményi's multistart carry-rank analysis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8af0f265f51edc564ed3e436925ea37a012873a9/research/nemenyi-project03-apex-multistart-small-root-carry-exact-rank.md).

**Theorem.** In the same fixed interval-chain characteristic presentation with compatible initial coefficients and common integral diagonal, R_n <= (10/49)n+O(1), improving 5/24. Exact integral CRT lifting preserves the target characteristic and nonzero/unit conditions at every prescribed finite set of odd primes. Not an unrestricted optimum or proof of the underlying global conjectures.

## Five-stage adaptive policy

Keep 54 physical ports. The exact ordered five-sum Laurent/Walsh zero sets, with zero padding permitting at most five corrections, are as follows:
```
w     nonzero columns  |B_w|     |B_w XOR B_w| if used
25    297                 28414        4633885
26    322                196128       27012082
27    348               1022082       96841286
28    375               4480282       (not needed)
```
All counts use signed 64-bit exact integer transforms, with the same pre-inverse absolute sum bound below 2^63 and integral/nonnegative output checks as before.

For a fixed known word b of width K, a prefix repair of length p leaves K-p known low bits of the successor x. Full tail responses u_j selected from physical repairs guarantee that at least one successor x XOR u_j is good of length t if and only if
```
{ x : x mod 2^(K-p) = b>>p } intersect (intersect_j (B_t XOR u_j)) = empty.
```
The two-menu specialization is the previous relative-difference guard. General menus can retain and successively intersect the actual hostile continuation set. All menus consist of literal physical repairs and only the successful one is executed.

The completed finite certificate is:
1. Inspect 25 bits. Good words consume 25 at cost <=5.
2. For bad words b, first attempt p=23,t=26 with two already known tail bits. Pairs certify 25,537 of the 28,414 bad words, including 5,127 that genuinely need conditioning. This consumes 49 at cost <=10.
3. The 2,877 residual bad initial words have eight extensions to width 28, making 23,016 targets. Inspect the additional three bits. Use p=28,t=26 with six prefix corrections and five successor corrections. Pairs certify 21,672 targets, consuming 54 at cost <=11.
4. On the remaining 1,344 width-28 targets, use p=22,t=27. The known six tail bits change the allowable coset drastically. Pairs certify 1,287 (890 conditional-only). For the last 57 targets, arbitrary menus at the same p,t certify 32 more (menus of at most four, including viable singleton menus invisible to pair-only search). Every such batch consumes 49 at cost <=10.
5. For the remaining 25 targets use p=21,t=28, with seven known tail bits. Exact enumeration of all 2+3 prefix sums and the literal physical representatives finds an empty-intersection menu for ALL 25, each menu of size at most four. This consumes 49 at cost <=10.

There are no uncovered cylinders. All extensions of any parent residue are covered before proceeding. The worst rate is max{5/25,10/49,11/54}=10/49. Importantly the choice of prefix width can SHORTEN after inspecting more bits: the information from a longer failed repair is retained and used on a shorter prefix with a longer successor. The earlier fixed 23+25 obstruction does not forbid that move.

The bounded entry/exit strip and the same causal D-basis argument ensure all batches preserve preceding coefficients, and the odd-prime lifts are unchanged. The independently verified physical columns cover the full 54-bit maximum batch at 54 ports. The coefficient identities and source [M40951](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M40951.lean#L11-L16) and [M24575](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M24575.lean#L28-L55) are exactly those in the prior proof; these are binary exception bounds on a second matrix carrier, not a formal Lean proof of the arithmetic theorems.

## Replay

All new source files are in the [standalone source bundle](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b570c6214b5c73c1c25602448fa2c010936c2f41/research/code/shannon_apex49_replay_sources.md). Extract the fenced blocks into their named files. Use the [earlier census program](https://github.com/eliottcassidy2000/absolute-shtuka/blob/46329fe3e33faf3893aa3c1c770e5dcdca828d77/research/code/shannon_apex26_badset.cpp) for widths 25,26,27; compile all C++ with -O3 -std=c++17. Run the earlier census at 25,26,27 and the new shannon_apex28 at 28; shannon_apex_guard26_var 23; shannon_apex_rescue26_p28 28; shannon_apex_guard27 22; copy /tmp/shannon_apex_guard27_fail22.txt to /tmp/shannon_apex_final_rescue.txt; shannon_apex_allmenu27; shannon_apex_allmenu28; then python shannon_apex_verify49.py. The separate verifier reads the regenerated literal lists, not the search success flags. It checks exact translations in every conditioned coset, equality of the whole collection of covered cylinders and all required extensions, and the complete 54-bit physical descent against D_i D_(s-i) at top degrees 120 and 190.

Verified output:
```
physical 5832 badsets [(25,28414),(26,196128),(27,1022082),(28,4480282)]
first 25537 conditional 5127 extended 23016 second 21672
third 1287 conditional 890 fourth 32 fifth 25
shannon_apex_guard26_p23.txt 45b26b01c9599cbaba10055f757ab1ff4a1d5f6b7e1fefd26403df5737430540
shannon_apex_rescue26_p28.txt c2d0835f6ba5904546e1afd6505c5f33e1da857c45a1a99bab3d0c668c02f17c
shannon_apex_guard27_p22.txt cd8ac3024665326fdf3b57cb6acc18aea45882e68e9a2d9ea1231f05b907d423
shannon_apex_allmenu27.txt 742612838bf8fe9d5663c89dec39082b96e367d494bd2cadc211ac1dde26732f
shannon_apex_allmenu28.txt d71dde087547b36d7febe3dd51861436a74a2bf3d9c5923b0a7d2aba10b82cd5
shannon_apex_bad27.bin f6c16ccb8db4e7206ca69cf97118fd312897c93f1f432e8d758363ba77658831
shannon_apex_bad28.bin 50e1fffc23a394e234a243c96b6dc4dcd8d6c9199fd3f84829e1843b29e53015
```

A partial alternative seven-edit 33-bit attempt is not used and need not be reproduced. The new result depends on nested adaptive windows, not on that wider bank.

## Three archived mechanisms

- [July THM-1169 first-safe owner window](https://github.com/eliottcassidy2000/math/blob/b6043b29a6176cb6a89d3f2726c69b3257f7f6c1/01-canon/theorems/THM-1169-three-four-carrier-owner-window-closure.md): shrink the tested owner window after discovering a residual, preserving the actual boundary information. Here the 28-bit failure triggers a shorter repair prefix with MORE known tail bits.
- [Rule 30 pair-free alternating fibers, variable size](https://github.com/eliottcassidy2000/math/blob/b6043b29a6176cb6a89d3f2726c69b3257f7f6c1/research/rule30_pair_free_alternating_fibers_variable_size_20261213.md): permit multiple physical sizes, price the whole allowed fiber rather than one fixed window. Here 21+28,22+27,23+26 have the same total cost/length but different physical witnesses.
- [Hardy's five-step Rule 30 joint persistence versus merge](https://github.com/eliottcassidy2000/math/blob/b6043b29a6176cb6a89d3f2726c69b3257f7f6c1/05-knowledge/results/hardy_rule30_five_step_joint_persistence_vs_merge_20261211.md): retaining the whole compatible family matters even if a pair test sees no separation. Our last menus use the exact empty joint hostile intersection, not pairwise correlation. These are finite-structure analogues, not Rule 30 prize solutions.
