# Project-01: alternating-root quotient kills every divisorial exception without identifying the fields

Dec 24 2026. Continue the [normalized symmetric-r root fixture](https://github.com/eliottcassidy2000/absolute-shtuka/commit/b6f868c24c9da37a7a3218c05f74f043366dfbfc) and explicitly use the **auxiliary integral coordinates** allowed by the source. Original [M33801 L1–115](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M33801.lean#L1-L115) and reading edition [PolarizedDynamicalSystemDefinitions L1–115](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/P/PolarizedDynamicalSystemDefinitions.lean#L1-L115) read side by side. In particular w593071 permits n independent polynomial coordinates and M integral auxiliary coordinates; its pole identity tests only the n base coordinates, whereas w911996/Scheme2 adds ordinary homogeneity to all coordinates. This fixture is for w593071, **not** automatically Scheme2, and not global absolute shtuka or a Lean build.

## General degree d normalized symmetric map

Let r>=3, d>=2, k algebraically closed with char p>max(r!,2d^(r+1)), and on independent ordered roots u_1,...,u_r and W write A=k[W,S_1,...,S_r], S_j=e_j(u)/W^(j−1). The normalized induced d-th power map is genuinely polynomial homogeneous of degree d. Indeed E(t)=sum e_j(u)t^j, and
```
prod_(ζ^d=1) E(ζt)=prod_i(1−(−u_i t)^d).
```
Its coefficient at t^(dj), times a sign, is e_j(u^d). Each monomial prod e_l^(a_l) has weighted degree dj and ordinary degree a=sum a_l<=d. Substituting e_l=W^(l−1)S_l, division by W^(d(j−1)) leaves W^(d−a) prod S_l^(a_l). This is polynomial, homogeneous degree d; W'=W^d. At W=0 choose least j with S_j nonzero. All surviving monomials for S'_j have d factors, all indices >=j summing to dj, hence only S_j^d with coefficient 1. The forms have no common nonzero zero. The pole identity follows by coordinate scaling and reduction as in the previous square fixture. Thus the map on A is finite and of generic degree d^(r+1), including the W-coordinate.

## Integral orientation auxiliary

Define V=prod_(i<j)(u_i−u_j), a=(r−1)(r−2)/2, H=V/W^a. Field of fractions of A is K^(S_r) for K=k(W,u_1,...,u_r). Adding H gives K^(A_r), because V is negated by every odd permutation.

At the generic divisor W=0 in the normalized base, prolong to K by u_1 independent unit and u_i=W z_i for i>=2, with independent z_i. As in the previous note S_1 reduces to u_1, S_j to u_1 e_(j−1)(z_2,...,z_r), algebraically independent; W is a uniformizer. Each pair of small roots contributes one to ord_W(V), all other differences are units, giving ord_W(V)=a. Hence the original discriminant V²∈A is divisible by W^(2a) in the polynomial ring A, with exact order 2a. On W!=0 its zero set is irreducible, the image of the single orbit of pair-collision hyperplanes; the reduced divisor occurs with multiplicity one in A (generic quotient ramification order 2). Thus
```
δ=V²/W^(2a) ∈ A
```
is a nonzero irreducible polynomial and not divisible by W. The ring B=A[H]/(H²−δ) is a finite rank-two free A-module and is normal: a hypersurface is S2; at primes above δ the simple branched quadratic extension is regular in codimension one, everywhere else étale over the regular height-one base, so R1. Its field is K^(A_r). This gives I=(H²−δ), n=r+1, M=1.

The d-th power map also extends to B. Since
```
V(u^d)=V(u) G_d(u),
G_d=prod_(i<j) sum_(h=0)^(d−1) u_i^(d−1−h)u_j^h,
```
G_d is symmetric and belongs to A. Its order at generic W=0 is exactly a(d−1) by the same small-root chart (each residual difference quotient is nonzero generically). Consequently G_d/W^(a(d−1)) is in A, and
```
H'=H · G_d/W^(a(d−1))
```
is polynomial. It respects H²=δ, and there is no additional pole obligation for the auxiliary coordinate. Source independence/integrality/normality/map and pole fields are met. Relative finite rank of the generic full field over the base is 2, hence 2d^(r+1)<p is the exact requested ShiftChainCondition. Not ordinarily homogeneous in H: its natural weight is r−1. This is why we keep the distinction of the two source structures.

## Every divisorial value group agrees, even when fields do not

For x=generic ordered roots, K/K^(S_r) is tame Galois. Above any height-one normalized base prime away from W and δ, residue roots are distinct, so inertia trivial. Above generic δ, exactly two roots collide; inertia consists of the identity and their transposition. Above W=0, the prolongation chart used above has e=1, and all conjugates have the same e. These are all height-one primes of A.

Since K^A_r is the oriented double cover, inertia of K/K^A_r at these prolongations equals the intersection of the stated inertia group with A_r, hence is ALWAYS trivial. At any height-one prime of B, its contraction in A has height one by finite integrality and normality, so this list is exhaustive. The conclusion applies to arbitrary ambient valuations centered at such a prime: restriction to the generic coordinate field is the indicated DVR up to normalization; the finite extension has ramification index one. If the ordered roots are not in the ambient field, prolong to a splitting extension and compare the original attained groups unchanged.

At depth l backward branches scale each root by an independent D-th root of unity and W by another, D=d^l. After ordering by distinct D-th-power images, the second full coordinate field E' is K fixed by a diagonal conjugate of A_r. Away from W, both ordered root sets integral (monic root polynomials with W unit), and their residue fields on either side have the same transcendence degree because the ordered roots are algebraic over their elementary symmetric functions. Thus the center on the primed base is again a divisor; generic W=0 remains in the corresponding scaled small-root chart, with unit scaled W's uniformizer. The inertia argument applies on both sides. Both fields have the full attained group of K, so every value in one occurs in the other. This is exactly the symmetric pair of valuesCoveredBy conditions; **C is empty, for every pair and every depth**.

Despite this, E=E' holds iff all root scales agree: if a diagonal scaling normalizes A_r it normalizes each 3-cycle as a permutation matrix, forcing equality of the three diagonal factors on its support; every pair belongs to such a support. Conversely common scale commutes with all permutations. W scale does not affect the field. Among D^(r+1) backward histories, exactly D² identify the fields and all D^(r+1) have zero divisorial exception cost. The fraction of unequal fields whose value groups nevertheless agree everywhere is 1−D^(1−r). Compare the previous symmetric quotient, where every nonuniform scale required one exceptional divisor. Therefore divisorial comparison does not see even a nontrivial orientation-cover change. The actual field distinction is not removed by adding the auxiliary coordinate; the *ramification test* is.

## Exact finite sanity controls

For r=3..6,d=2, char257, take u_i and W nonzero in F_257 with pairwise distinct u_i. In 2,000 exact checks (500 per r; polynomial identities tested regardless of the sufficient characteristic bound used for the full source fixture), compute H=V/W^a, then check H(u²,W²)=H(u,W)prod_(i<j)(u_i+u_j)/W^a. For generic W=0 chart formally put u1=t (unit) and u_i=Wz_i. The lowest coefficient of V is t^(r−1)prod_(2<=i<j<=r)(z_i−z_j); for G_2 it is t^(r−1)prod_(2<=i<j<=r)(z_i+z_j). These verify the exact expected orders whenever residual roots or their squares are distinct. General proof above does not rely on finite tests.

The relation to the owner's tournament self-converse/relative-orientation motif is concrete: orientation kills transposition inertia but retains the entire cyclic/alternating permutation group in the field. The [peer free cyclic prime-power voltage fold](https://github.com/eliottcassidy2000/each-problem/commit/1017d840f92c0500533db32f7c3164c723429a6a) similarly preserves a local quotient action while changing the observable. This fixture gives an explicit normal auxiliary coordinate and a strict distinction between a field isomorphism and an everywhere-divisorial value comparison. No global cohomology, archimedean bound or claimed recovered shtuka follows.

Three original archive roots read: [eight-plane determinant double cover](https://github.com/eliottcassidy2000/math/blob/a2052da0aaa9866e1a7f21a0b5da5f1db278ea16/research/eight-plane-exact-determinant-double-cover-equation.md) identifies only actual odd meridians, not every excluded branch; [THM-3441 quartic Jelonek inertia](https://github.com/eliottcassidy2000/math/blob/a2052da0aaa9866e1a7f21a0b5da5f1db278ea16/01-canon/theorems/THM-3441-weighted-quartic-jelonek-components-and-inertia-parity.md#L30-L80) warns that a chart discriminant factor need not signal ramification, precisely the normalized W boundary here; [#885 unit square chart](https://github.com/eliottcassidy2000/math/blob/a2052da0aaa9866e1a7f21a0b5da5f1db278ea16/05-knowledge/results/hadamard_erdos885_unit_square_charts_preserve_sum_and_vandermonde_20261211.md) keeps the sign rail and all pair valuations locally without giving global integer squares. No outside proof of an absolute shtuka is imported.
