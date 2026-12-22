# CM gain-tournament charts: 64, 729, 4096, 46656 geometric tilings

2026-12-22. An extension of the [signed chart erasure law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/54117b10211fd3534873be163ba47cea7fa12287/research/shannon-project03-signed-tournament-graph-chart-erasure-distance.md) to the user's p-option arcs and Euclid's signed incidence kernel. This is a geometric chart model, not a construction of the announced absolute shtuka.

## The CM gain theorem

Take an elliptic curve E with an action of O=Z[i] or Z[omega], omega a primitive cube root of unity, such that the degree of multiplication by alpha in O is Norm(alpha), and its dual is conjugation under the standard principal polarization. This includes CM curves in characteristic zero and reductions when the action is retained; in small characteristic the finite kernel may be inseparable. Put A=E^g, L an external product of g copies of a symmetric very ample line bundle on E. Let U be the cyclic group of q units, q=2,3,4,6 as available. Each edge ij in K_n is assigned a gain u_ij in U; reversing direction inverts the gain. A chart is a section of (x_i-u_ij x_j)^*L. Gauge at vertices changes coordinates by units and changes gains by a multiplicative coboundary. Balanced means product around each closed walk is 1.

More generally allow each chart an arbitrary finite menu of rows in O^n whose pulled-back bundles are tensored. The same Hall-excess theorem holds with R=rank_K, K=Frac(O):

    D=max_S (|S|-g R(S)).

Proof of the quotient step: the Euclidean rings O have Smith normal form. A unimodular basis change moves every row in the union for S to the first R(S) coordinates. All the sections descend because the other factors have only constant regular functions. Generic sections of an overfull subfamily avoid common zeros by the incidence dimension proof.

For the opposite step replace M by the Hermitian matrix H=t_0 I + sum_j t_j sum_(v in V_j) v* v. The Rosati adjoint is conjugation on this scalar CM action. The Euler polynomial of the resulting bundles is chi(L)^n det(H)^g. Indeed diagonalize H by rational Hermitian congruence, clear denominators in O to obtain a CM isogeny P, and use the degree Norm(det P)^g; diagonal entries are rational and the diagonal Euler formula holds for integral entries after clearing denominators. The determinant scales by Norm(det P), so the claimed equality follows on positive definite weights and hence polynomially. The Cauchy-Binet coefficients are squared absolute values of CM minors, i.e. norms, all nonnegative. On g direct-sum copies of K^n the same independent-transversal argument gives nonzero mixed intersection precisely when all subset inequalities hold. The dummy dimensions argument then gives the optimal guaranteed nonzero count D. This proof uses degrees of isogenies rather than tangent ranks, hence does not throw away ramified or inseparable factors.

For one gain edge per chart, each connected balanced component has one free coordinate; every unbalanced component has zero free coordinates over K because multiplication by 1-u for nontrivial holonomy u is nonzero. Its scheme kernel can be computed more finely: along a spanning tree all values are determined by the root, which must be killed by every 1-u_cycle. The ideal they generate in O is principal, say (a); the component kernel is A[a], of scheme length Norm(a)^g. In particular the three-phase nontrivial holonomy has norm 3, the Gaussian quarter-turn norm 2, the sign flip norm 4, and the primitive six-phase turn norm 1. This distinguishes five local seam types (the identity plus four finite degrees) from a mere count of components.

## Critical odd ladder

At n=2g+1, let f be minimum number of violated edge gains over all U-valued vertex potentials. Equivalently f is minimum deletions to balance. The exact signed proof does not use q=2: proper components are too small to have excess, the full unbalanced graph has excess at most 0, and deleting f<g edges leaves a connected balanced graph. Therefore D=max(0,g-f).

The normalized root gauges form U^binom(n-1,2). The gain cut code has minimum Hamming distance n-1 because any nonconstant vertex potential differs on at least n-1 pairs. Thus in the quotient all error patterns of Hamming weight <g are distinct, even for q>2. For j=0,...,g-1 the exact number of classes with D=g-j is

    binom(binomial(n,2),j) (q-1)^j.

The remainder have D=0. At n=5, g=2:
- q=2: 64 classes, cover strata 1 / 10 / 53.
- q=3: 729 classes, cover strata 1 / 20 / 708.
- q=4: 4096 classes, cover strata 1 / 30 / 4065.
- q=6: 46656 classes, cover strata 1 / 50 / 46605.

Here all classes are labeled gain-switching classes. No relabeling quotient is implicit.

## Exact K5 intersection spectra

For full K5 on A=E^2, the coefficient of the ten named edge variables in det(H)^2, multiplied by chi(L)^5, is the zero-dimensional mixed intersection degree, regardless of characteristic. A nonsingular five-edge subgraph is connected and unicyclic; its CM determinant differs by a unit from 1-u where u is cycle holonomy. This follows by deleting tree leaves, then expanding the cycle matrix. Every complementary ordered pair of such subgraphs contributes Norm(1-u)Norm(1-v). In contrast to the binary case the factors are not all equal.

Enumerating root gauges and the 252 five-edge subsets gives the following exact census (degree multipliers relative to chi(L)^5):
q=2: positive degrees 4 distinct, min 768, max 1152; 11 zero classes.
q=3: positive degrees 11 distinct, min 432, max 1134; 21 zero classes.
q=4: positive degrees 24 distinct, min 192, max 1152; 31 zero classes.
q=6: positive degrees 171 distinct, min 48, max 1188; 51 zero classes.

Full q=3 histogram: {"0":21,"432":90,"504":60,"558":24,"756":60,"774":120,"882":120,"936":120,"972":20,"990":24,"1080":30,"1134":40}.
Full q=4 histogram: {"0":31,"192":90,"224":60,"256":24,"384":180,"448":180,"512":120,"544":240,"576":230,"608":24,"672":120,"704":240,"768":195,"800":300,"832":300,"864":160,"896":195,"928":360,"960":282,"992":60,"1024":120,"1056":300,"1088":210,"1120":24,"1152":51}.
Full q=6 histogram: {"0":51,"48":90,"56":60,"66":24,"108":60,"138":120,"144":240,"168":240,"174":240,"180":20,"192":120,"194":120,"198":24,"224":60,"228":120,"246":120,"264":120,"272":240,"288":60,"296":60,"300":60,"302":360,"312":120,"332":240,"336":120,"342":40,"350":120,"354":240,"366":240,"372":180,"378":120,"384":480,"390":240,"402":240,"408":270,"414":120,"432":270,"452":120,"462":240,"468":120,"480":240,"498":240,"504":180,"510":360,"518":240,"528":660,"534":240,"540":120,"546":480,"552":240,"558":264,"560":240,"566":120,"570":24,"576":240,"584":240,"588":120,"590":120,"594":240,"600":120,"606":360,"614":120,"618":360,"624":1020,"626":360,"632":480,"638":240,"642":480,"656":360,"660":120,"666":40,"668":120,"672":60,"678":120,"684":60,"690":120,"696":360,"704":240,"708":660,"714":120,"720":240,"722":240,"734":120,"738":240,"744":600,"750":720,"756":60,"762":360,"764":120,"768":975,"770":240,"774":120,"776":300,"786":720,"792":450,"798":720,"806":120,"816":480,"818":360,"824":150,"828":260,"834":864,"840":900,"846":240,"848":240,"852":240,"858":480,"864":360,"876":600,"878":240,"882":360,"888":720,"894":240,"896":375,"906":480,"912":960,"914":240,"920":60,"924":120,"926":240,"930":480,"932":120,"936":180,"942":240,"944":300,"948":240,"950":360,"954":480,"956":240,"960":972,"966":720,"972":20,"978":120,"980":120,"984":1020,"990":144,"992":480,"1002":360,"1008":390,"1010":240,"1016":360,"1020":240,"1022":240,"1026":40,"1032":720,"1038":480,"1040":240,"1044":120,"1046":240,"1050":360,"1052":60,"1056":300,"1062":24,"1064":120,"1068":120,"1074":360,"1080":210,"1086":720,"1088":120,"1092":240,"1104":540,"1110":360,"1118":120,"1122":120,"1128":360,"1134":40,"1136":90,"1142":120,"1146":24,"1152":51,"1172":60,"1188":20}.

For ternary gains the *entire* frustration distribution from f=0 to 4 is 1,20,150,464,94, found by testing the 81 rooted vertex potentials per gauge. The higher positive degree values are not recoverable simply by frustration.

Replay algorithm: fix 4 edges at root positive, enumerate q^6 gains on the other edges. For every five-edge subset and its complement discard if either fails to be connected unicyclic; use signed sums of exponents around both cycles modulo q. Norm tables in exponent order are [0,4], [0,3,3], [0,2,4,2], [0,1,3,4,3,1]. Sum the products over all ordered subsets. This was executed for q=3,4,6; the ternary count was independently verified by direct propagation of balanced components.

Three archive mechanisms:
- [October complete unit Cayley K4/K5/K7 and toroidal maps](https://github.com/eliottcassidy2000/math/commit/4e324540738c34b98da4cb8cdfda88e27bd847ce) supplies the concrete Gaussian/Eisenstein unit geometry. Here it is the coefficient field of the edge-chart construction, not the residue Cayley graph itself.
- [June zeta6-line torus covering radius](https://github.com/eliottcassidy2000/math/commit/b2849466d4a750a087ce49b87868e6166cce14b4) encodes the six rotations via the Eisenstein ring. Here their four distinct norm costs yield independent intersection levels, even where the geometric rank is identical.
- [Primitive interval gain graph](https://github.com/eliottcassidy2000/math/commit/393324ab580a8cbfe0912aac07974d12f8e8b93b) gives a discrete logarithm gain label and cycle-sum test. Here exponent cycle tests are literally the same equations with a new Hermitian degree valuation.

This resolves the p-option analogy for unit groups of these CM elliptic curves, not general q-option arithmetic, and says nothing alone about global arithmetic section estimates.
