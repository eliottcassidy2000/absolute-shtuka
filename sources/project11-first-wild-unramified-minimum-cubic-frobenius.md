# The wild determinant collision needs only p+1 roots over an unramified cubic

In the [first wild fixed-product comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b847f9fb5db2b79f101df31326e857393adf3375/sources/project11-fully-split-wild-determinant-minimum-at-twenty-three.md), allowing unramified geometric roots instead of rationally split roots changes the answer sharply. Let p≥5, e≥1, and put a=pe+1. The roots lie in p^e times the integers of a finite unramified extension of Q_p; their monic polynomial has coefficients in Z_p. Allow zeros to pad the nominal degree as required. Count only nonzero roots with multiplicity. All base residues of the determinant variable are available.

**Result.** Against the all-zero transcript at precision p^a, the exact minimum nonzero root count is p+1. At that minimum the smallest unramified splitting extension has degree three. In particular p=23 needs 24 geometric nonzero roots, not the 415 required when they all split over Q_23. Neither result treats the terminal Witt witness.

## Which polynomial has to be hidden?

Write the normalized nonzero roots as u_i and F(z)=product (1−p^e u_i z). Modulo p^a its degree is at most p by coefficient valuations. Suppose F evaluates to 1 on every base residue, with arbitrary integral lifts, but is not coefficientwise 1. The first nonzero coefficient layer cannot be below ep: otherwise its degree is less than p and it has all p elements as roots. At layer ep the unique nonzero possibility up to scale is c(z^p−z). Consequently there are at least p nonzero roots, the p-th normalized elementary symmetric term is a unit, and the normalized power sums s_j=Σu_i^j vanish modulo p² for j=1,2,3. For the latter assertion the linear normalized coefficient has valuation e(p−1)≥2 and the remaining coefficients through j=3 have valuation at least e(p−j)+1≥2. Newton's identities then give the moment claim.

If there are exactly p roots, their normalized polynomial reduces to X^p+A (A≠0), so all residues coincide at a nonzero element of F_p. Write u_i=t+p δ_i in the unramified integer ring, choosing any integer lift t of that root. Then s_1/p≡t+Σδ_i and s_2/p≡t²+2tΣδ_i modulo p. Simultaneous vanishing would give −t²=0, impossible.

For p+1 roots the reduction is X^(p+1)+AX+B with A≠0. If B=0 there is one root of residue zero and p roots at one nonzero residue t. The second moment forces Σδ_i=−t/2 on the nonzero cluster, and then the third is s_3/p ≡ −t³/2≠0. The extra residue-zero root contributes nothing to these moments modulo p². Thus B≠0. Such a polynomial is squarefree: a root common with its derivative would have X^p=−A, leaving B=0. This is a geometric version of the [marked residue-cluster obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/6c79873be9cba4f8f0e510eb8cb4150ceb777075/abstract-concepts/monic-residue-cluster-derivative-padding.md); the exceptional zero slot cannot fix higher moments.

## A Möbius return and a sharp cubic lift

On the normalized residue roots the Frobenius map is the projective transformation m(x)=−A−B/x. If an unramified extension of degree at most two contained the roots, m² would fix more than two points. So m² would be the identity in PGL₂(F_p). Its matrix [−A,−B;1,0] is nonscalar and has nonzero trace, which excludes projective order one or two in odd characteristic. This proves the extension lower bound.

For equality choose the integral normalized polynomial
```
f(X)=X^(p+1)+p^(e(p−1)) X^p−X+1.
```
Its residue map is m(x)=1−1/x, of projective order three. All residue roots lie in F_(p³), and all lift uniquely to the unramified cubic since f is squarefree modulo p. The original scaled roots are nonzero. Direct coefficient substitution gives
```
F(z)=1+p^(ep)(z−z^p)+p^(e(p+1))z^(p+1).
```
This equals 1 at every base input modulo p^a without being formally equal to it. After padding by zero roots so the nominal degree is divisible by p^a, the displayed degree-one coefficient gives derivative content of valuation exactly ep; hence the next short-shift comparison sees one scalar digit by the [trace-ideal toll](https://github.com/eliottcassidy2000/absolute-shtuka/blob/88d99e6ad949f528147d9f6f12bb1a14e2e62bba/sources/project11-colliding-product-trace-ideal-exact-shift-toll.md).

For this witness, when p≡1 mod3 there are two rational residue roots (the fixed points of m) and (p−1)/3 cubic packets. When p≡2 mod3 there are no rational roots and (p+1)/3 cubic packets. Thus the 24 nonzero roots at 23 consist of eight cubic Frobenius orbits, with no individually rational wing root. The extension is required to split the roots, not to define their polynomial. This complements the affine return of the [binomial Frobenius menu](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4afacfcf886902b8df4f6c4ea5b7b60434d91616/sources/project11-minimal-binomial-packet-local-frobenius-menu.md); here the full PGL₂ rather than an affine chart appears naturally at equality.

## Finite replay

```js
for(const p of [5,7,11,13,17,19,23,29,31]){
 const mod=x=>(x%p+p)%p,D=p+1;
 const mul=(a,b)=>{
   const w=Array(2*D-1).fill(0);
   for(let i=0;i<D;i++)for(let j=0;j<D;j++)w[i+j]=mod(w[i+j]+a[i]*b[j]);
   for(let k=w.length-1;k>=D;k--){
     w[k-D+1]=mod(w[k-D+1]+w[k]);w[k-D]=mod(w[k-D]-w[k]);
   }
   return w.slice(0,D);
 };
 function pow(n){
   let b=Array(D).fill(0),o=b.slice();b[1]=1;o[0]=1;
   for(;n;n=Math.floor(n/2)){if(n%2)o=mul(o,b);b=mul(b,b);}
   return o.join(',');
 }
 if(pow(p**3)!==pow(1)||pow(p**2)===pow(1))throw Error(p);
 const f=Array.from({length:p},(_,x)=>x).filter(x=>mod(x*x-x+1)===0).length;
 if(f!==(p%3===1?2:0))throw Error([p,f]);
}
```

## All cycle profiles at the minimum

For each nonzero A,B in F_p the reduction X^(p+1)+AX+B is realized by making the actual X^p coefficient −p^(e(p−1)) times an integral lift of A. The preceding computation applies unchanged. If m is split semisimple of projective order d, it has two fixed roots and all other cycles have length d; d ranges over divisors ≥3 of p−1. If it is nonsplit semisimple it has no fixed root and every cycle has length d; d ranges over divisors ≥3 of p+1. If it is nontrivial unipotent it has one fixed root and one p-cycle. A semisimple nonidentity power has the same projective fixed points, so there can be no intermediate-length cycles; a rational fixed point is exactly a fixed root, whereas nonrational projective fixed points are not roots of the Frobenius equation.

For a semisimple eigenvalue ratio r, the invariant A²/B is (r+1)²/r; r is in F_p^× in the split case and in the norm-one subgroup of F_(p²)^× in the nonsplit case. A ratio determines the invariant up to inversion, and the invariant is nonzero exactly when r≠−1. There is one repeated-eigenvalue invariant 4. Each invariant has p−1 pairs (A,B) with A,B nonzero, so a semisimple order d occurs for (p−1)φ(d)/2 pairs, and the unipotent order p occurs for p−1 pairs. The number of distinct profiles among the minimum-size witnesses is therefore τ(p−1)+τ(p+1)−3. These count all minimum-size Frobenius cycle profiles without requiring that the global integer polynomial be irreducible over Q.
