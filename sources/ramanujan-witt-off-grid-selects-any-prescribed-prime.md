# An off-grid Witt cut can select any prescribed prime, even at depth two

Fix any depth r+1 with r≥1 and a finite set of target primes. One can choose a **single fixed simplex and one strict facet**, then select each of the target primes as the unique minimizing prime for the exact Witt ratio A_p/R_p for all sufficiently large degrees in a designated residue class. The continuous region and the leading volume do not change between these phases. In particular the depth-two no-finite-worst-prime result for the aligned two-slot cut does not extend to unaligned higher-slot cuts.

## Construction

Use m slots with weights (1,p,…,p^r) in each and impose s_1<1/m, where s_i is the slot's share of total degree e p^r. The primitive normal is the first coordinate vector and its flux has factor 1−m/m=0. The [primitive-facet expansion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/15e083335b58d53041c89c46b1636c60e07b5422/sources/effective-ridout-witt-oblique-facet-primitive-score.md), using the strict endpoint rule from [local Euler–Maclaurin](https://arxiv.org/abs/1502.01671), then gives
```
R_p/A_p = F + (B/(2eI)) S_p + O_{m,r}(e^(-2)),
S_p = (2 ceil(e p^r/m) − 2 e p^r/m − 1)/p^r.
```
Here B>0 is the normalized exposed facet mass, I>0 the full simplex integral, and F the cut's volume proportion. The error is uniform in p at fixed m,r. The absence of an averaged carry correction is what isolates the residue of the strict endpoint.

For target prime P, choose m large enough that
```
1/P^r − 2/m > 1/(P+1)^r,
```
and use one m satisfying this for every prime in the finite target set. Put a=floor((m−1)/P^r) and require e≡−a mod m. If p≤P, then 0<a p^r<m and the strict endpoint gives
```
S_p = 2a/m − 1/p^r.
```
This is strictly increasing over such p. At P it is at least 1/P^r−2/m because 0<m−a P^r≤P^r. For larger p the universal bound S_p≤1/p^r gives a strict deficit by the chosen inequality. Thus P wins by a uniform positive first-order margin over *all* other primes, including those depending on e. The bounded uniform error promotes this to the exact ratio for sufficiently large e in the class. Different targeted primes necessarily receive different residue classes: otherwise the score could not have both as unique winners.

## Small shared geometry

Take depth two and m=8; use just s_1<1/8. The six residue classes below have these uniquely worst primes eventually:

| e mod 8 | 1 | 2 | 3 | 5 | 6 | 7 |
|---:|--:|--:|--:|--:|--:|--:|
| Worst prime | 2 | 5 | 3 | 2 | 3 | 7 |
| Winning score | 1/4 | 1/10 | 1/4 | 1/4 | 1/6 | 3/28 |

Check each finite set of primes p≤1/(winning score) by the displayed residue formula; larger primes cannot tie. For e≡0 every fixed prime has negative score, and any fixed bank is eventually worse than some sufficiently large prime; no claim of finite attainment at each such degree is made. For e≡4 all odd primes tie at score zero, so this order does not select a winner. These distinctions are about the exact cutoff, not second-order behavior on a first-order tie.

The marked slot in the small example has 1+floor(t/p) representations at weight t. The other m−1 slots with total T contribute the sum over j of binom(j+m−2,m−2) binom(T−pj+m−2,m−2), by splitting their weighted and unweighted coordinates into separate compositions. The replay checks exact fixture comparisons at e=240+c against eight small primes; the uniform argument above supplies the eventual all-prime result.

## Transfer and boundary

[Addressed first-hit folds](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/fold-right-edge-preimages-and-addressed-bit-audits.md) and the [reciprocal-prime bracket](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/reciprocal-prime-brackets-after-strict-cuts.md) share the rule that equal leading summaries can lose a marked boundary. Here the missing record is the fractional cut position, and one residue can completely change the optimizing prime without changing the facet. This is an extension of the abstract count, not a claim that the original Lean consumer allows arbitrary slots and cutoffs, or a construction of the absolute-shtuka comparison.

```js
const choose=(n,k)=>{let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z;};
function sample(m,e,p){
 const E=e*p, stop=Math.ceil(E/m);
 const v=Array.from({length:E+1},(_,j)=>choose(j+m-2,m-2));
 let a=0n,b=0n;
 for(let j=0;j<=e;j++){
  const ways=v[j];for(let t=0;t<=E-p*j;t++){
   const W=BigInt(1+Math.floor(t/p))*ways*v[E-p*j-t];
   a+=W;if(t<stop)b+=W;
  }
 }
 return [a,b];
}
for(const [c,P] of [[7,7],[6,3],[5,2],[3,3],[2,5],[1,2]]){
 const e=240+c, [a,b]=sample(8,e,P);
 for(const p of [2,3,5,7,11,13,17,19]){
  if(p===P)continue;
  const [A,B]=sample(8,e,p);
  if(A*b<=a*B)throw Error("finite comparison");
 }
}

```
