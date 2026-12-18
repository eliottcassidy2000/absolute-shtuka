# Prescribed Witt Gram targets: peel the unit pairs first

The [zero-fiber recursion](https://github.com/eliottcassidy2000/math/blob/6718371db4f2b9e63cacc922bec26f405b25a302/research/frobenius-isotropic-rank-witt-zero-fiber-recursion.md) suffices for every target whose nonzero alternating Smith blocks are units, even when the target has a large radical. More generally, removing unit blocks gives an exact positive reduction to one smaller divisible target.

Let F(r,m,t;G) be the probability that the alternating Gram of m independent uniform columns in (O/pi^t)^(2r) equals G. Put q=|O/pi| and t>=1. By an invertible congruence on the names, put G=J_s⊕H, with J_s the standard alternating form of size 2s and H zero modulo pi. Uniform random columns are unchanged in law by this transformation. Set a=2s, b=m-a, and c=binom(a,2)+ab. For s<=r,
```
F(r,m,t;G) =
    [prod_(i=0)^(s-1) (1-q^(-2(r-i)))] q^(-tc) F(r-s,b,t;H).
```
For s>r the answer is zero.

## Proof without dividing by two

First select the columns assigned to the unit block, one prescribed hyperbolic pair at a time. In an available perfect alternating space of dimension 2R, the first vector of a pair must be primitive, with probability 1-q^(-2R). Its pairing functional is surjective, so the second has pairing exactly one with probability q^(-t). The resulting pair splits off a unimodular plane. All later columns must pair to zero with both this pair's members, costing q^(-2t) for each later column, and their residual coordinates are still independent uniform columns in the orthogonal complement. Iterate. The prescribed entries in or meeting the selected unit block are exactly c. After the last pair, only H remains. This works directly at finite precision and handles residue characteristic two.

## Mixed-rank tails and a numerical comparison

If H=0, combine this formula with the zero-fiber recursion. With h=min(r-s,b), the target probability is asymptotic to a positive constant times
```
q^(-t (c + h b - h(h+1)/2)).
```
The constant is the displayed product times the smaller zero-fiber constant. For four names on two planes at q=2:
* the zero target has exponent 5 and constant 75/32;
* one unit pair and a two-dimensional zero tail have exponent 6 and constant (15/16)(3/2)=45/32;
* two unit pairs have exponent 6 and constant (15/16)(3/4)=45/64, exactly at every t.

The factor 3/2 in the middle case is the zero determinant limit for a two-by-two random matrix: condition on the first column's content and sum the geometric series. Thus even within the same nonzero exponent, the two named target types differ by a factor of two to leading order, while a wholly zero target gains an entire digit per level.

The general divisible residual H is not replaced by its rank or declared independent. The Fourier law computes it exactly if needed. This is the local counterpart of stripping matched tournament ports before pricing the residual collar, not a cross-prime height estimate.
