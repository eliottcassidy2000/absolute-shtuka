# The full square class behind the quartet parity bit

For an ordered triple of distinct marked points on P¹(K), use nonzero representatives and write [ij]=det(v_i,v_j). Define
```
omega(a,b,c) = -[ab][bc][ca] in K*/(K*)².
```
The minus sign normalizes (infinity,0,1) to class one. Scaling any one representative changes the product by a square. Applying G multiplies the class by det(G), because the product has three determinants. Therefore omega is exactly the determinant square class of the unique projectivity sending (infinity,0,1) to the ordered triple; the inverse has the same class. Valuation parity recovers [the local triangle bit](split-witt-quartet-triangle-integral-gauge-repair.md), but it can miss the entire unit obstruction.

More generally, if two labelled banks of at least three distinct points have identical exact cross-ratios in K, there is a unique projectivity matching the banks (normalize the same first three names). It lifts to SL₂(K) iff the ratio of the two triangle omega classes is trivial. Necessity follows from covariance, and sufficiency follows by rescaling a matrix representative by the inverse square root of its determinant. Thus cross-ratios plus one square class classify the labelled banks up to SL₂, not just up to PGL₂.

## Dyadic and global exact budgets

Over Q₂ the square class of d=2^k u, u a unit, is read by k mod 2 and u mod 8. Every odd square is 1 mod 8, and conversely an odd unit equal to 1 mod 8 is square: starting with an odd square root mod 8, changing the root by 2^(n−1) toggles the nth bit of its square for every n>=3. Completeness gives the root. The unit answers therefore comprise two bits, and with the valuation bit there are exactly eight classes. All eight are realized by applying diag(d,1) to one named bank; exact cross-ratios themselves do not change. A valuation-only determinant read can never certify SL₂ gluing even locally (d=3 is an example).

Over Q a projective transport lifts to SL₂(Q) iff its determinant is positive and every prime valuation is even. This is immediate from unique factorization of a rational number. In particular finite-place valuation parities together with the real sign suffice in the rational case, whereas one dyadic chart alone needs both extra unit bits. The sign cannot be dropped: d=−1 passes the finite valuation ledger.

At odd finite residue fields the same oriented triple class becomes the quadratic-character test of the Paley tournament: when q=3 mod 4, swapping two named vertices flips the character, exactly as it flips the oriented triple. At q=1 mod 4 that swap does not flip it. This link is the actual determinant character, not a comparison between unrelated statistics. The statement is marked projective transport, not descent for an absolute shtuka.
