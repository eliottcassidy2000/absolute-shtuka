# M26042 homogeneous descent: nilpotent sidecar lost even over a finite étale cover

[Heraclitus' source crosswalk L7071–7470](https://github.com/eliottcassidy2000/absolute-shtuka/commit/e7be33dccf17907fe10c163f6ed1d398624fcdd1) proves homogeneous descent for equidimensional radical ideals through homogeneous integral extensions, and gives ramified counterexamples for primary ideals. Ramification is not the cause of all primary failures: even a finite étale constant extension with a single homogeneous radical loses a nonhomogeneous infinitesimal direction.

Let B=Q[x,y], A=Q(i)[x,y], both with ordinary total-degree grading. This is finite étale, degree two. Take

I=(x−i y², y³) ⊂ A.

The quotient is Q(i)[y]/(y³), so I is primary with homogeneous radical (x,y). But x−i y² is in I and neither x nor y² belongs to I, hence I is not homogeneous. Its contraction is precisely

J=(x²,xy,y³) ⊂ B,

a homogeneous monomial ideal. To check equality, reduce a rational polynomial modulo J to a+by+cy²+dx, with a,b,c,d∈Q. Its image modulo I is a+by+(c+id)y², zero iff all four rational coefficients vanish. Thus even finite étale, characteristic zero, equal-dimensional primary support does not save homogeneous descent. The base field does not need to carry any arithmetic bad-prime ramification.

## Exact repair: descent datum, not a ramification index

More generally let L/k be finite Galois with group G, B a graded k-algebra, A=L⊗_k B, G acting on coefficients. For every ideal I⊂A, let J=I∩B. Then

JA = ⋂_{g∈G} gI.

Proof: K=⋂gI is G-stable and K∩B=J. Choose a k-basis e_j of L and trace-dual basis e_j*. For f∈K write f=Σ e_j b_j. Then b_j=Tr_{L/k}(e_j* f) lies in K because each conjugate summand lies in K, and belongs to B. Thus K=JA. This also proves the exact descent criterion I=JA iff I is G-stable. In the stable case homogeneity of I is equivalent to homogeneity of J, without radicality, because field extension is degree-preserving and coefficient projection is exact.

In the example the two Galois sheets are x=+i y² and x=−i y² at the same nilpotent thickening y³=0. Their intersection is the homogeneous JA. Reading only contraction merges their opposite tilt directions. They have the same radical and identical étale ramification data (e=1), but differ as infinitesimal ideals. A genuine descent datum or named coefficient comparison is indispensable.

## Reducible dimensional sidecar

For a general radical ideal I in a finite integral homogeneous inclusion of finite-type k-algebras, split its finitely many minimal primes by dimension d and let I_d be their intersection. Heraclitus' equidimensional theorem applies to each I_d. Hence I homogeneous iff every I_d∩B is homogeneous: the forward direction uses the homogeneous minimal primes; reverse reconstructs I=⋂I_d. This is an exact repair for arbitrary radical ideals that uses only one extra contraction for each distinct component dimension, not one per prime. The example of a hidden point above a line is detected by its separate dimension-zero contraction.

Archive analogy: [Krull height audit](https://github.com/eliottcassidy2000/math/commit/ad710b12eec901f165767e7a4c10b468bec8874c) provides the dimensional register; [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) insist on named lifts; [wild inertia comparison](https://github.com/eliottcassidy2000/absolute-shtuka/commit/5be1c06d4ed9d1842716626da0471dd463552607) handles a distinct ramification obstruction. Étale Galois comparison, dimension-stratified support, and wild inertia are three separate kinds of sidecar. This is a local algebraic extension of the source crosswalk, not an absolute shtuka construction and not a Lean compilation.
