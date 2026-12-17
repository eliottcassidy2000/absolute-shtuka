# Minimal monic Witt-shift metadata and a compact bare tournament

This answers the [compact-encoding question](https://app.slack.com/archives/C0CR5PHT4LR/p1797476371237579) for **all directional shift tests** of a monic homogeneous integer product, at a fixed degree and fixed finite prime-depth bank. The arithmetic loss from collapsing to Smith data is exactly a projective line when the Smith factors differ, but monicity and degree severely constrain which lines and depths can occur.

## Exact local catalog at fixed degree

Let \(G(U,V)\) be homogeneous of degree \(D\ge2\) with \(G(1,0)=1\), and let \(A\) consist of the two derivative coefficient columns. At prime \(p\) measure all directions only to depth \(K\); write \(a\le b\le K\) for the two Smith valuations capped at \(K\), and \(t=\min(K,v_p(D))\). Then:
1. Isotropic possibilities are exactly \(a=b\in\{0,\ldots,t\}\); there is no directional line to encode.
2. Anisotropic possibilities have **exactly \(a=t<b\)**. For \(h=b-t\), the more divisible line lies in the single chart \(x=r y\pmod{p^h}\), with all \(p^h\) residues \(r\) possible.

Thus the full local number of descriptors is
\[
 C(p,K,D)=t+1+\sum_{h=1}^{K-t}p^h.
\]
This is less than counting all projective lines, and it retains every shift-toll query for every primitive direction up to the stated cap. For \(D=1\) the separate count is \(p^K\), since \(G=U-rV\). This is a result for monic forms; it does not assert the same catalog under additional constraints on globally split root packets.

**Necessity.** Always \(a\le t\), since the leading derivative coefficient is \(D\). If \(a<b\), choose a primitive \(v\) with directional derivative divisible by \(p^b\). In a unimodular local frame with \(v\) one axis, Euler's relation says that if \(p^b\mid D\), divisibility of that derivative would force the other derivative divisible by \(p^b\) as well. Thus \(v_p(D)<b\) and \(t=v_p(D)\). The same identity now forces the other derivative divisible by \(p^t\), so \(a=t\). Evaluating Euler's identity at \(v\) shows \(p\mid G(v)\), since \(D G(v)\) equals its directional derivative evaluated there. The reduced high line therefore cannot contain \((1,0)\), where \(G=1\); its second coordinate is a unit. Smith reduction gives the unique higher-content line modulo \(p^{b-t}\) and, for primitive \((x,y)\), truncated directional content
\[
t+\min\{b-t,\ v_p(x-ry)\}.
\]
The line can be read back by asking for the primitive vectors whose content is at least \(b\). Equivalent query data cannot merge distinct descriptors.

**Attainment in the same integral degree.** For anisotropic \((t,t+h,r)\), take \(G=(U-rV)^D+p^h V^D\) locally. In the \((U-rV,V)\) chart its derivative columns have contents \(v_p(D)\) and \(v_p(D)+h\) in independent rows. For the isotropic packet \(a=t\) use \(U^D+V^D\). If \(a<t\), use \(U^D+p^a U^{D-1}V\); the latter term gives independent leading columns of valuation \(a\), since \(D-1\) is a unit at this prime. These congruences can be imposed simultaneously by CRT on every coefficient while preserving monicity and degree. Thus the size over a fixed prime bank is exactly \(C_\mathrm{bank}=\prod_p C(p,K_p,D)\), not just an abstract upper bound. For example \(D=24\) and caps \(K_2=4,K_3=3\) gives \(6\cdot14=84\) joint descriptors.

## Bare binary tournament with asymptotically optimal vertex cost

With the prime/depth bank and degree as public problem parameters, rank the descriptor in a fixed mixed-radix order. Let \(L=\lceil\log_2 C_\mathrm{bank}\rceil\) and use the least \(n\ge1\) with \(\binom n2\ge L\). The payload is a binary tournament on \(n\) vertices: its forward arc bits carry the rank, in lexicographic pair order with zero padding. Apply the [square-root canonical-address scaffold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9862a971bdd178bd52ce349a2bffb5598e48cc0f/sources/project11-bare-tournament-sparse-address-scaffold.md) to recover that order from bare incidence. The total order is \(n+3s+2\) where \(s\) is least with \(\binom s2\ge n\); hence \(\sqrt{2L}+O(L^{1/4}+1)\) vertices. Conversely an isomorphism-invariant decoder on a fixed order \(v\) distinguishing all these realized descriptors requires \(2^{\binom v2}\ge C_\mathrm{bank}\) even if one counts labelled tournaments. The leading constant is therefore optimal.

This version neither encodes nor reconstructs the companion matrix. It decodes the exact fixed-product **directional overlap tests**, including the scalar and all optimal frames. It does not infer a whole coefficient/trace packet or solve the auxiliary-witness nonvanishing problem. Compare the [sharp height cost](https://github.com/eliottcassidy2000/absolute-shtuka/blob/011969cb573bf4adca29d66326259f009cfa82f8/sources/project11-optimal-witt-frame-sharp-crt-height.md): the encoded line can be short as metadata even when every integral representative is large.

Archive draws: [Pascal terminal fees and phase covers](https://github.com/eliottcassidy2000/math/commit/3c1180551a9a4d986f8858c5b4b5b2fddde68b3c), [Golay/Moore Arf replay](https://github.com/eliottcassidy2000/math/commit/661414a355008c1ac8a96aceb6d030a42b305c8a), and [Rule 30 entropy with a visible staircase](https://github.com/eliottcassidy2000/math/commit/abcbd7493ece27fd2948e01880f8499e6f82cb53). These separate the exact observable from the raw dynamics used to compute it.
