# Project01 w440400: logarithmic clearance for uniformly almost-full fibres

25 Dec 2026. Read original [M26042 L3901–4200](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M26042.lean#L3901-L4200) at pinned 0cb509c. Reading edition main checked unchanged ebfb7833ed6b1d16a628033b1788a0b22f8dde2b. The source result and independent sharpening below are conditional on the original setup and its earlier norm and exceptional-count lemmas. No compiled Lean or global shtuka identification.

## Actual source passage

w342146 propagates the generic-prime condition through any iterate; w697803 counts disjoint one-step preimage fibres of the non-discriminant-zero parents; w219856 partitions the depth-j fibre by the zero locus of a named polynomial. w440400 uses these with w083658's discriminant Δ, the two exceptional-count constants from w184600 (C_Δ,C_g), and w435504's constant-term norm certificate at each depth. The source chooses m=2C_Δ+C_g+1 and excludes Δg=0 for all inverse points at levels 0≤j<m via a product of m norm coefficients. Generic nonvanishing follows from w342146 and primality of S.I. Beyond m the normalized full fibre count decreases at most by a summable geometric tail; removing the additional g-zero count leaves at least half of the expected d^(i*n) branches at every depth i. This is a uniform principal-open inverse count, not an assumption that all branches stay good forever.

The next lemmas w508416, w348396, w245220, w079028 encode integral polynomial evaluation, ultrametric strict closeness, polynomial congruence and preservation of the reduction ideal. w673969, w280462, w665198 transport that named reduction and strict closeness through iterated polynomial maps. They are logically separate from the count w440400.

## Sharp geometric accounting with two named losses

Set B=d^n and r=1/d (d≥2). For an admissible basepoint z let F_j be the number of distinct inverse points at depth j. Let bad_Δ(j), bad_g(j) be counts of points where the named polynomial vanishes. From the actual w184600 use in w440400,
    bad_Δ(j)/B^j ≤ C_Δ r^j,   bad_g(j)/B^j ≤ C_g r^j.
Every nonzero-Δ parent has B children by w083658; different parents' one-step inverse sets are disjoint. Moreover every admissible parent has at least one child: the earlier w884967 monic norm of positive degree B at level one specializes to a product over that parent's inverse fibre, with positive branch exponents; an empty fibre would make it the degree-zero polynomial 1. This last improvement explicitly uses the earlier norm factorization, not only w697803. Therefore
    F_(j+1) ≥ B F_j − (B−1) bad_Δ(j).
If only w697803 is desired, replace B−1 by B throughout.

For m≥0 clear the first m levels (0,...,m−1) of Δg by the identical finite product of w435504 norm coefficients used in the source. It is outside S.I for exactly the source's generic-point argument, regardless of m (empty product at m0). For j≤m the full count equals B^j, using the source's upper cardinal bound and regular branching of every previous level. For j<m all points also avoid g.

At j≥m, normalize and telescope:
    F_j/B^j ≥ 1 − (1−1/B) C_Δ Σ_(l=m)^(j−1) r^l.
Let A=(1−1/B) C_Δ/(1−r). Upon subtracting the last-level g-zero fraction, the remaining good fraction is at least
    1 − r^m [ A + (C_g−A) r^(j−m) ].
Crucially the accumulated discriminant deficit and the terminal g deficit interpolate between A and C_g; they do **not** require adding their separate worst-case values. Thus uniformly at *all* levels the good fraction is ≥1−r^m max(A,C_g).

**Theorem (arbitrary target and logarithmic clearance):** For any ε∈(0,1), choose the smallest nonnegative integer m with d^m ε≥max(A,C_g) (including m=0 if allowed). The source's finite norm-product construction at m then yields a principal open, outside the original prime, on which every depth has ≥(1−ε)d^(i*n) good inverse points. In particular the source's half-count only requires d^m≥2max(A,C_g), rather than m=2C_Δ+C_g+1. Even if the at-least-one-child bound is not used, the same proof works with A=C_Δ/(1−r).

The uniform number is optimal for the scalar recurrence alone: normalized losses with equality at every non-cleared level give exactly the displayed affine interpolation, whose supremum is approached as j→∞ or at j=m. This statement does not assert that a specific algebraic fibre attains the scalar losses. Integer counts or sharper geometric zero-locus constraints can improve the actual bound.

## Exact integer arithmetic controls

Writing A=C_Δ(B−1)d/[B(d−1)], the deficit numerator at j=m+t over common denominator B(d−1)d^(m+t) is
    C_Δ(B−1)d(d^t−1)+C_g B(d−1).
At t=0 this is only the terminal loss. The scalar expression is bounded above by either of the corresponding endpoint constants times d^t, whichever is larger. The following replay checks all small choices without floating-point arithmetic.
```js
let cases=0;
for(let d=2n;d<=7n;d++)for(let n=1n;n<=4n;n++){let B=d**n,den=B*(d-1n);
for(let c=0n;c<=8n;c++)for(let g=0n;g<=8n;g++){let A=c*(B-1n)*d,G=g*den,H=A>G?A:G,m=0n;
while(den*d**m<2n*H)m++;
for(let t=0n;t<=12n;t++){let loss=A*(d**t-1n)+G,delta=den*d**(m+t);if(loss>H*d**t||2n*loss>delta)throw Error("tail");cases++}
}}
if(cases!==25272)throw Error("count")
```

Archive mechanisms: [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [actual first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [named exceptional fibres](https://github.com/eliottcassidy2000/math/commit/ada4b759a38c2f4422550dbb3e6e66c523cf67c4). The quantitative improvement resembles a clearance budget for nontrivial Frobenius-defect loci, but a geometric inverse-count open does not itself construct the missing absolute shtuka. Next original source L4201.