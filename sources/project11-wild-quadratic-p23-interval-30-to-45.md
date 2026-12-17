# Quadratic first-wild splitting at 23: between 30 and 45 roots

The [general rational-Frobenius bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4cf57807e9d6250f6f6a2caf953606997965dfa4/sources/project11-wild-quadratic-splitting-root-lower-bound.md) excludes fewer than 28 roots at 23. Here a finite quadratic-factor census excludes 28 and 29 as well. A separate explicit construction gives **45** roots, valid at every cluster depth. The minimum in [unramified cubic degree](https://github.com/eliottcassidy2000/absolute-shtuka/blob/03bf49d15ef564f1ad644aa0ca9df81ec512e813/sources/project11-first-wild-unramified-minimum-cubic-frobenius.md) remains 24. This is the fixed-product determinant comparison, not the terminal Witt witness.

## Exact exclusion of two sizes

After removing the powers of X coming from zero normalized residues and normalizing the nonzero coefficient at index p by a base-field dilation, the residue polynomial has the form F=X^(p+d)−P(X), with P monic of degree d. This normalization is possible since scaling X by c multiplies that coefficient by c^(−p)=c^(−1) in F_p. The Frobenius degree bound gives d≥5, while d is at most the total excess root count over p. At least 24 distinct nonzero residue roots are required by the derivative multiplicity bound. At rational sites x^p=x, so there are at most d+1 rational roots. For d=5 or 6, this forces at least **nine distinct irreducible quadratic factors** of F.

There are 253 monic irreducible quadratics over F_23. For every pair with product R, the allowable P are exactly S+R T, where S is X^(p+d) mod R and T is monic of degree d−4. Count each such P once per quadratic pair. A polynomial with k distinct quadratic factors is counted binom(k,2) times, even if some factors repeat in F. At d=5 the largest count is 21 (seven factors). At d=6 it is 36 (nine factors), attained only for
```
P=X^6+8X^5+20X^4+11X^3+10X²+20X+5.
```
Direct substitution at all 23 base points shows that this candidate has no rational root. Its 18 distinct sites are therefore too few. The count includes candidates with P(0)=0, which only makes the exclusion stronger.

```js
const p=23,M=x=>(x%p+p)%p,Q=[],sq=new Set(Array.from({length:p},(_,i)=>i*i%p));
for(let a=0;a<p;a++)for(let b=0;b<p;b++)if(!sq.has(M(a*a-4*b)))Q.push([b,a,1]);
for(const d of [5,6]){
 const pairs=[];
 for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){
  const R=Array(5).fill(0);
  for(let u=0;u<3;u++)for(let v=0;v<3;v++)R[u+v]=M(R[u+v]+Q[i][u]*Q[j][v]);
  let S=[1,0,0,0];
  for(let k=0;k<p+d;k++){const h=S[3];S=[M(-h*R[0]),M(S[0]-h*R[1]),M(S[1]-h*R[2]),M(S[2]-h*R[3])];}
  pairs.push([R,S]);
 }
 let max=0,hit=[];
 // Shard by the highest lower coefficient to keep the census small.
 for(let c=0;c<p;c++){
  const C=new Uint8Array(p**(d-1));
  for(const [R,S] of pairs){
   const u=M(c-R[3]);
   for(let v=0;v<(d===5?1:p);v++){
    const T=d===5?[u,1]:[v,u,1];let id=0;
    for(let i=d-2;i>=0;i--)
     id=id*p+M((S[i]??0)+T.reduce((z,t,j)=>z+t*(R[i-j]??0),0));
    max=Math.max(max,++C[id]);
   }
  }
  for(let i=0;i<C.length;i++)if(C[i]>=36)hit.push([c,i,C[i]]);
 }
 if(d===5&&(max!==21||hit.length))throw Error([d,max,hit]);
 if(d===6&&(max!==36||JSON.stringify(hit)!=='[[8,5736412,36]]'))throw Error([d,max,hit]);
}
const P=[5,20,10,11,20,8,1];
for(let x=0;x<p;x++)if(M(x**7-P.reduceRight((a,b)=>M(a*x+b),0))===0)throw Error(x);
```

## Explicit quadratic upper bound of 2p−1

For every odd p≥5, use the normalized integral polynomial
```
f(X)=X^(2p−1) + 2p^(e(p−1))(X^(2p−2)−1) − 2X^(p−1) − X + 2.
```
It reduces to `(X^(p−1)−1)(X^p+X−2)`. The first factor has the nonzero rational roots; the second is the trace-2 line in F_(p²). Each is separable and the only intersection is 1, because a rational input has trace 2x. The lifted polynomial has f(1)=0 exactly, so divide by X−1 and lift the now squarefree quotient in the unramified quadratic. This deals with the double site without requiring a ramified lift. All 2p−1 roots are nonzero. On scaling by p^e, the determinant is congruent to `1+2p^(ep)(z−z^p)` modulo p^(ep+1). The two nonleading high-index terms are invisible at that precision. Thus the same first-wild read is achieved with p−1 rational-line slots and p trace-line slots, counting the intersection twice. No claim that this upper bound is optimal.

The incidence count treats each quadratic orbit as a single indivisible address. This is the same distinction as the [rational-residue orbit padding](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b491913e9d53a82a43f4d46ebb31309edabd4bf2/sources/project11-first-wild-fixed-unramified-orbit-rational-residue-minima.md), except that the profitable addresses here are allowed to have nonrational normalized residues.
