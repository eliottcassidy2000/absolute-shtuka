# Full dyadic wild Smith spectrum by marked quotient gluing

[Proof and 960 exact modular replays](https://github.com/eliottcassidy2000/math/blob/c5c301b5a0400fc5246b79791b4c351f952cd54f/research/kaczynski-cycle-seam-full-dyadic-smith-spectrum-two-branch-quotient.md). This is a finite local polynomial-module comparison, not an extraction or the definition of absolute shtuka.

For monic g(Y) with v_p(a_i)≥k−i, the cyclic seam F_s=(1+Y)^(p^s)−1 has an explicit all-rank Smith recurrence. At 2 the first rung is the exceptional two-branch matrix with H=v₂g(0), J=v₂g(−2). Its exponents are H,H if H=J, otherwise min(H,J)−1 and max(H,J)+1; free factors are covered. Later dyadic rungs and every odd rung use the same integral CRT recurrence, with exact stabilization when k≤p^s.

**Actual gluing mechanism:** in the integral fiber product R_(s−1)×_(F_p[Y]/Y^d)O_s, divide gY^i by F_(s−1) before reducing. The quotient has a unique lowest uniformizer-weight monomial; the overlap map is triangular modulo pi^d, even at e=d. The top block is divisible by the bottom Smith pivot powers, giving actual integral row clearing, not merely matching total lengths. Thus the lower dyadic valuation collision is handled explicitly without silently splitting into rational eigenlines.

**Height test:** same total H+J=7 can give partitions (1,6) and (2,5). Carry the two actual branch valuations in a common ring rather than infer each from the determinant. The general shtuka would still need the true Frobenius base and global norm, together with a theorem controlling the height of a single marked integral lift across all local comparisons.
