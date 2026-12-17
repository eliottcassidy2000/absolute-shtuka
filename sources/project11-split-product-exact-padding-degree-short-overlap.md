# Exact monic split padding for the short Witt overlap

The [fixed-product trace ideal](https://github.com/eliottcassidy2000/absolute-shtuka/blob/88d99e6ad949f528147d9f6f12bb1a14e2e62bba/sources/project11-colliding-product-trace-ideal-exact-shift-toll.md) prices a scalar for a named integral product. Here keep the scalar equal to one and allow **additional monic integral linear factors**, leaving all existing factors fixed. Repetitions are allowed. For a finite prime bank, the following determines the exact minimum number of new factors at derivative depths r=1,2,3, with p≥5 required for r=3. Derivative depth r corresponds to the short-shift identity modulo p^(r+1), not to the entire [M05058 weighted null-space witness](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M05058.lean#L23-L41).

## Whole-product toll separates by residue cluster

Let F(t)=product (t−a_i), with fixed integral roots (multiplicities retained). Group roots by their residues c mod p into monic factors F_c. More generally any factorization into monic factors pairwise coprime modulo p can be used. The valuation of the derivative content of F is the minimum of the derivative-content valuations of the factors. For each r, reduce the product rule modulo p^r and F_c. All the other factors are units in this monic quotient: invert modulo p, then lift the inverse across the nilpotent ideal (p). Thus F'=0 mod p^r implies F'_c=0 in the quotient; since deg F'_c<deg F_c, this is coefficient-wise vanishing. The converse is the product rule. For a monic homogeneous product, the leading coefficient of F' is the degree and Euler's identity makes the other homogeneous derivative redundant at this divisibility test.

This is actual no-cancellation between residue clusters, unlike the fact that separately pricing *individual factors inside a cluster* can overestimate the toll. It parallels the [marked Ferrers CRT split](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/ferrers-residue-crt-splits-matched-cuts.md): keep the cluster before deciding whether cancellation is possible.

## Exact local minimum

For each cluster write its roots as c+p u_i and its current size as n. After translation the companion moments are p^j Σu_i^j. At depth r require the final size to be divisible by p^r and require p^(r−j)|Σu_i^j for 1≤j<r; all remaining moments are automatic. Let b be the least nonnegative residue of −n mod p^r.

- **r=1:** use b extra roots in the cluster.
- **r=2:** if b>0 set the first new u to cancel the existing sum mod p and the others to zero. If b=0, use no roots if the sum already vanishes mod p, and p² otherwise.
- **r=3, p≥5:** new offsets must have sum S modulo p² and sum of squares T modulo p, the negatives of the old moments. For b=0 require S=0 mod p² and T=0 mod p. For b=1 require T=S² mod p. For b=2 require 2T−S² to be a square in F_p, including zero. For b≥3 there is no further obstruction. If the relevant test fails, use b+p³ instead of b.

For the last assertion, the three-variable sum-of-squares form on the plane of prescribed sum translates (subtract S/3) to the nondegenerate binary form on x+y+z=0. A nondegenerate binary form over an odd finite field represents every element: in the split case it is a scalar times xy, in the nonsplit case a scalar times the surjective norm F_(p²)^×→F_p^×, also representing zero. Set additional coordinates to zero. Once the residues mod p have been chosen, translate one offset by a multiple of p to obtain the exact sum mod p²; this does not change the squares mod p. The two-root criterion is the identity (x−y)²=2T−S². No new cluster can repair an old one, and an initially empty cluster needs zero factors at its minimum. Sum the cluster minima to get B_p. All larger achievable amounts are exactly B_p plus nonnegative multiples of p^r: any further block of p^r copies of one root has derivative divisible by p^r.

## Same integral product at every marked prime

For several pairs (p,r_p), choose the least integer B≥max B_p with B≡−deg(F) mod p^(r_p) for every marked prime. This is necessary, and sufficient: produce B padding roots locally at each prime, number the slots independently, and CRT-glue each slot across the primes into one integer root (moduli p^(r_p) suffice). The global degree follows with no product of local factors counts. This is a degree statement only: small height, a prescribed marked global basis, distinct roots, and a terminal nonvanishing evaluation are not guaranteed.

**Sharp example.** F=U^122(U−5V)(U+5V). At p=5, derivative depth 2 requires one extra root and zero works. At depth 3, degree divisibility still asks for one, but the existing offsets (1,−1) have sum zero and sum of squares two. A single new offset must be zero mod 5 to cancel the sum, so cannot repair the square moment. The exact minimum is **126** new factors. Taking new offsets 2,−2 and 124 zeros works. No choice of just one root in a different residue can fix it.

```js
const mod=(x,m)=>(x%m+m)%m;
for(const p of [5,7,11])for(let k=0;k<=3;k++){
  const pairs=new Set();
  function visit(n,s,t){
    if(!n){pairs.add(s+','+t);return;}
    for(let x=0;x<p;x++)visit(n-1,(s+x)%p,(t+x*x)%p);
  }
  visit(k,0,0);
  for(let s=0;s<p;s++)for(let t=0;t<p;t++){
    const sq=Array.from({length:p},(_,x)=>x*x%p).includes(mod(2*t-s*s,p));
    const ok=k===0?!s&&!t:k===1?s*s%p===t:k===2?sq:true;
    if(pairs.has(s+','+t)!==ok)throw Error([p,k,s,t]);
  }
}
function derivativePass(roots,m){
  let c=[1];
  for(const a of roots){
    c.push(0);
    for(let i=c.length-1;i>=1;i--)c[i]=mod(c[i]-a*c[i-1],m);
  }
  return c.every((x,i)=>((roots.length-i)*x)%m===0);
}
const F=[...Array(122).fill(0),-5,5];
if(!derivativePass([...F,0],25) || derivativePass([...F,0],125) ||
   !derivativePass([...F,10,-10,...Array(124).fill(0)],125))throw Error("padding");
```

The [MIT verification](https://math.mit.edu/~drew/alpoge-anon-claude/) establishes the published formal targets by checking the released proofs. The calculation above is a restricted reconstruction and a finite-degree filter, not a redefinition of their weighted null space or a proof of terminal nonvanishing.
