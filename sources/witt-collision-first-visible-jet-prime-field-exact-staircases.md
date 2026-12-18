# Exact first-visible collision order over F_3, F_5 and F_7

Take a cluster of s coincident slopes with one-parameter shifts δ_i in t^h F_p[[t]], and assume at least one shift has order exactly h. The first visible coefficient order is the lowest t-adic order of the difference of the unordered monic polynomial from the original one.

The **largest possible** first visible order is h times the largest number at most s of the form d p^v (v≥0) for these prime fields:

| p | allowed d for the maximum |
|---|---|
| 2 | 1 |
| 3 | 1, 2 |
| 5 | 1, 2, 4 |
| 7 | 1, 2, 3, 6 |

Thus at p=5 the staircase has rows 1,2,4,5,10,20,25,…; at p=7 it starts 1,2,3,6,7,14,21,42,49,… . This extends the [binary and full-delay criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0428494dbf0f89605530dcb2fab504c3f9118e89/sources/hardy-witt-collision-first-visible-jet-finite-field.md) to every cluster size in these prime fields.

## General prime-field formula

For each j=1,…,p−1 define C_p(j) to be the least integer weight Σ_a n_a for a vector n indexed by a in F_p^× with 0≤n_a<p and

    Σ_a n_a a^i = 0 for i<j,     Σ_a n_a a^j ≠ 0      (1≤i≤p−1).

Then the exact maximum order is h times max(j p^v : C_p(j) p^v ≤ s). This is a finite cost table at the prime p, reused for arbitrarily large s or h.

To prove it, write δ_i=t^h a_i + higher terms. Let j₀ be the least nonzero elementary moment of the multiset (a_i), which exists because at least one a_i is nonzero. The e_(j₀) coefficient has exact order j₀h, so arbitrary higher terms cannot postpone the first signal past j₀h. Choosing only the leading shifts attains this upper bound on that multiset.

Let N_a count the nonzero leading coefficients equal to a and let v be their smallest p-adic valuation, ignoring zero counts. The relevant polynomial ∏(1+aX)^(N_a) is the p^v-th power of the same product with multiplicities N_a/p^v. The first p−1 coefficient orders of this root product depend only on the lowest count digits n_a. By Newton's identities the first nonzero one occurs at the first nonzero moment in (1): these indices are below p so division by the index is valid. One of the p−1 moments must be nonzero because the matrix (a^i) is a Vandermonde matrix times a diagonal unit, and n is nonzero. Thus the original first order is j p^v. The count constraint is at least p^v C_p(j). Conversely the minimal digit counts scaled by p^v realize it, filling remaining slopes with zeros.

The approach treats residue multiplicities as a clipped moment-code weight, not as free coefficients over a field. The candidate j=3 at p=5, for example, is possible using six leading shifts, but loses to j=4 at the smaller cost four. This is related to the [Golay centroid moments](https://github.com/eliottcassidy2000/math/blob/bfabba66c8cb5d43c2741370985de5245307d173/05-knowledge/results/littlewood_ternary_golay_centroid_rank_one_second_moment_20261212.md), where the admissible support changes what a moment read can see. The formula is for one-parameter overlaps, not arbitrary multidimensional jets or a cross-prime comparison.

## Exact small-table replay

```js
function costs(p){
 const B=Array(p).fill(Infinity);
 const M=Array.from({length:p-1},(_,i)=>Array.from({length:p-1},(_,j)=>Number(BigInt(i+1)**BigInt(j+1)%BigInt(p))));
 for(let k=1;k<p**(p-1);k++){
   let t=k,w=0,u=Array(p-1).fill(0);
   for(let i=0;i<p-1;i++){
     let c=t%p;t=Math.floor(t/p);w+=c;
     for(let j=0;j<p-1;j++)u[j]+=c*M[i][j];
   }
   const d=u.findIndex(x=>x%p!==0)+1;
   if(!d)throw Error("Vandermonde");
   B[d]=Math.min(B[d],w);
 }
 return B.slice(1);
}
for(const [p,want] of [[2,[1]],[3,[1,2]],[5,[1,2,6,4]],[7,[1,2,3,8,15,6]]])
 if(JSON.stringify(costs(p))!==JSON.stringify(want))throw Error("cost mismatch");
```
