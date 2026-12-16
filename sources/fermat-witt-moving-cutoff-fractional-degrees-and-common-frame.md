# Moving Witt clocks: coefficient model, exact compression image, and a common-frame obstruction

This extends the [renormalized moving cutoff](https://github.com/eliottcassidy2000/math/blob/406ab9e46159bfd6916bab3a6542228e347463bd/research/rh-witt-moving-cutoff-renormalized-integral-clocks.md) and the [exact finite ghost images](https://github.com/eliottcassidy2000/math/blob/d1d33e09f17fadc0f933b26aeb62b05fb79a9a95/research/rh-witt-precision-images-and-divided-ghost-obstructions.md). It gives a direct marked coefficient model rather than choosing an Artin–Hasse basis. We distinguish the norm-like operator below from classical big-Witt Frobenius; the comparison is a finite algebraic shadow, not an absolute shtuka or an analytic height estimate.

## 1. The limit carries literal fractional degrees

Fix p and d>0 an integer. At precision k keep degree D_k=d p^k and let K_k(D_k) be the unit series with vanishing logarithmic derivative t f'/f mod p^k. Its coefficient at i obeys i f_i=0. Reduce coefficients from k+1 to k and undo t↦t^p, as in the pinned source. Mark raw index i at stage k by the normalized degree q=i/p^k. Then the limit consists exactly of
```
G_p(d) = {1 + sum a_q T^q : 0<q≤d, q∈Z[1/p], a_q∈p^max(0,−v_p(q)) Z_p}.
```
The coefficient divisibility comes from v_p(i)=k+v_p(q). Every such compatible bank has finite support modulo p^k on any bounded degree interval, since a nonzero coefficient needs denominator at most p^(k−1). This proves convergence of multiplication and geometric inversion (each finite reduction is positively graded and truncated). Degree-zero is fixed at one. In particular the limit is not an ordinary power series in the shared normalized degree: 1+p T^(1/p) already occurs.

## 2. The divided observer has an exact image

Let V_p substitute T↦T^p, then truncate at d. Its image consists of the same banks with the stronger bound v_p(a_q)≥max(0,1−v_p(q)); iterating r times uses max(0,r−v_p(q)). A missing coefficient can be filled by zero outside the inverse cutoff, so these are exact image statements.

Write ∂=T d/dT and define L(f)=(∂f/f) mod p on the normalized degrees. Although ∂f may have arbitrarily dense support in the residue picture, the inverse of f mod p has only integer degrees, so each coefficient is a finite sum. L is additive and its kernel is exactly im(V_p): after multiplying by f, vanishing is just q a_q=0 mod p. On fractional degrees the image is completely free. On integer degrees it consists precisely of the banks with g_(pn)=g_n whenever pn≤d. Indeed the ordinary reduction f₀ of f is supported on integer degrees. The integral part of L is its usual logarithmic ghost; the [standard big-Witt product](https://math.mit.edu/~larsh/papers/s03/wittsurvey.pdf) gives g_n=Σ_(i|n) i b_i^(n/i) for f₀=∏(1−b_iT^i)^−1. Fermat gives g_(pn)=g_n, and the coordinates with p∤n can be programmed successively since n is a unit. Independently the fractional coefficients of ∂f mod p can be assigned freely, dividing the normalized coefficient by the unit numerator of q; multiplying by f₀^−1 is an invertible integer-degree triangular transport of those fractional readings.

Thus the compression cokernel is a product of F_p registers, one per positive fractional degree ≤d and one per integer 1≤n≤d prime to p. A count of cyclic orders would not recover these literal labels. The same translation model also gives ker(V_p): support in (d/p,d].

## 3. A natural lift loses the common integer-degree frame after a sharp digit delay

For full coefficient banks (all finite cutoffs), define the power-rescale map S_p(f)=f(T^(1/p))^p. To produce its output through degree d one needs input through degree pd. It preserves the bank: if H=f(T^(1/p)), then ∂(H^p)=H^(p−1)(∂f)(T^(1/p)) is integral. Both compositions with V_p (on full banks) give the p-th power operation. These identities describe this particular norm-like choice, not an identification with classical Witt Frobenius.

For an input with only integer powers, S_p(f) is supported on integer powers modulo p^k **iff** the coefficients of f at indices not divisible by p are all zero mod p^(k−1). To see the exact failure digit, decompose f(U)=g(U^p)+h(U), where h has only off-grid terms. If h≠0 let λ be its smallest coefficient valuation. The off-grid part of f(U)^p is divisible by p^(λ+1), and its first nonzero digit is exactly there:
- If λ≥1, expand by the binomial theorem. Modulo p^(λ+2) the only off-grid term that can survive is p g(U^p)^(p−1)h. The apparent exception p=2,λ=1, h², is supported on the integer output grid at that precision by binary Frobenius.
- If λ=0, take the least index i off the grid with a unit h_i. In degree i mod p² all mixed terms involving only earlier off-grid coefficients vanish, since they contain a factor p from the multinomial and a second p from one of those off-grid coefficients. Pure p-th powers never contribute at an off-grid index. The term p h_i, from the constant term of g and this least index, has valuation exactly 1.

This argument also proves the criterion at a finite degree cutoff by restricting inputs to indices ≤pd. For example S₂(1+T)=1+2T^(1/2)+T: the integer-degree chart survives modulo 2 and fails at the next digit.

For distinct primes p,ℓ, the only literally shared exponent labels are Z[1/p]∩Z[1/ℓ]=Z. If one insists on an all-precision common frame using only these shared labels, any S_p-stable subgroup in it is trivial. Indeed staying in integer degrees in one step forces f(T)=g(T^p); the output g(T)^p belongs to the p-grid only if g itself does, by the first nonmultiple-of-p coefficient in characteristic zero. Repeating forces support on multiples of every p^r. The point is an obstruction to **this shared-address frame and this lift**, not to gluing different charts by a richer comparison or to the existence of absolute shtukas.

## Exact finite checks

The replay exhausts small full normalized image banks, then compares all digits of 1+Σ_(i=1)^4 a_i U^i with 0≤a_i≤4 at p=2,3,5 against the failure criterion.
```javascript
function kernel(p,k,d){
 const D=d*p**k,P=p**k,a=new Array(D+1).fill(0),L=[];
 function visit(i){if(i>D){L.push(a.join(','));return;}
   let x=i,v=0;while(x%p===0){x/=p;v++;}
   const step=p**Math.max(0,k-v);
   for(let u=0;u<P;u+=step){a[i]=u;visit(i+1);}
 }
 visit(1);return L;
}
for(const [p,k,d] of [[2,1,1],[2,1,2],[2,2,1],[2,2,2],[3,1,1],[3,1,2]]){
 const base=kernel(p,k,d),next=kernel(p,k+1,d),N=d*p**k,P=p**k;
 const img=new Set(next.map(s=>{
   const a=s.split(',').map(Number),b=[];
   for(let j=0;j<=N;j++)b.push(a[p*j]%P);
   if(a.some((x,j)=>j%p!==0 && x%P!==0))throw Error('wrong support');
   return b.join(',');
 }));
 if(img.size!==base.length||base.some(s=>!img.has(s)))throw Error('wrong image');
}
function power(a,p){
 let b=[1n];for(let k=0;k<p;k++){const r=Array(b.length+a.length-1).fill(0n);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];b=r;}
 return b;
}
let read=0;
for(const p of [2,3,5])for(let j=0;j<625;j++){
  let z=j, f=[1n];for(let i=0;i<4;i++){f.push(BigInt(z%5));z=z/5|0;}
  const F=power(f,p),P=BigInt(p);
  for(let k=1;k<=4;k++){
   const a=f.every((v,i)=>!(i%p)||v%P**BigInt(k-1)===0n);
   const b=F.every((v,i)=>!(i%p)||v%P**BigInt(k)===0n);
   if(a!==b)throw Error('first departure');++read;
  }
}
console.log(read);
```
