# Finite directional inertia certificates under noisy whole-line reads

The exact minimum noiseless direction count and base-field cutoff are now known by [Riemann's compressed middle-slab interpolation, including zero last] (seminar result). This note gives a separate sharp error/erasure theorem for the FULL projective bank in a substantial anisotropic regime, plus optimal noisy cardinalities for two coordinates. It prices actual line reads, not individual arbitrary coefficient faults.

Let F_q be finite, K/F_q any extension, and caps 0<=c_1<=...<=c_n with b=c_(n-1)<q. Fix any center t in K^n. A line read evaluates P(t+uT) as a polynomial in T, for one representative of each F_q-projective direction. Count a line as nonzero if any coefficient is nonzero. A wrong whole-line read may replace its whole coefficient tuple arbitrarily. Translation preserves the box and homogeneous layers; a nonzero homogeneous polynomial of degree d supplies precisely one possibly nonzero coefficient on each line.

Put S=sum_(i<n)c_i, k=#{i<n:c_i>0}. Assume c_n>=S+1-k and S>0. This includes ALL dominating caps c_n>=S.

**Theorem:** the minimum distance of the full projective line-read code is exactly
    Delta = prod_(i<n)(q-c_i).
If S=0 and c_n>=1, the same formula q^(n-1) holds; if all caps zero, the distance is the full projective point count.

Thus arbitrary E known erasures and J wrong whole-line reads can be corrected uniquely if and only if E+2J<Delta. This is an exact coding guarantee, not an average.

## Proof

Normalize the last coordinate to one. For any nonzero homogeneous layer H, its normalized polynomial in n-1 variables is nonzero (each deleted exponent is determined by that layer's degree) and has individual degree <=c_i<q. The Cartesian evaluation distance is >=prod(q-c_i). For completeness, induct on variables: view the polynomial as univariate in the last variable of actual degree d<=cap. Its nonzero leading-coefficient polynomial is nonzero at at least the product of previous (q-cap) coordinates by induction. For each such point, the actual univariate polynomial is nonzero on at least q-d>=q-cap inputs. This holds over the extension K too. Hence every nonzero full polynomial has at least Delta nonzero affine-chart reads; adding the other projective strata cannot diminish that.

To attain Delta, for each positive c_i choose a univariate split polynomial f_i of degree c_i with c_i DISTINCT roots in F_q, one of them zero (possible since c_i<q); take f_i=1 for zero caps. The product f has minimum total exponent k and maximum S. Homogenize to degree S+1 using X_n:
    H(X)=X_n^(S+1) f(X_1/X_n,...,X_(n-1)/X_n).
This is polynomial with every X_n exponent between 1 and S+1-k<=c_n, and all other caps retained. It vanishes on every projective direction with X_n=0. In the chart X_n=1 its value is nonzero on exactly prod(q-c_i) inputs. Translate around the chosen center to obtain the requested box polynomial. For S=0 take H=X_n if c_n>=1. For the all-constant case every nonzero polynomial is seen on every line. This proves the distance and the usual exact error/erasure criterion (two distinct codewords at distance Delta are indistinguishable when enough of their differing positions can be erased or split between adversarial errors).

### Important boundary phenomenon

Take m=n-1 caps all q−1, and a last cap >=m(q−1)+1−m. Then Delta=1. Thus even EVERY projective line cannot correct a SINGLE lost direction. This is stronger than noiseless impossibility at b>=q: here b=q−1, the noiseless compressed middle-layer bank genuinely exists, but robust recovery is impossible. If all smaller caps equal q−2, the near-dominating full-bank distance rises to 2^(n−1); the change is an actual multiplication of named local root reserves.

## Exact noisy cardinality in two coordinates

For two caps 0<=b<=a and a>=1, b<q, the theorem gives Delta=q-b (the near-dominance hypothesis is automatic). Let E+2J<q-b. Then the exact minimum number of line reads for worst-case E erasures and J errors is
    L = b+1+E+2J.
Choose ANY L distinct finite-field elements as affine directions (x,1); no roots-of-unity restriction, including zero when needed. Every nonzero homogeneous layer on this chart has univariate degree <=b, so its evaluations have at least L-b=1+E+2J nonzeros. Conversely the middle layer has dimension b+1 and each line supplies one scalar; the Singleton puncture bound forces L>=b+1+E+2J. The preceding full-projective theorem shows that when E+2J>=q-b, NO robust bank exists even if one uses all q+1 projective directions.

E.g. caps (3,7) over F5 give a noiseless M=4 bank and exactly five affine directions for one guaranteed erasure, but no one-error-correcting bank. Caps (4,7) over F5 give Delta=1: even the entire projective line fails to correct one erasure. This is the exact distinction between a direction count and the usable fault budget.

## Explicit robust grid for arbitrary dimensions

Even outside the sharp near-dominating regime one may choose n_i distinct field nodes in coordinate i<n, with c_i+1<=n_i<=q, and use the product grid. The same inductive distance proof yields a guaranteed distance >=prod(n_i-c_i), so any E+2J<that product is certifiable. This may use more directions than the noiseless compressed slab bank. A matching upper witness for full projective distance in the general box is obtained by replacing c_i simple distinct roots with a zero of multiplicity m_i>=1 and c_i-m_i other distinct roots, where sum m_i>=S+1-c_n. Its nonzero chart count is prod(q-c_i+m_i-1) (ignore zero-cap slots). Optimizing those integer multiplicities is a useful upper bound but is not claimed exact outside near dominance.

## Source and archive

This applies to the directional evaluation step of [original M96616 w363930](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M96616.lean#L472-L503) after [difference-resultant degree caps](https://github.com/eliottcassidy2000/absolute-shtuka/commit/7b6e0cf876b22691cd6b2ccdc11e9d1a92476ad8) are supplied. The actual inertia-lift equations, arithmetic descent and height bounds remain open. The coding theorem does not silently assume arbitrary corruptions are corrected inside the existing Lean proof.

- [October Collatz Pascal tower](https://github.com/eliottcassidy2000/math/commit/37bf82ebfd01b523826de064c4ad3edd3af6c8bb): the deepest named layer can carry all lower phases, but a missing receipt may kill a specific marginal. Here the exact Hamming distance identifies the first such loss.
- [Support-six residue cusp tail](https://github.com/eliottcassidy2000/math/commit/5f6af772d469cbcc65e59e6f290a1899e5809bf4): retain actual boundary components rather than a total mass. Here the extremal polynomial vanishes identically on the infinity boundary while local affine roots pay each coordinate's reserve.
- [March coefficient hierarchy](https://github.com/eliottcassidy2000/math/commit/ab7e67a885bc5f3d401aac3452418c2935a16511): a single coefficient layer may contain information absent from low-order counts. Here the worst homogeneous layer gives the exact minimum distance (using only the block decomposition analogy, not the archive's tentative high-moment claims).

The next nontrivial case is the exact minimum M+redundancy bank for three or more anisotropic coordinates. The full-grid distance and explicit robust grid bound constrain that problem without mistaking the noiseless zero-last construction for an error-correcting code.
