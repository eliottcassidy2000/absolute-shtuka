# Exact first rank for every mixed clique at order 2q

Retain the rank and primitive trace of a split complex spectrum of order dividing 2q, for q an odd prime. Join two arrays only if their difference moves both CRT axes, as in the [first mixed-fiber census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/30bdda92abdfb7c3a62f2327dfdc6386b59c6418/sources/ramanujan_artin_binary_odd_exact_order_first_mixed_fibers.md). A mixed clique is k arrays in one fiber such that every pair is joined. For **every k≥2**, the first rank for a k-clique is
```
all spectra:       (k−1)q
exact order 2q:    (k−1)q+1.
```
Thus the first mixed triangles occur at ranks 2q and 2q+1 respectively. This measures a clique, not a largest fiber or the first non-star graph.

## Lower bound

Write d for the columnwise row-0 minus row-1 differences. In one primitive-trace fiber, d changes by one common constant across the q columns. Its parity is fixed by rank since q is odd; thus consecutive possible levels differ by 2. Mixed edges require different levels. A k-clique must therefore span a difference at least 2h with h=k−1. If the two extremes differ by 2a in each column, their array difference has rows (a+s_j,−a+s_j), where the integral s_j sum to zero. Its positive mass is sum_j max(a,|s_j|)≥qa, so the rank is at least qh. At equality a=h, each |s_j|≤h, and the two extreme arrays have no common mass. One lies wholly on binary row 0, hence lacks the 2-part of the order. The exact-order rank is therefore at least qh+1.

## Explicit cliques

For j=0,…,h use the excess vector d_j=2j−B coordinatewise. Construct its least-mass array by putting the positive part in row 0 and the negative part in row 1. Add equal copies to the two rows in column 1 until the rank is N. This preserves d_j. Convexity of sum |2j−B_i| and the two endpoint values ensure room, and parity ensures an integral number of copies.

* At N=qh use B=(h+1,h,h−1,h,…). At j=0 and h the least masses are both N.
* At N=qh+1 use B=(h+1,h,h,h,…). At j=0 the least mass is N, at h it is N−2. Every j≥1 thus has at least one added pair in the nonzero odd column 1, ensuring full order. At j=0 the spectrum lies wholly on row 1 and already uses column 1.

To see that every pair is mixed, two distinct j,j′ would have the same totals in an untouched column i only if j+j′=B_i. Columns 0 and 2 are untouched and have unequal B_i, so both equalities cannot hold. This separates both axes for every pair. The argument gives all clique sizes uniformly without enumerating the fiber.

```js
for(let q of [3,5,7,11])for(let h=1;h<=30;h++)for(let full of [0,1]){
 const B=Array(q).fill(h);B[0]++;if(!full)B[2]--;
 const N=q*h+full, A=[];
 for(let j=0;j<=h;j++){
  const d=B.map(b=>2*j-b),u=d.map(x=>Math.max(x,0)),v=d.map(x=>Math.max(-x,0));
  const c=(N-d.reduce((s,x)=>s+Math.abs(x),0))/2;
  if(c<0||!Number.isInteger(c))throw Error("rank");
  u[1]+=c;v[1]+=c;
  if(full&&(!v.some(Boolean)||!u.some((x,i)=>i>0&&(x+v[i])>0)))throw Error("order");
  A.push(u.map((x,i)=>x+v[i]).join(","));
 }
 if(new Set(A).size!==h+1)throw Error("unmixed pair");
}
```

This concerns the finite split complex trace model; no global shtuka reconstruction is inferred.
