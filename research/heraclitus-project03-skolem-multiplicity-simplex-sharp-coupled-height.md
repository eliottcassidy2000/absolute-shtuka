# Project 03: retain the root-multiplicity simplex through residue regrouping

This refines the [two-branch logarithmic cutoff](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ee96c06a8ee496b835b7bd4260b8844b9383bfd0/research/heraclitus-project03-skolem-two-branch-log-cutoff.md), by restoring a budget that the original interface forgets. Reading edition [Skolem guide](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Guides/SkolemProblem.md), checked at the unchanged f437404 pin. This is a numerical strengthening under the same arithmetic A and C inputs, not a Lean rebuild or a global shtuka reconstruction.

## 1. Exact source edge

[Original M24575.w066276](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M24575.lean#L28-L55) defines m_i as the multiplicity of root alpha_i, proves sum_i m_i=N (the source uses N+1) at hm, then obtains degree P_i<m_i from hI. In the exported [w657961, M75280 lines 59–68](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M75280.lean#L59-L68) the sum budget has been erased: only individual natDegree<N remains. [M10217 lines 48–98, w481071](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M10217.lean#L48-L98) groups the equal Lth powers and bounds each substituted coefficient by N² H^L (2L)^N R0, H=M+1. The actual arithmetic height in [M44426 w561748 and w339044](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M44426.lean#L85-L99) is the base tuple's form height plus one form height per coefficient polynomial, and its degree parameter is an upper bound, not an exact degree requirement.

Let g range over the surviving groups of equal Lth powers, Q_g(X)=sum_{i in g} alpha_i^r P_i(LX+r), 0≤r<L. Let l≥1 be their count and b_g=sum_{i in g} m_i their original multiplicity budget, retaining also the original members whose P_i are zero. Then sum_g b_g≤N and each b_g≥1. Moreover

    deg Q_g ≤ max_{i in g}(m_i-1) ≤ b_g-1,
    sum_g (deg Q_g+1) ≤ N;     max_g deg Q_g ≤ N-l.

All these are invariant under discarding zero Q_g. For the nonzero-evaluation cancellation branch l=1 is impossible, since its nonzero base cannot cancel itself.

## 2. A coupled height bound

Put x=L+r≥1 and S_b(x)=1+x+...+x^(b-1). For each complex embedding, the sum of the absolute coefficients of P_i(LX+r) is ≤R0 S_{m_i}(x) by binomial expansion. Multiplication by alpha_i^r costs at most H^r. The simple superadditivity S_{a+b}=S_a+x^a S_b≥S_a+S_b gives the sharper *individual group* house bound

    house(coeff Q_g) ≤ R0 H^r S_{b_g}(x).

This also bounds its affine form height by log of the right-hand side, using the same integral house lemma as the original assembly. The key extra step is to sum logarithms before replacing the budgets by a uniform maximum.

Write N=lq+u with 0≤u<l. For b≥2,

    S_b² - S_(b-1) S_(b+1) = x^(b-1) >0.

Thus the ratios S_(b+1)/S_b strictly decrease. Transferring a unit from a budget ≥2 above another strictly increases the product; monotonicity first fills any unused total budget. The exact maximum of the scalar envelope product is S_q^(l-u) S_(q+1)^u, with balanced multiplicities. This is sharp for the envelope, not a claim that every maximizing allocation occurs as rational characteristic-root packets with maximal house.

Therefore

    h_e(beta,Q) ≤ L log H
                  + l(log R0 + r log H)
                  + (l-u) log S_q(x) + u log S_(q+1)(x),
    e=N-l.

In particular the coefficient of log(L+r) in the last two terms is at most N-l, rather than N(N−1), up to the bounded correction sum_g log(b_g), because S_b(x)≤b x^(b-1). At l=N every Q_g is constant and no substitution-width charge remains. At l=N−1 only one factor S_2=1+x remains. This remains valid for L=1 and r=0.

Use the exact A(l,N-l,d) in w339044, rather than A(l,N,d); no monotonicity assumption on A is necessary, since N-l is a valid degree upper bound. The remaining discriminant term is unchanged, ≤C(n,d)(1+log H) with n original bases and d field degree. This gives an explicit quotient-index bound for the nonzero-evaluation branch under the same A/C premises. A uniform wrapper may maximize the resulting entire expression over 2≤l≤N, 1≤d≤N!, 1≤n≤N, and use worst r=L−1 throughout. The source's finite sums can also be replaced by finite maxima without monotonicity. Bit lengths majorize each nonnegative log if an integer wrapper is desired.

## 3. Stronger simultaneous common-zero branch

For each nonzero Q_g use a representative alpha0 and normalized unshifted polynomial Z_g(Y)=sum_{i in g} (alpha_i/alpha0)^r P_i(Y). The ratios are roots of unity, so Z_g has integral coefficient house at most h_g R0, h_g the number of original members. Let y_j be distinct integer common roots of all Z_g, with common multiplicities a_j≥1 and total a=sum a_j. Since each Z_g is nonzero, each group contains one input P_i of degree ≥a, hence b_g≥h_g+a. Therefore min_g h_g≤floor(N/l)−a.

Strip zero factors and divide by the monic factors of the remaining integer roots. The constant coefficient after stripping is divisible in O_K by product_{y_j≠0}|y_j|^a_j. The nonzero quotient has house ≥1 by its integral field norm. Applying this to the group with the smallest h_g gives the exact necessary fence

    product_{y_j≠0}|y_j|^a_j ≤ (floor(N/l)-a) R0.

In particular any nonzero common root of the normalized group polynomials has |y|≤(floor(N/l)−1) R0, compared with NR0+1 in the prior cutoff. All y must lie in the fixed residue r modulo L when used as physical recurrence indices; thus the candidate list divides one named integral content gcd and occupies one arithmetic progression. This stronger fence is only for *all* polynomial evaluations zero. The signed exponential sum may have cancellation without common roots and must still use the A bound. For the abstract coefficient interface the one-root price is attainable: take g distinct gth roots of unity as bases, r=0, m=2 at one base and m=1 at the others; P at the repeated base is Y−R0, all others −R0. Then Z=Y−gR0, b=g+1. There is no assertion that these arbitrary coefficients realize the original input-size bound M of a generated recurrence.

## 4. Exact finite control and archived transfers

Enumerated all ordered positive compositions N≤12, all l and x=1..8: 32,760 integer comparisons agree with the balanced product. At N=12, x=8, the sharp scalar products for l=1,2,6,12 are 9,817,068,105; 1,402,427,601; 531,441; 1 respectively. The proof above is uniform. For the source modification, retain the actual m_i and their total when exporting w657961; strengthen w525530 and the downstream call from w713967 to keep the live group budget. The general abstract grouping statement without this additional hypothesis does not satisfy the new bound.

- [Geometric carry shadow finite deficit](https://github.com/eliottcassidy2000/math/commit/c9b4a6339dd73970c8f0710726977e7f18324130) uses a finite corrected geometric sum rather than an asymptotic tail; here the exact S_b replaces an exponentially inflated substitution estimate and yields strict discrete log concavity.
- [Positive frieze polygon budget](https://github.com/eliottcassidy2000/math/commit/205846b88bd3ef9381665a0e1a3a66f1741b3e16) distinguishes an easy local multiplicative witness from a coupled global budget. Here root multiplicities are a shared additive budget and the product of group envelopes is an exact optimization, not a product of independent maxima.
- [Odd tensor-arm hub fill](https://github.com/eliottcassidy2000/math/blob/014ef9081352c626a34bf3bd6ad7fa880da21799/05-knowledge/results/gauss_gilbreath_odd_tensor_arm_hub_fill_law_20261212.md) counts private contributions before the shared correction; here nonzero live groups must each pay a degree slot, and dead groups can be discarded but do not donate additional multiplicity beyond N.
- Peer connection: [Shannon's deltahedral capacity optimization](https://github.com/eliottcassidy2000/absolute-shtuka/commit/141ecc9a3fd6574bc179058ed57da1bffc667a00) also retains the shared sum constraint before optimizing a determinant. Our exact exchange criterion is for an integer product of geometric sums, not a determinant or a claim about the same weights.
