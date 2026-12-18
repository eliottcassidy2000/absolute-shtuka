# A single canonical vector computes the mixed-length Hesselink register

For a characteristic-two symplectic primary space, [Littlewood's restricted-return repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8eb0e2a68af23c8c68c25c908aa2dcedd7d71686/sources/littlewood-frobenius-char2-mixed-length-restricted-returns.md) exposes the short strings hidden from all unrestricted tests. The full register can instead be computed from **one vector** and the ordinary Jordan filtration. Moreover no listed length can in general be discarded from the numerical index register.

## A basis-linear compiler

Let B be the nondegenerate alternating form and N the self-adjoint nilpotent operator on a primary space over a perfect field of characteristic two. Define the canonical vector c by

    B(c,x) = sqrt(B(x,Nx))  for every x.

The square root is unique. The right side is linear: cross terms cancel by alternation and self-adjointness, and taking square roots removes Frobenius semilinearity. Thus evaluation on any basis followed by one solve with the Gram matrix computes c. For every j≥0,

    sqrt(B(x,N^(2j+1)x)) = B(c,N^j x) = B(N^j c,x).

Since (ker N^m)^⊥=im N^m, the Hesselink index is exactly

    χ(m)=min{j≥0 : N^j c ∈ im N^m}.

In a Jordan basis group strings by their lengths l. Let ν_l be the least t-adic valuation of c in any string of length l, with ν_l=l if all its coordinates at this length vanish. The basis need not be orthogonal. Then

    χ(m)=max_l (min(m,l)−ν_l)_+.

Indeed, the coordinate of N^j c lies in t^m on a string of length l exactly when its valuation is at least min(m,l). The maxima reconstruct the whole numerical register. There is no need to take powers of Gram matrices, enumerate kernel vectors, or choose an orthogonal decomposition to perform the read.

The formula also implies

    χ(m)=max_(l an actual length) (χ(l)−max(0,l−m))_+.

Each ramp is nondecreasing and one-Lipschitz and achieves its constant value at its own length. Comparing χ only at the actual lengths is therefore enough. By [Hesselink's classification, Theorem 3.8](https://pure.rug.nl/ws/files/3439006/1979MathZHesselink.pdf), the Jordan type and this index determine the geometric symplectic conjugacy class, including unequal lengths. Across Frobenius-conjugate eigenvalues compare these data; if they match, the full symplectic orbit is Frobenius-stable. [Lang's theorem](https://wstein.org/papers/bib/Lang-Algebraic_Groups_Over_Finite_Fields.pdf) for the connected symplectic group then yields a representative over the desired finite field. This asserts existence in a new frame, not gluing in a prescribed integral frame.

## Every named-length entry can be essential

Fix b≥1 and take two strings of each length l_i=2i, i=1,…,b. Make the primary space the orthogonal sum of these paired homogeneous constituents. In the ring K[t]/(t^(2i)), choose the symmetric unimodular Gram matrix

    H_i = [[0,1],[1,1]],

and define B from its top coefficient. Since that coefficient is in odd degree and all self-pairings are squares, B is alternating. The constituent has index h_i=i at length 2i, so χ(2j)=j for all j.

For any specified i, change only H_i to [[0,1],[1,t²]], interpreting t²=0 if i=1. Its index drops from i to i−1. At length 2i the earlier ramps contribute at most i−1, and a later ramp l_j=2j contributes j−(2j−2i)=2i−j≤i−1. At every other named length 2j the unaltered own ramp already gives j. Thus exactly the chosen named-length entry changes, with the Jordan type unchanged.

Over F₄ place the two forms on conjugate eigenvalues to obtain a Frobenius failure masked by all other named-length reads. The dimension of this explicit family is 4b(b+1) across the two primaries. This establishes worst-case necessity of keeping each named entry if one uses the numerical index register; it is not a lower bound against arbitrary matrix observables, and the single-vector compiler is precisely a different way to obtain all entries.

## Archive crosswalk

The [March categorical Fibonacci Jordan example](https://github.com/eliottcassidy2000/math/commit/dfaf7bc68a595fbe83e04b3aa40f46f374b28c46) separates a repeated-root Jordan flag from the spectral clock. The [July max-envelope analysis](https://github.com/eliottcassidy2000/math/commit/95671c1eff515535929ff912b41ce27394825325) keeps branches rather than just a terminal maximum; the short-string defect here is similarly lost by looking only at the global maximum. The [December characteristic-selective Frobenius filtration chart](https://github.com/eliottcassidy2000/math/commit/9cc59ea83239442cc3e360eb4d24e5e1edb46166) motivates retaining how a fixed named datum sits in successive images. In this setting the datum is canonical rather than supplied as a separate mark.

This handles unmarked field-level local conjugacy. It neither handles arbitrary added marks nor repairs the integral Witt and cross-prime source conditions.
