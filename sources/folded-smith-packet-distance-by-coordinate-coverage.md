# The exact error distance of folded CRT spectrum packets

The [two-fold rank/width result](https://github.com/eliottcassidy2000/math/blob/b49d9d3895a66ff51850ef7f52ed056cb939b493/research/two-cyclic-smith-packets-exact-rank-width.md) and the [CRT checkerboard theorem](https://github.com/eliottcassidy2000/math/blob/a61a4a8afaeabb07b3a85ec4a95e1f0f23471be9/research/ramanujan_folded_smith_packets_crt_cube_rank_width.md) treat noiseless folds. For a full period of CRT exponents, an arbitrary bank has an exact distance determined by which groups of coordinates are covered by independent packet names.

Let a_1,…,a_d>1 be pairwise coprime and P=∏a_i. A rank-n spectrum is a multiset in a single fixed complete interval of P consecutive integers, identified by CRT with a multiset on the product of the d axes. A fold retaining axes J is its histogram on J (equivalently, reduced modulo ∏_(i in J)a_i). Each named packet contains one or more such folds and counts once as a report. Use b>n for the exact radix model; equivalence to a histogram is as in the two-fold theorem. The theorem in fact holds for arbitrary finite coordinate alphabets of size at least two, including binary alphabets.

Put k=min(d,1+floor(log_2 n)). For a set S of axes, let C(S) be the set of packet names that include **at least one fold keeping all of S**. Merely taking the union of the axes across a packet's separate folds is not sufficient. Then
```
distance(rank n) = min_(|S|=k) |C(S)|.
```
More strongly, every disagreement set contains at least one C(S) for |S|=k, and every such C(S) is the *exact* disagreement set of a pair of rank-n spectra.

## Proof: a lower mass bound and equality on a box

Let f be the signed difference of two distinct spectra. It is integer, has total sum zero, and has positive mass at most n. If all marginals on at most q axes vanish, a nonzero f has absolute mass at least 2^(q+1). For q=0 this is the trivial zero-sum bound. Otherwise choose an axis with at least two values in its support (a nonzero, zero-sum array is not supported at a single point) and slice on that axis. Every slice has zero marginals on at most q−1 axes: these are slices of marginals of f on the corresponding axes together with the sliced one. Apply induction to each nonzero slice; there are at least two. This proves the bound and uses integrality in its base case.

For k<d, if all k-axis marginals vanished, all smaller ones would vanish as well, and the mass bound would give positive mass ≥2^k>n. Thus there is a nonzero marginal on some S of size k; for k=d the full marginal is f itself. Every packet in C(S) disagrees, since it can compute that marginal by summation.

For the converse fix S and use two distinct values on every axis of S, keeping other axes constant. Put an alternating ±1 box on those axes. Its positive mass is 2^(k−1)≤n. Any fold missing an axis of S cancels identically; any retaining all of S sees the box itself, with the fixed additional coordinates if applicable. Pad the two sides with common points to rank n. The differing names are exactly C(S), proving the distance and the stronger statement.

## Faults reduce exactly to a covering condition

With e whole-packet errors and a fixed set Z of known erased names, unique reconstruction for every report holds iff |C(S)∖Z|>2e for every k-set. With any s erasures it holds iff |C(S)|≥2e+s+1 for each k-set. More generally, for a downward-closed family of allowed error sets, it holds iff no C(S)∖Z splits into two allowed sets. One direction charges each disagreeing coordinate to a candidate that differs from the report. The other direction uses the box giving exactly C(S), and constructs a report by choosing one or the other box value on the two sets.

In particular, with one size-j fold per packet the exact design problem is a covering design: every k-set must lie in at least 2e+s+1 packet blocks. If j≥k, simple incidence gives at least ceil[(2e+s+1) binom(d,k)/binom(j,k)] packets. Grouping folds by a common failure mode counts independent packet names rather than the number of repeated covers.

For the d folds dropping one different axis apiece the distance is exactly d−k. Four such folds correct one error at rank one (distance three), tolerate one erasure but no arbitrary error at rank two or three (distance two), and require all packets at ranks four through seven (distance one). At rank eight there is an undetectable checkerboard. A shorter interval can improve the distance because the box can wrap outside it: the formula remains a lower bound there, not necessarily equality. At width P or larger, shifts by P already collide at rank one.

## Replay and history

The replay exhausts nine small binary banks/ranks, with both compound packets and repeated separately named packets. The largest checks use 3,876 spectra.

```js
function audit(d,n,bank) {
 const V=1<<d, table=[],k=Math.min(d,1+Math.floor(Math.log2(n)));
 const pc=s=>s.toString(2).replace(/0/g,"").length;
 let want=Infinity;
 for(let s=1;s<V;s++)if(pc(s)===k)
  want=Math.min(want,bank.filter(P=>P.some(j=>(j&s)===s)).length);
 const L=[];
 function gen(lo){
  if(L.length===n){
   table.push(bank.map(P=>P.map(j=>{
    const a=new Uint16Array(V);for(const x of L)a[x&j]++;
    return [...a].join(",");
   }).join("|")));return;
  }
  for(let j=lo;j<V;j++){L.push(j);gen(j);L.pop();}
 }
 gen(0);let got=Infinity;
 for(let a=0;a<table.length;a++)for(let b=0;b<a;b++)
  got=Math.min(got,table[a].filter((x,i)=>x!==table[b][i]).length);
 if(got!==want)throw Error([d,n,got,want]);
 return [d,n,table.length,got];
}
const F=[[14],[13],[11],[7]],G=[[14,13],[11],[7],[3],[3]];
const out=[audit(4,1,F),audit(4,2,F),audit(4,3,F),audit(4,4,F),
 audit(4,2,G),audit(4,4,G),audit(3,1,[[3],[5],[6]]),
 audit(3,2,[[3],[5],[6]]),audit(3,4,[[3],[5],[6]])];
console.log(out);
```

- [Closed continued-fraction face words](https://github.com/eliottcassidy2000/math/blob/d434f55f30b02e994b9f59c6612f16a5bbcc4056/01-canon/theorems/THM-846-closed-cf-lift-face-kernels.md) distinguish coupled endpoint faces from their bare marginals. Here computing a marginal on S requires one joint fold, not several smaller folds that name all the axes separately.
- [Three-sorted metagraph incidence](https://github.com/eliottcassidy2000/math/blob/d434f55f30b02e994b9f59c6612f16a5bbcc4056/01-canon/theorems/THM-796-three-sorted-recursive-tiling-line-node-incidence.md) keeps the rooted tiling cube before taking converse or line quotients. Its named axes are suitable for the product argument whenever actual histogram reads are supplied. This is not a claim that unrooted tournament isomorphism classes form that product.
- [Labeled binder observation](https://github.com/eliottcassidy2000/math/blob/d434f55f30b02e994b9f59c6612f16a5bbcc4056/01-canon/theorems/THM-4379-lrc14-sixteen-step-labeled-binder-observability-and-phase-decoder.md) keeps the complete labeled record that fixes its horizon. Here retaining packet names, even when their values duplicate, is precisely what makes multiple redundant blocks tolerate independent loss.

This is recovery of an exponent spectrum in a supplied observation model, not recovery of the marked order, a bound on the actual Lean quotient, or prime occurrence.
