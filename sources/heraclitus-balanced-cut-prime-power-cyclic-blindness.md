# Prime-power joint lift: how many digits escape all cyclic checks?

A prime-power extension of the [binary balanced-cut detector](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2c794f8b5277e2561d850e7cbe15b30c74c35e74/sources/heraclitus-balanced-cut-joint-lift-cyclic-invisibility.md) and the [free-action Sylow test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1946bfed2fdaf5a9ddd06cc375ef94e54c93e7ae/sources/balanced-cut-free-actions-sylow-detection.md). This is a particular permutation-equivariant thickening, not a claim that scaling the rows of the original cut board gives the same lattice at every precision.

Let R=Z/p^k, A be the sum-zero integer lattice on N named slots, E the sum-zero R-vectors and K=Ann_R(N). Reduce A to Q=E/(K·1); for p=2, k=1, N even this is the binary cut quotient. Let G act by permutations. Let h be the gcd of its orbit lengths and h_u the gcd of the cycle lengths of u∈G. Define
```
a = min(k, v_p(h)),       b = min(k, v_p(N)),
c = min(k, k-b+v_p(N/h)), e = a+c-k,
δ = v_p(h) − max_{u∈G} v_p(h_u).
```

**The subgroup of the joint lift obstruction that is invisible to every cyclic restriction is cyclic of order p^w, where**
```
w = min(e, max(0, c+δ−k)).
```
In particular it can hide all k digits, and the exact minimum for this among abelian permutation groups is 2p^(2k) slots.

## Derivation

For a fixed quotient class with representative x, every u x−x is a constant in K. These constants form a homomorphism G→K and any nonzero value is detected by the corresponding cyclic restriction, because a fixed integral lift would have constant difference zero. So only the orbit-constant sector can contribute to invisibility.

With group orbit sizes n_i and orbit constants b_i, put S=∑(n_i/h)b_i in R. The residue condition is hS=0. A lift exists iff S=0 after a common shift by K: if shifted S is zero one corrects the integer representatives by multiples of p^k using Bézout; the converse follows by normalizing the integer sum equation by h before reducing it. Every S annihilated by h occurs because gcd(n_i/h)=1. The joint obstruction in this sector is thus Ann_R(h)/((N/h)K), namely p^(k−a)R/p^cR. This quotient is cyclic of order p^e.

The cyclic restriction to u replaces S by (h/h_u)S, and the allowed shift ideal by (h/h_u)p^cR. For S in the joint group, this check vanishes exactly when
```
v_p(S) ≥ min(c, k−v_p(h/h_u)),
```
using v_p(0)=∞ and regarding nonpositive right sides as automatic. The strongest test is the one with smallest multiplier valuation, namely δ. Counting the surviving ideal levels gives w. Thus it is the best available cyclic order rather than an average over operators that controls what can be recovered.

## Sharp abelian slot count for hiding full precision

If w=k, then a=c=k and δ≥k. In particular v_p(N/h)≥k and v_p(h)≥k, so p^(2k) divides N. The only candidate N strictly below 2p^(2k) is therefore N=p^(2k). It forces v_p(h)=k and every h_u prime to p. Each p-element must then fix a slot. In an abelian group the point stabilizers of its Sylow p-subgroup P are constant across each full G-orbit. Each has index at least p^k in P: the p-part of the full orbit length is the index of the P-stabilizer in P. There are at most p^k G-orbits, as each has size at least p^k. The union of at most p^k subgroups of size at most |P|/p^k cannot cover P: a single one is proper, and with more than one the identity is counted repeatedly. Contradiction.

For equality take the additive group (F_p)^(k+1) acting on  p^k copies of itself by translation. Here v_p(h)=k+1, each nonidentity element has cycles of length p, and N/h=p^k. Thus a=c=e=δ=k and N=p^(2k+1). This realizes the minimum when p=2. For every p, a second construction uses the additive group of F_(p^k)^2 and the coset sets of its one-dimensional F_(p^k)-subspaces. Take one orbit for every line, then repeat any lines until there are 2p^k orbits. Every element lies on a line and fixes that corresponding orbit. Every orbit has size p^k, so v_p(h)=k and max_u v_p(h_u)=0. Since N/h=2p^k, the formula has w=k (also for p=2). The total number of slots is exactly 2p^(2k). The lower bound just proved is for abelian actions; there is no broader optimality claim.

## Replay and scope

This short replay checks the residue ideals and all valuation regimes in 2,128 finite parameter cases. Units may be normalized away in these ideal tests. The constructions and minimum are proved above, not inferred from the sample.

```js
let tested=0;function vp(n,p){let a=0;while(n%p===0){a++;n/=p;}return a;}
const mod=(n,m)=>(n%m+m)%m;
for(const p of [2,3,5,7])for(let k=1;k<=5;k++){
 const m=p**k;if(m>2000)continue;
 for(let H=0;H<=k+2;H++)for(let T=0;T<=k+2;T++)for(let U=0;U<=H;U++){
  const h=p**H,t=p**T,d=p**(H-U),N=h*t;
  const a=Math.min(k,H),b=Math.min(k,H+T),c=Math.min(k,k-b+T),E=c-k+a,delta=H-U;
  const own=mod(t*(m/p**b),m), step=own===0?m:own, cy=mod(d*step,m), cyc=cy===0?m:cy;
  let total=0,blind=0;
  for(let s=0;s<step;s++)if(mod(h*s,m)===0){total++;if(mod(d*s,cyc)===0)blind++;}
  if(total!==p**E||blind!==p**Math.min(E,Math.max(0,c+delta-k)))throw Error([p,k,H,T,U,total,blind,E,c]);
  tested++;
 }
}
return tested;
```

For example modulo 4, 32 named slots can hide a cyclic obstruction of order four from every individual test. This is finite marked integral comparison, not arithmetic Frobenius or an absolute-shtuka existence claim.
