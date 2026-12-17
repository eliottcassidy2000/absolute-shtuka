# Paley half-support, class number, and the critical value at zero

This extends the [415-root census at 23](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b847f9fb5db2b79f101df31326e857393adf3375/sources/project11-fully-split-wild-determinant-minimum-at-twenty-three.md), the [antiderivative chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/238a0d6f021c3064739e59275ea70f74818739dc/sources/project11-hole-flow-antiderivative-and-root-budget.md), and [Littlewood's origin-change law](https://github.com/eliottcassidy2000/math/blob/c67a06f2779723d6752cd580b5dffabe2154b265/research/littlewood-wild-packet-origin-budget-spectrum.md). The model is the first-wild fully split comparison against constant base transcript, with all powered base residues. Nothing here reaches the terminal witness.

## Exact half-support Paley budget

Let p≥5, k=(p−1)/2, and require that the holes are one multiplicative coset of the squares: H={x:x^k=a}, a=±1. The chart at half support forces G=g[(x^k−a)^2−1], g≠0. For any occupied u, u^k=−a and G′(u)=−2g/u. This is nonzero everywhere on the occupied coset. Inversion preserves that coset and multiplication by −2g sends it to either quadratic coset. Hence the least packet budget W is the smaller of the sums of the ordinary positive representatives of the two cosets. Every minimum requires one spare because the common hole charge is −g. Nonminimal populations can add multiples of p but cannot lower the budget. The [named-pair lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0802cd372ce2f7a92ed0cedbbbaf528c7e8209ec/sources/project11-split-wild-collision-two-digit-criterion-eleven-thirteen.md) applies at every cluster depth.

If p≡1 mod 4, each coset pairs u with p−u, so W=p(p−1)/4. If p≡3 mod 4, the [weighted form of Dirichlet's class-number formula](https://arxiv.org/pdf/1008.4766#page=1) makes the difference of the nonsquare and square sums equal to p h(−p). Thus W=p((p−1)/4−h(−p)/2) and the exact root count is pW+1. This is the count for the prescribed coset, not all supports.

At 23 the two budgets are 92 and 161, so a Paley-coset support needs at least 2,117 roots, not 415. At 29 the budget is 203 and the root count 5,888. At 163, the class-number-one discount is exactly 163/2 packets from the midpoint 13,203/2. As a tournament interpretation for p≡3 mod 4, label Paley(p) on the cyclic order 0,…,p−1 and take positive lifts of outgoing increments. Their sum is the cheap budget; the converse gives the expensive one. Dividing by p counts the outgoing increment classes' total wrap events grouped across all translated edges, per p vertices. This statistic uses the additive cyclic labeling, not an arbitrary linear labeling of an unmarked tournament.

## When zero cannot move

Any valid half-support chart is G=g[B(x)^2−B(0)^2], with B the hole polynomial. Here λ=−gB(0)^2 is nonzero. If W≡0 mod p, G′(0)=0, so the completed field has an exceptional critical point at 0 of height 0, while its k other critical points (the holes) have height λ. Moving zero to any a≠0 puts the old zero into the new hole set. Since k≥2, at least one old hole of value λ remains as well. Their translated charges differ, so *every nontrivial reanchoring fails the higher moment test*. This applies to either Paley coset, since k≥2 and G′(0)=0 there. The old zero is not a spare that an origin change can remove.

Conversely when W≠0 mod p, completion has v(0)=p−(W mod p)>0 and no exceptional critical point. Every origin passes the higher moments. Any old hole as origin removes the spare at completed mass T=W+v(0), increasing support by one. This dichotomy concerns least representative inventories, as in Littlewood's origin law.

## Reflection pair budget, one support site above half

Let H=−H, |H|=(p−3)/2. Then p≡3 mod 4 and B² is even. Write G=B²(gx²+bx+c)−B(0)^2c, where g≠0, b=−W/B(0)^2 and c=0 exactly when there is no spare. On every occupied pair ±u, the population sum modulo p is r_u=b(xB²)′(u), independent of g and c. A positive pair sum is at least its least residue [r_u] if that residue is ≥2, and at least [r_u]+p otherwise. Sum these lower bounds before searching either of the other two coefficients. In particular when W≡0 mod p, B² gives an even G, so all paired populations are opposite and their least budget is exactly p·|U|/2 whenever the support is valid.

Exhausting this one-above-half reflection chart gives exact least budgets (no spare, with spare): (9,6) at 7, (20,17) at 11, (48,42) at 19, (62,56) at 23, (110,77) at 31. These are for precisely that support sector. An independent restriction of the [23 census code](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3c9a916c205a0f885e1745421835a61694e533c3/research/split-wild-prime23-two-chart-certificate.js) to masks invariant under u↔−u found zero inventories at every budget ≤20; that excludes reflection-symmetric supports for both the 415 and 460 root examples. To apply the mask filter in that code, after each mask loop begins reject it if bit u−1 differs from bit p−u−1 for any u=1,…,(p−1)/2.

### Replay of the one-above-half chart

```js
function threshold(p){
 const k=(p-3)/2,s=p-1-k,n=(p-1)/2,R=Array.from({length:n},(_,i)=>i+1),M=a=>(a%p+p)%p;
 let best=[Infinity,Infinity,Infinity],w=[null,null,null]; // any, no-spare, requires-spare
 for(let mask=1;mask<2**n;mask++){
  const H=R.filter((_,i)=>mask>>i&1);if(H.length!==k/2)continue;
  const U=R.filter((_,i)=>!(mask>>i&1));
  const X=[],Y=[],Z=[];
  for(const u of U){
   let b=1,d=0;for(const h of H){d=M(d*(u*u-h*h)+2*u*b);b=M(b*(u*u-h*h));}
   const r=M(2*b*d);X.push(r);Y.push(M(b*b+u*r));Z.push(M(2*u*b*b+u*u*r));
  }
  let B0=1;for(const h of H)B0=M(-h*h*B0);
  for(let b=0;b<p;b++){
   let floor=0;const V=Y.map(y=>b*y%p);for(const t of V)floor+=t<2?t+p:t;
   if(floor>Math.max(best[1],best[2]))continue;
   for(let g=1;g<p;g++)for(let c=0;c<p;c++){
    const bkt=c===0?1:2;if(floor>=best[bkt])continue;
    let W=0,A=[];
    for(let i=0;i<U.length;i++){
     const t=M(g*Z[i]+c*X[i]),v=(V[i]+t)%p,z=M(V[i]-t);
     if(!v||!z){W=Infinity;break;}W+=v+z;A.push([U[i],v,z]);
    }
    if(W<best[bkt]){if(M(W+b*B0*B0))throw Error("budget");best[bkt]=W;w[bkt]={H,b,g,c,W,A};}
   }
  }
 }
 return {min:best.slice(1),w:w.slice(1)};
}
console.log([7,11,19,23,31].map(p=>[p,threshold(p).min]));
```

### Three older proof moves

- [Golay centroid linear stabilizer](https://github.com/eliottcassidy2000/math/blob/99bf424dd5b0107273824beba774caa3f24cccf2/05-knowledge/results/hadamard_golay_centroid_full_linear_stabilizer_20261212.md) explains why square multipliers preserve the difference coset at 23 and why reflection exchanges the two orientations. The new budget uses that same marked coset, not the 89-cell cardinality.
- [Signed LRC and cyclic homometry](https://github.com/eliottcassidy2000/math/blob/99bf424dd5b0107273824beba774caa3f24cccf2/01-canon/theorems/THM-415-signed-lrc-prime-orbit-full-via-homometry.md) selects one sign from each pair and keeps track of where the signs can be forgotten. At p≡3 mod 4 the quadratic cosets are precisely two opposite half-systems, whose marked lift costs differ, even though reflection preserves folded differences.
- [Guarded Collatz affine words](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/collatz_guards_20260921_synthesis.md) distinguish a residue address from the integer carry. The transfer here is explicit: the pair-sum residue 0 costs p, not 0, and an extra zero at the origin can break the common charge when the origin moves.
