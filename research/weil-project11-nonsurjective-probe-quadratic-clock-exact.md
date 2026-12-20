# Exact nonsurjective probe costs in three tame quadratic fields

The [single-probe mechanical formula](https://github.com/eliottcassidy2000/math/blob/fc4d7e54a8108213d64a3a18538c8b9afd170878/research/weil-project11-tame-single-probe-christoffel-cutoff.md) needs surjectivity to realize a formal polynomial as a pullback. Here one lane retracts F_(p²) onto F_p, p odd, under full Frobenius and the only read is h(y)=y^(p−1). The exact degrees for p=3,5,7 are respectively **6,20,40**, with **1,3,9** optimal pulled-back Boolean functions. These counts concern functions, not the number of ways to assign the nonzero source fibers to target labels.

| p | Degree lower bound if one ignores the image restriction | Exact point degree | Coordinate trace degree |
| ---: | ---: | ---: | ---: |
| 3 | 4 | 6 | 6 |
| 5 | 12 | 20 | 20 |
| 7 | 24 | 40 | 42 |

For p=7, the optimal invariant read can be strictly cheaper than applying h to a normalized trace. For example a minimizing polynomial over F7 is
```
3x^8+2x^12+2x^16+4x^24+4x^32+2x^36+5x^40 .
```
Its values are 0 or 1, it is constant on full Frobenius orbits, and it agrees with h on F7. Hence it is realized by a pinned invariant retraction, choosing 0 or 1 on each unpinned source orbit.

## Complete enumeration without polynomial fitting

There are (p²−p)/2 unpinned conjugate pairs. The Boolean read can choose 0 or 1 independently on each pair and is fixed on all p target points. For Boolean function f on F_Q, the coefficient of X^j, 1≤j≤Q−1, is −∑_a f(a)a^(Q−1−j); proof: expand the point indicators 1−(X−a)^(Q−1) in characteristic p. At exponent zero use a^0=1. Each conjugate pair contributes a vector over F_p. A Gray walk adds or subtracts exactly one vector per assignment and the first nonzero moment gives the degree.

```js
const run=function(p){
 const Q=p*p,add=(x,y)=>(x%p+y%p)%p+p*(((x/p|0)+(y/p|0))%p);
 let k=2;while([...Array(p).keys()].some(x=>x*x%p===k))k++;
 const mul=(x,y)=>{let a=x%p,b=x/p|0,c=y%p,d=y/p|0;return (a*c+k*b*d)%p+p*((a*d+b*c)%p)};
 const W=Array.from({length:Q},(_,a)=>{let s=[1];for(let d=1;d<Q;d++)s[d]=mul(s[d-1],a);return s});
 const fixed=Array.from({length:p-1},(_,i)=>i+1), orb=[];
 for(let x=p;x<Q;x++)if(x<W[x][p])orb.push([x,W[x][p]]);
 function vec(A){return Array.from({length:Q-1},(_,j)=>A.reduce((s,a)=>add(s,W[a][j]),0));}
 let Z=vec(fixed),B=orb.map(vec),best=Q,w=null,count=0,top=1<<orb.length;
 if(B.some(x=>x.some(y=>y>=p)))throw Error("Fp");
 for(let i=0;i<top;i++){
  if(i){let bit=i&-i,j=31-Math.clz32(bit),g=i^(i>>1),s=(g&bit)?1:-1,K=B[j];for(let t=0;t<Q-1;t++){let a=Z[t]+s*K[t];if(a<0)a+=p;else if(a>=p)a-=p;Z[t]=a;}}
  let j=0;while(j<Q-1&&!Z[j])j++;
  let d=Q-1-j;
  if(d<best){best=d;count=0;w={gray:i^(i>>1),support:[],counts:0};for(let e=1;e<Q;e++)if(Z[Q-1-e])w.support.push([e,p-Z[Q-1-e]]);}
  if(d===best)count++;
 }
 return {p,Q,k,best,count,w,orbits:orb.length}
};
for(const [p,want,count] of [[3,6,1],[5,20,3],[7,40,9]]){
 const a=run(p);
 if(a.best!==want||a.count!==count)throw Error("degree or count");
}
```

This is a finite image obstruction. It differs from the [full-register support collision](https://github.com/eliottcassidy2000/abstract-structures/blob/2295cc91317ca22526c3c66f060147fe324c6e62/abstract-concepts/witt-tame-f8-named-fiber-staircase.md), since here a single read is too constrained even before trying to couple it to another. It neither classifies all odd primes nor implies integral descent.
