# The quadratic-only interval at 23 tightens to 32–45 roots

Extends [Shannon's degree bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5dd19e301ce89c38e4f89e0bc4d224a1e7ed4356/sources/project11-quadratic-unramified-root-excess-degree-bound.md) and [Hadamard's 31–45 bracket](https://github.com/eliottcassidy2000/absolute-shtuka/blob/18272cb7b5790a95d3f4051e29fac03a5a319238/sources/project11-wild-quadratic-p23-exclude-thirty.md). In parallel, [Euclid's pair-overlap census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2f998a02e83cb16c5765acd3e51f475467bb3e8b/sources/project11-wild-quadratic-p23-exclude-thirty-one-three-bin-census.md) proves the same lower bound independently. The triple-CRT certificate here excludes **31 geometric nonzero roots** at every cluster depth. The upper bound 45 is [Euler's construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/79bf2ea5c9c13e4c329ce0cab8e7c39aa80882bf/sources/project11-wild-quadratic-p23-interval-30-to-45.md). This is quadratic splitting, not a bound on detector degree, and not terminal arithmetic.

Normalize to A=1; the nonzero-residue polynomial has form
```
f(x)=x^d (x^23+1)+R(x),  R(0)≠0, deg R<d.
```
For 31 geometric roots, d≤8 even allowing normalized-zero roots; d≤4 is impossible by the return-degree argument or the single-cluster moment obstruction. The combination x f′−d f=xR′−dR has degree at most d−1 so there must be at least 24 distinct nonzero sites. At most d+1 are rational (replace x^23 by x), so at d=8 **at least eight quadratic pairs** must be factors. The same requirement holds at d=7, and d=6 needs at least nine.

## Cover certificates instead of all coefficient tuples

For d=5 a second-iterate rational map of degree 25 permits at most 26 distinct fixed sites. The degree-28 polynomial must therefore have multiplicity excess at least two. It then contains one of (x−a)^3, ((x−a)(x−b))², or q(x)^2 for irreducible quadratic q over F_23. Each gate prescribes the residue R mod that factor, so leaves only one or two free coefficients, and there are exactly 21,209 distinct eligible candidates to test. For every candidate strip repeats using the derivative gcd and test the squarefree part against x^529−x; none divides.

For d=6, partition the 253 quadratic pairs into four arbitrary nearly equal classes. Among nine pairs some three belong to one class. Their three irreducibles determine R uniquely by CRT modulo their degree-six product J. For d=7 or 8 use three classes (eight pairs force a triple). Now the triple gives R=R_0+J S, deg S≤d−7. A fourth named quadratic q determines
```
S mod q = (−x^d(x^23+1)−R_0) / J mod q.
```
At d=7 accept this read only if it is scalar; at d=8 it always names exactly one linear S. Tally votes per S. A candidate with eight pairs has at least five votes beyond the base triple. Check its rational roots directly. There is no need to enumerate all 23^8 coefficient vectors. Every polynomial that could have 24 sites is covered by a same-class triple and tallies in its correct S bucket.

The [exact replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d90117b46c000b4adabac61c974a6432df0220ae/research/project11-quadratic-p23-bucket-CRT-certificate.js) gives these figures:
```
d   covered cases / result
5   21,209 squarefree tests; none quadratic
6   160,797 triples, 141,014 distinct nonzero-constant candidates; max sites among eligible pair counts 18
7   289,338 triples; max nine quadratic pairs; max eligible distinct sites 21
8   289,338 triples; max eleven quadratic pairs; max eligible distinct sites 23
```
Rows 7 and 8 take their site maxima among candidates meeting the necessary pair threshold and with nonzero constant. The maximum 23 is one site short of the requisite 24. The proof is entirely residue level and does not depend on how repeated occurrences are lifted.

## Three archive transfers

[Golay centroid charts](https://github.com/eliottcassidy2000/math/commit/518af4cbf29eaf2064a507aab1476e2b3bfbb07a) have a literal counterpart here: after choosing a nonsquare δ, the unordered pair {a−b,a+b} of rational sites corresponds to the conjugate pair a±b√δ, equivariantly under all affine F_p changes and preserving the centroid. At p=23 both banks have 253 slots, eleven at each centroid. The bijection does not carry a Golay code into the root equations. [Gaussian CRT wheel factoring](https://github.com/eliottcassidy2000/math/commit/9fe674c0dd4dad5ffcae18ca43498774b1605c17) is the separate lesson that a named irreducible fiber supplies a joint two-coordinate condition. [Window-factor pigeonholing](https://github.com/eliottcassidy2000/math/commit/1da91024cdeeb29d3f9a7e9ef0a88a713b085bc9) supplies the proof move from many factors to one small recoverable subconfiguration. The new step is applying that move before solving the full coefficient system.
