# The integral Roth carrier has an exact low-jet cutoff

## What becomes visible

This extracts the positive jets of [Riemann’s common integral evaluation carrier](https://github.com/eliottcassidy2000/math/blob/80d435d732890effea7df9440cb650150be8f8af/research/absolute_shtuka_roth_common_integral_big_witt_evaluation_carrier_20261215.md), not a common lattice of terminal rows. It complements [Ramanujan’s mixed-precision value and jet reduction](https://github.com/eliottcassidy2000/math/blob/6bfe83477462fef5c37c3ca45e4e9737983b878c/research/ramanujan_roth_coset_jet_mixed_precision_exact_reduction_20261215.md): here the requested values already come from one fixed graph point, so arbitrary transverse Taylor data are not available even if many output reads are admitted.

Take an odd prime p, formal axes Z=(T,S,...) and the integral ghost data g(Z^{p^i}), with powers taken componentwise. For the released Roth graph use g(T,S)=F(x(1+T),y(1+S)). Denote the integral p-typical coordinates by a_i and their constants modulo p by C_i. Work in R=F_p[Z]/(Z)^p and put U_i=a_i mod p−C_i. The truncation is by *total* order; pure or mixed named axes are not identified. Write log(1+u) for its polynomial through order p−1.

Start with S_0=C_0 log(1+U_0/C_0) if C_0≠0, and S_0=0 otherwise. For i≥1 the exact rule in R is

    U_i = −S_(i−1)
    S_i = S_(i−1)                                 if C_i=0
    S_i = S_(i−1) + C_i log(1−S_(i−1)/C_i)          if C_i≠0.

In particular, over an odd prime and while the orders are visible, a zero digit leaves the next positive jet unchanged; a nonzero digit doubles the first visible total order d and replaces its leading homogeneous form L in S by −L²/(2C_i). Once 2d≥p, the next and all later jets in R are zero. This is about the normalized digit, before its p-power dilation in a fixed-length chart. At p=2 all positive sub-p jets vanish after the first active update, with no quadratic coefficient to read.

For a nonzero S_0 of order d, among U_1,...,U_n the exact F_p-linear span dimension is

    min(1 + #{1≤i<n : C_i≠0}, 1 + floor(log₂((p−1)/d))).

There is one representative per distinct visible order (these are independent); repeated states on zero digits are literally equal. If S_0=0 the rank is zero. With a smaller shared read cutoff M<p, replace p−1 by M, with rank zero when d>M. A digit can be recovered from successive positive jets: U_(i+1)=U_i detects C_i=0 while U_i is visible; if 2d<p, comparing the degree-2d leading form of U_(i+1) with the square of the degree-d leading form of U_i recovers C_i exactly (the multiplier is 1/(2C_i)). At the cutoff any nonzero digit is detected by disappearance, but its value is no longer recoverable from these jets. Later constants are then invisible to these reads.

For F=X+Y at (1,1), p=11, the first constants C_0,...,C_4 are (2,1,6,4,7), and U_1,...,U_5 have orders (1,2,4,8,∞). At (1,2) the constants start (3,0,10,9,7), yielding (1,1,2,4,8). Equal depth does not fix where rank is lost. More strongly, two nonzero updates a,b change the leading form to −L⁴/(8a²b) (if 4d<p); reversing them changes it when a≠b. The unmarked count is enough for the rank, not for the read.

## Proof from the integral ghosts

The identity g(Z^{p^i}) = sum_(j≤i) p^j a_j(Z)^(p^(i−j)) is integral. For i≥1 the left side has no positive terms of total degree <p. Subtract constants, retain precisely those terms, and divide the integral identity by p^i. For j<i write r=i−j, a_j=A+B with A its integral constant. Only 1≤l<p appear in the binomial expansion. Each coefficient after division is integral because

    binom(p^r,l)/p^r = binom(p^r−1,l−1)/l ≡ (−1)^(l−1)/l (mod p).

This is read in Z_(p); its denominator is prime to p. If C_j=0 every term vanishes modulo p since p^r−l>0. Otherwise the coefficient after reduction is exactly the corresponding one of C_j log(1+U_j/C_j), using C_j^(p^r)=C_j. The j=i term gives U_i. Thus S_i is the cumulative sum of these contributions, and substituting U_i=−S_(i−1) gives the displayed update. Squaring a nonzero leading homogeneous form does not annihilate it in F_p[Z]; it only disappears when its total order reaches p. This proves the cutoff and the exact ranks, without a generic-position assumption. A direct modular replay compares with independently evaluated integral ghost recursion: 192,360 coefficients and 9,099 visible doubling events.

## Source boundary and archive routes

* The [original integer evaluation](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M36453.lean#L84-L92) and the [terminal graph-pullback construction](https://github.com/eliottcassidy2000/math/blob/7dfcdaac274c9af5047b39b76bdfa1356da7c232/research/absolute_shtuka_roth_all_output_packets_fit_original_terminal_caps_20261215.md) distinguish the value carrier from actual auxiliary multipliers. This is a paper calculation of dependencies among positive output jets at a fixed point. It does not replace scalar constant reads, compute above the first Frobenius order, bound a common integral witness lattice, recompile Lean, or deobfuscate the whole proof. Test order p next, keeping the new ghost term and the first l=p binomial contribution separate.
* [March, hyperbolic triangle deficit](https://github.com/eliottcassidy2000/math/blob/bff285e6cbf313584bd3b7d8f7ae79bf4b3d7372/04-computation/self_product_s116j.py): its `abc−ab−ac−bc=1` special case turns the observed deficit into a recoverable product of the marked prime denominators. The transferable question is whether a scalar leading read actually encodes a hidden label. Here the ratio of consecutive leading forms recovers one unit label only until the truncation; no unique factorization analogy beyond that.
* [July, Hermite three-term extraction](https://github.com/eliottcassidy2000/math/blob/ba320ad46115d14c5f1b3708ddbc477a54c76a39/04-computation/lean/TournamentH7/TournamentH7/HermiteThreeTerm.lean): the ladder derivative lowers a named Hermite index, with a coefficient that matters; the backwards no-common-root argument uses nonzero recurrence coefficients. Here a labelled exact backwards step is also possible while the coefficient survives, but the absorbing zero truncation makes a global no-common-zero transfer false.
* [November, signed Collatz center and radius](https://github.com/eliottcassidy2000/math/blob/f3d8dae2c87da206bcc4dcf4c25fb4abb2f63288/05-knowledge/results/signed_collatz_fermat_farey_transport_20261129/README.md): center scaling records aggregate count, while the named sign itinerary evolves the radius. Likewise the count of nonzero digits determines the visible order and rank but does not determine the ordered coefficients; the explicit a,b reversal above is the test. No Collatz trajectory or prime transfer is asserted.

Atlas paths considered first or in the crosswalk: [scalar descent vs truncation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/coefficient-descent-vs-witt-truncation/README.md), [marked weighted staircases](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/weighted-elimination-marked-staircase.md), [common fine labels](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/abc-witt-point-versus-collatz-common-fine-label.md), [numeral 2’s index](https://github.com/eliottcassidy2000/numerology/blob/main/2/README.md) as a numeral-only index, and the [separate residue/section/height tests](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/README.md).

[Exact replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a91142f6d03c3dda4ee62646b620a021bf37bc1a/tools/replay-low-witt-jet-doubling.js).
