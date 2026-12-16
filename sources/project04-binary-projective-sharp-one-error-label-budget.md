# Project 04: exact one-error budgets with uncalibrated binary sign lanes

This combines the [character-labelled unknown-scale model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/dbeff8d30870641933e1d60cdf196dc1098170c0/sources/project04-cyclic-projective-phase-erasure-and-error-sharp.md) with the [hyperelliptic product sign model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ccdef8e357f41344170e2b18f60df031cd76e6b0/sources/project04-product-canonical-sign-code-and-quotient-levels.md). The rational base and nonzero lane coefficients are known. Labels are distinct characters in F₂^r and all reports have one unknown common scalar. They need not include the trivial label. This is a sheet-reading and ratio-field problem after the base is known, not recovery of the rational base or a cross-prime height estimate.

Let q=r+1. For r≥3 the exact minimum number of labels for distance at least 1, 2, or 3 is:
 
| Required distance | Exact minimum |
|---|---|
| 1 | q |
| 2 | q+1 if q is odd; q+2 if q is even |
| 3 | q+s, for the least s with q+s≤2^s−1 and q+s not in {2^s−3, 2^s−2} |

Distance 3 corrects one wrong complex or real report, or two erased labels. For three through six binary signs the corresponding one-error budgets are **7, 9, 10, 11**. At rank eight the ordinary binary parity-check counting bound would permit thirteen labels, but the unknown scalar forces fourteen: the two omitted syndromes at length thirteen cannot sum to zero. At rank nine fourteen fails for the analogous one-omission reason, and fifteen is sharp.

## Affine evaluation, including the nuisance scalar

For sheet displacement a≠0, after normalizing known nonzero coefficients the relative signs are (-1)^(a·j). One common scalar can make one of the two sign buckets agree, and any scalar not equal to either sign makes neither bucket agree. Thus the distance is the minimum, over a≠0, of min(w(a),N−w(a)), where w(a) counts selected labels with a·j=1. Two reports with at most t substitutions and e known erasures can be confused exactly when the minimum distance is ≤2t+e, by erasing and splitting the disagreement sites of a best aligned pair.

Equivalently, take the binary code of evaluations of all affine functions on the selected labels. At positive distance its dimension is q; it contains the constant word 1, and its nonconstant words determine the minimum distance. Conversely, a dimension-q binary code containing 1 gives actual distinct character labels iff its dual has no word of weight two: choose a generator row equal to 1, then each column has form (1,j), and a weight-two dual word is exactly an indistinguishable pair of labels. A weight-one dual word is impossible because 1 belongs to the code. This is a constraint on the measurement bank as well as on the signal code.

Distance one uses an affine basis. For distance two, a single parity check must be all ones, so it works precisely at even length q+1. If q is even and at least six, use length q+2 and two parity rows with disjoint even supports of sizes four and q−2; all parity-check columns are nonzero, and the dual has no weight two. For q=4 use two copies each of the three nonzero columns in F₂²; each nonzero row combination has weight four.

## The sharp distance-three construction

Use a rank-s parity-check matrix. The ordinary single-error check ([Hamming, 1950](https://doi.org/10.1002/j.1538-7305.1950.tb00463.x)) says its columns must be distinct and nonzero. The projective process also requires their sum to be zero because 1 is a codeword. The full nonzero syndrome set sums to zero. Thus taking all but one or two of those columns is impossible: the deleted distinct nonzero columns would have to sum to zero. This proves the lower bound.

For attainment let s be the first feasible value, m=2^(s−1), N=q+s. We need a zero-sum subset of F₂^s−{0} of size N with at least four points outside every linear hyperplane. This last property gives both rank s and a dual with no weight two.

When N≥m+1, any zero-sum subset of the right size works. A hyperplane contains at most m−1 nonzero points, so at least two points lie outside, and the outside count must be even by the zero sum. Exactly two outside is possible by cardinality only when N=m+1 and the entire nonzero hyperplane is present. Its sum is zero, but the two distinct outside vectors do not sum to zero. So at least four lie outside.

Here is a direct supply of the zero-sum subsets. For s≥5 reduce by complementation, since the full nonzero set sums to zero, to a size at most m−1. The excluded sizes reduce to 1 or 2. Reserve a 4-dimensional subspace, use a seed of size 0, 3, 5, or 6 according to the residue mod 4, and add enough disjoint four-point cosets of a 2-subspace outside the reserve. Each coset sums to zero. A three-point line is the size-3 seed. For size 5 take four independent vectors and their sum; for size 6 take the nonzero parts of two transverse 2-subspaces. The number of available outside cosets is (2^s−16)/4, more than enough. The small cases s=3,4 are direct: use all seven nonzero points at s=3; at s=4 the required lengths are 9,10,11,12,15, complements of the size-6,5,4,3,0 seeds (a four-point affine plane avoiding zero is the size-4 seed).

It remains to cover N<m+1. By minimality of s, the previous length N−1 was either over the previous capacity or one of its two forbidden lengths; the only cases below m+1 are therefore N=m−1 and N=m−2. They occur only for s≥5. Start with every nonzero point of one hyperplane H.
- At N=m−1, replace a four-point affine plane in H not containing zero by its translate outside H.
- At N=m−2, delete the size-five seed in H and add a four-point affine plane outside H.

Both sets sum to zero and have four points outside H. Any other hyperplane has intersection at most m/2−1 with the old H-points and includes at most the four new points. It therefore misses at least m/2−4 or m/2−5 points respectively. Here m≥16 and the omitted count is even, so both bounds give at least four. This finishes the construction.

The resulting character sets can be used in the degree-three sign lanes of the product model; the degree-three invariant coset can be translated by the choice of denominator. This does not claim that every character appears in a given unrelated geometric section bank. For r=1 only distance one is possible (two labels); for r=2 the minima are three and four for distances one and two, and distance three is impossible.

## Finite replay through rank four

```js
const wanted=[[2],[3,4],[4,6,7,8],[5,6,9,10,13,14,15,16]];
const pc=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
for(let r=1;r<=4;r++){
 const u=1<<r,D=Array(u+1).fill(0);
 const normals=Array(u).fill(0);
 for(let a=1;a<u;a++)for(let x=0;x<u;x++)if(pc(a&x)%2)normals[a]|=1<<x;
 for(let S=1;S<1<<u;S++){
  const n=pc(S);let d=n;
  for(let a=1;a<u;a++){const w=pc(S&normals[a]);d=Math.min(d,w,n-w);}
  D[n]=Math.max(D[n],d);
 }
 const caps=Array.from({length:u/2},(_,i)=>D.findIndex(d=>d>=i+1));
 if(String(caps)!==String(wanted[r-1]))throw Error([r,caps]);
}
```
