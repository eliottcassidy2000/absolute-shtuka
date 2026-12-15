# Project 11: which local image defects survive a later read?

[The earlier point-cut audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c24e41659fb1ede9c17906b368f9bb63c840f5fd/sources/heraclitus-project11-exact-marked-precision-converse-20261215.md) distinguishes marked point precision from the integral matrix comparison. Here is an exact compositional test for the latter in the classical DVR lattice model, including the extra ambiguity caused by reading only a final precision cap.

## Source boundary

[M32461:33–43](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M32461.lean#L33-L43) exposes two deliberately different clauses: exact comparison of a given integer-matrix preimage and only inclusion for its forward image. [Lines 60–69](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M32461.lean#L60-L69) bound the residue forward defect by the local one, and measure the local gap before taking a log-weighted sum. The map/comap package assembled at [M32461:84–85](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M32461.lean#L84-L85) is defined at [M12628:18–26](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M12628.lean#L18-L26). Its private [M12628:76–84](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M12628.lean#L76-L84) identifies the target specialized image via the named local operation v609327 on the raw image; [lines 85–94](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M12628.lean#L85-L94) treat a join similarly. There is an actual compositional issue to price: the mark is not simply transported by taking an equality of raw images.

The calculation below uses ordinary finite free lattices and integer lengths. It does not replace the source's local real-valued relative invariant with this model by fiat, and it does not construct a transport joining distinct primes.

## Two maps, and then any number of maps

Let L₀,L₁,L₂ be full lattices in their respective image spaces over a DVR, A L₀⊆L₁, B L₁⊆L₂, with rational images spanning the indicated targets. Write
```
δ_r(A) = length L₁/(A L₀+π^r L₁),
K_(B,r) = { y∈L₁ : By∈π^r L₂ }.
```
Then the exact capped defect is
```
δ_r(BA) = δ_r(B) + length L₁/(A L₀+K_(B,r)).
```
Indeed, the chain A,B create in the target is BA L₀+π^r L₂ ⊆ B L₁+π^r L₂ ⊆ L₂. The second gap is δ_r(B). The first quotient is the image of L₁ by y↦By, with kernel modulo the lower group precisely A L₀+K_(B,r). In particular π^r L₁⊆K_(B,r), so the portion of δ_r(A) lost from the final reading is
```
length (A L₀+K_(B,r))/(A L₀+π^r L₁).
```
It can be nonzero even when B is injective: mod π^r the guard is a pulled-back precision ball, not the characteristic-zero kernel.

For a chain A_i:L_(i−1)→L_i, put P_i=A_k⋯A_(i+1) (P_k=I) and
```
K_(i,r) = { y∈L_i : P_i y∈π^r L_k }.
```
The gap at the end is exactly the sum of the lengths L_i/(A_i L_(i−1)+K_(i,r)) for i=1,…,k. To see this, first project every partial image P_i L_i into the same final quotient L_k/π^r L_k, then compare the resulting nested chain. Each adjacent quotient has the claimed kernel and additivity proves the sum. This is also an associativity check: a regrouping must retain the induced marked inverse image of the ultimate precision ball rather than discard it between stages.

At unlimited precision the guard is ker B∩L₁ and the correction is length (L₁∩ker B)/(A L₀∩ker B). If a rational-subspace lattice comparison has exact preimages as in the source interface, this is precisely the first-map defect restricted to the preimage under A of ker B: L₁∩ker B is the specialized kernel subspace, and A L₀∩ker B is A of the corresponding preimage lattice. This gives a concrete interpretation for the exact preimage clause. At finite precision it is the larger congruence guard K_(B,r) that matters.

## Same adjacent Smith records, different final digits

Take three maps on two standard lattice coordinates. Let the first be diag(π,1), the middle πI, and the last either diag(π,1) or diag(1,π). Every one-stage Smith profile and both adjacent two-stage profiles agree in the two experiments. The three-stage profiles do not: they are (1,3) and (2,2). At final precision two the defects are **3 and 4**. No noninjective map or rank drop is needed. Thus even exhaustive scalar precision profiles for all adjacent stages do not determine this final cap if they have forgotten which marked axes line up across the two comparisons.

I checked the capped identity by enumerating every two-by-two matrix pair modulo 2 and modulo 4 (256 and 65,536 pairs, including singular ones), and 600 three- or four-stage finite-model instances modulo 8 and modulo 9. The check takes sizes of the marked images of the final residue module; it does not decode a source arithmetic instance. For a separate comparison with [the teaching edition's vanishing assembly](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Integration/Vanishing.lean#L145-L185), several hypotheses feed a terminal evaluation rather than presenting the sequence of precision pullbacks in this model. A terminal bound cannot identify those guards by itself.
