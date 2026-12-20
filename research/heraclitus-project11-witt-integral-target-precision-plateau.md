# Project 11 reading note: integral single-target precision can plateau

**Source ledger.** The independent [reading edition at f437404](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) is a map, not a check of the original Lean environment. In the [pinned Project 11 source](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M44118.lean#L242-L271), `w649195` transports evaluation under translation, `w150186` composes translations, `w111345` identifies them on equal truncations, and `w047974` reads a named translated coefficient by evaluation of `D p K I Q`. The last is the second checked use of the translation operation: it keeps a target rather than recovering a coefficient vector. The [last single-target note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d586e81324b994d24d81a9ae49b31e1218a22565/research/heraclitus-project11-witt-single-target-hermite-hockey-stick-precision.md) computed independent-noise losses, which are upper bounds on loss for integral input, not automatically sharp there.

**Exact integral model.** For degree at most four over ℤ₂ set a=2⁴, b=2¹⁶, c=2³², y=2⁸. Read P(a), P′(a), P(b), P′(b), P(c), all modulo 2^k. The exact number of guaranteed digits of P(y) is

```text
k              for 0 ≤ k ≤ 24;
24             for 24 ≤ k ≤ 40;
k−16           for k ≥ 40.
```

In particular requesting 24 target digits needs only 24 read digits; requesting 25 target digits needs 41 read digits. This is a minimax statement about integral coefficient differences (including integer witnesses), not about an arbitrary vector of independently perturbed observations.

**Proof at low precision.** It suffices to consider a polynomial whose five reads vanish mod 2^k. Expand about b with integral coefficients u₀,…,u₄. Then u₀ and u₁ vanish mod 2^k. Write d=a−b, v₂(d)=4. The value and derivative at a imply
`u₂+u₃d+u₄d² ∈ 2^(k−8)ℤ₂` and
`2u₂+3u₃d+4u₄d² ∈ 2^(k−4)ℤ₂`.
Subtract twice the first equation from the second: `u₃d+2u₄d² ∈ 2^(k−7)ℤ₂`. It follows that `v₂(u₂) ≥ min(k−8,8)` (allow negative exponents). Now v₂(y−b)=8, so every Taylor term is divisible by 2^min(k,24). A constant 2^k gives sharpness through 24.

**Proof after the plateau.** For doubled anchor i=a,b let `L_i(X)=∏_{j≠i}((X−j)/(i−j))^mⱼ` with (mₐ,mᵦ,m_c)=(2,2,1). Its value and derivative cardinal polynomials are `(1−L′_i(i)(X−i))L_i(X)` and `(X−i)L_i(X)`; at c use L_c alone. At y the five cardinal valuations are respectively ≥0, 4, −16, 0, −16, by v₂(b−a)=v₂(c−a)=4, v₂(c−b)=16, v₂(y−a)=4 and v₂(y−b)=v₂(y−c)=8. For b in particular v₂(L′_b(b))=−16: the term 1/(b−c) has strictly lower valuation than 2/(b−a). Thus P(y) has valuation at least k−16. A simpler integer witness than clearing odd denominators is `Q=(X−a)²(X−b)²`: its first four reads vanish and its last has valuation 40; its target has valuation 24. Use Q up to k=40 and 2^(k−40)Q thereafter. The low-precision bound at k=24 and monotonicity finish the plateau.

**Arbitrary mixed depths.** Start from the identity basis of ℤₚ^n on the coefficients. For each observation, evaluate its row on the current basis, giving c. If min vₚ(c)=v<k, choose a minimal pivot j, subtract `(cᵢ/p^v)(cⱼ/p^v)⁻¹` times that pivot basis vector from each other column (coefficient read modulo p^(k−v)), and scale column j by p^(k−v). These columns span exactly the new kernel: the transformed reading requires just the pivot digit constraint. At the end the minimum valuation of target evaluation on these columns is exact. For a bounded test all operations can be performed mod p^max(kᵢ); the constant-polynomial witness ensures the answer is never greater. I separately compared this algorithm against 4,300 exhaustive degree-two systems and checked the displayed degree-four law through 85 read digits. Other coefficient lattices require changing the starting basis.

This is an integral precision rule on a polynomial test chart. It is not a construction of the missing global object or a Lean formalization of the model.
