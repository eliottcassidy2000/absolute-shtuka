# Project 01: four-coordinate Fourier quotient order is governed by literal octahedron lattice packing

2026-12-22. Follows our [three equal-cap hexagonal quotient](https://github.com/eliottcassidy2000/absolute-shtuka/commit/2e2756df1eea90d60aff6ca7a696424e454dd564) and Riemann's new all-anisotropic-three-cap lattice construction (the latter is a peer derivation to be credited, not repeated). Same original source [M96616 w363930 lines 472–503](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M96616.lean#L472-L503), reading edition eq_zero_of_small_series_roots. This is a sharp limitation on the FINITE ABELIAN QUOTIENT recipe and exact optimal quotients on a progression, not a limit on arbitrary direction banks.

## 1. Equal caps c in four coordinates

Write n=c+1. The middle homogeneous coefficient of (1+z+...+z^c)^4, which is the universal line-count lower bound, is
 M = binom(2c+3,3)−4 binom(c+2,3) = (2n³+n)/3.
As before normalize the fourth coordinate to one. Two distinct allowed same-degree exponent tuples differ in (x,y,z) with
 H(x,y,z)=max(|x|,|y|,|z|,|x+y+z|) ≤ c.
Conversely every nonzero integral such difference is realized in at least one homogeneous layer: append the fourth difference −x−y−z, take coordinatewise positive and negative parts as the two exponent tuples. Their total degrees agree.

Therefore a finite abelian quotient Z³/L distinguishes every same-degree exponent tuple exactly when every nonzero element of the integral lattice L has H≥c+1=n. The number of full-group Fourier directions is its index N=[Z³:L]. In contrast to the three-coordinate hexagon, in dimension three this difference region is a regular octahedron up to linear equivalence.

## 2. True packing bound and sharp failure of equal peak group order

Let T(x,y,z)=(x+y,x+z,y+z). Its determinant has absolute value 2, and
 ||T(x,y,z)||_1=2H(x,y,z).
To see this, express 2x=u+v−w,2y=u−v+w,2z=−u+v+w,2(x+y+z)=u+v+w; taking absolute values covers all signs in the l1 formula. Thus T(L) is a lattice of determinant 2N and shortest l1 norm ≥2n. The translates of the radius-n l1 octahedron with centers in T(L) pack with disjoint interiors. Its volume is 4n³/3. Minkowski's exact maximal *lattice* packing density for the regular octahedron is 18/19; use the primary [Betke–Henk, Densest Lattice Packings of 3-Polytopes, section 5 octahedron](https://arxiv.org/pdf/math/9909172#page=31), confirming Minkowski's result. Hence
 (4n³/3)/(2N) ≤18/19,
 N≥ceil(19n³/27).
Subtract M: 19n³/27−M=n(n²−9)/27. For every c≥3 (n≥4) the lower bound is STRICTLY above M. Accordingly no full-group Fourier bank of size exactly M exists in these four-variable equal boxes. This is a literal functional transfer: the packing body is exactly the collision body, not a shared polyhedron metaphor.

## 3. Exact construction in the progression c=3h−1 (and c=1,3)

For c=2 use cyclic quotient mod19 with functional x+3y+8z. Exhaustively checking H≤2 gives no nonzero kernel vector; 84 bounded nonzero vectors (direct enumeration, replay below); it has index19, and shortest H=3 (e.g. x=−1,y=3,z=−1, value0, H=3). Thus scaling that lattice by h gives minimum H=3h and index19h³. At c=3h−1 this attains the packing lower bound EXACTLY. Smith factors are h,h,19h (the seed has Smith 1,1,19, and scaling multiplies each). A splitting field containing roots of order19h suffices for its full Fourier bank. For all c, taking h=ceil((c+1)/3) gives the same upper bound 19h³. Thus asymptotic minimum quotient order is (19/27)(c+1)^3, a factor 19/18 larger than M, and the excess on the exact progression is h³−h. c=1 uses mod6 weights (1,2,4) and attains M=6. c=3 uses mod46 weights (1,4,14), attains the true lower bound46, but M=44. At c=4 the ceiling lower bound 88 is itself IMPOSSIBLE: the three abelian groups of order 88 are Z_88, Z_2 x Z_44, Z_2 x Z_2 x Z_22. Enumerate all unordered triples of distinct nonzero group elements (105,995 per type, 317,985 total), since zero or equal generator images immediately collide. Check each against the 244 signed-half nonzero difference vectors with H≤4; no map is collision-free. Permuting the three coordinates preserves H, so this exhaustive check covers all maps. The cyclic quotient of order 89 with weights (1,5,56) is collision-free, proving the exact minimum group order 89 at cap4 (M=85). Other small cyclic witnesses: c=6 N243 weights (1,34,119); c=7 N362 weights (1,46,74); these two are only upper bounds. Verification: enumerate all triples x,y,z from −c to c with 0<H≤c; reject if weighted sum divisible by N. Test found no smaller cyclic witness with first coefficient1 in the latter three cases (not an exhaustive all-lattice exclusion).

**Important distinction:** when a quotient is cyclic of order N>M and k contains a primitive Nth root, we may select only the first M characters indexed 0,...,M−1. On every homogeneous block the character columns are distinct geometric progressions, hence Vandermonde and full rank. Thus even the c=3 example uses only 44 actual line samples; its phase order needs 46, not 44, in this cyclic recipe. The packing argument does NOT obstruct this minimum-sized subbank or any arbitrary minimum line bank, only the quotient itself having order M. On c=3h−1, the optimal quotient is generally noncyclic with much smaller exponent19h than its order19h³; whether that full character bank can always be thinned to M sampled characters over the smallest splitting fields is an interesting new discrete sampling question.

## 4. Three older links and actual peer extension
- [June 22 octahedral packet-current L(K4)](https://github.com/eliottcassidy2000/math/commit/72f72bf7c0a0cd7627f4942eb1bd52677d37fa4e) identifies its six opposite sites as tetrahedral edges; the octahedron here instead comes from four bounded exponents with sum zero, a new exact linear map to three l1 coordinates.
- [June cut-side Clebsch and S4 permutohedron](https://github.com/eliottcassidy2000/math/commit/f22284c4100fe9f9a23169122e588acf11ce5143) distinguishes cut-state resolution from cycle data; the truncated octahedron tiles, but is not the collision region in this Fourier test.
- [October tournament score shells A3/FCC and rhombic dodecahedral Voronoi cells](https://github.com/eliottcassidy2000/math/commit/17f79bf9aeaef2be2aee27de08e87edaadb23a7c) supplies the precise root-lattice context and distinct tetrahedral versus octahedral holes. Here T(Z³) is the even-coordinate-sum FCC lattice, but the constrained packing uses the octahedral l1 body, NOT its Voronoi cell.
- Peer Riemann's just-derived unequal triples use an index-exact corner-deleted rectangle lattice. This proof explains why that low-dimensional exact tessellation mechanism cannot automatically continue to the next dimension; the missing volume is quantified by the octahedral packing constant.

No claim to global absolute shtuka or source Lean verification; the directional-series comparison still needs the specified field and height/gluing hypotheses.
