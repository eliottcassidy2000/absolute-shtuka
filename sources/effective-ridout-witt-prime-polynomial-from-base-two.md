# Witt carry polynomials are exact from base two at every depth

The [eventual all-prime carry polynomial](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a082312e6fd6b499e675de6b297087d7965c07f3/sources/effective-ridout-all-depth-eventual-prime-polynomial-and-exact-gate.md) allows interpolation once affine domain bounds stabilize. In fact no initial exceptions need to be separated: **for every integer base p≥2, every entry of every reachable carry-transfer matrix is a single polynomial in p.** Consequently the count with m slots of weights 1,p,…,p^r, fixed total e p^r, and any separate strict integer slot cutoffs ν_i p^r, is a single rational polynomial from base two, of degree at most m r(r+1)/2−r. In particular two slots need exactly r²+1 sample bases to interpolate in the worst permitted degree, and one may use the consecutive bases 2 through r²+2. This is a statement about the counting step, not an assertion of geometric descent or of this same polynomiality for arbitrary oblique cuts.

## First cancellation: the slot polynomial already knows the empty bands

At stage j a slot contributes a sum U of j independent digits in [0,p−1]. Its incoming internal carry x satisfies x≤max(0,j−2). At the first stage x=0. After stage j the next carry x' is at most j−1: for j≥2 the numerator before division is at most j(p−1)+(j−2)<jp. Given outgoing x' and output digit a∈[0,p−1], the required sum is U=px'+a−x.

The exact digit-sum multiplicity is the ordinary inclusion-exclusion formula with summand (−1)^i binom(j,i) binom(U−ip+j−1,j−1), used only for U−ip≥0. If i>x', then U−ip≤−1 for every base and this term is always absent. If i≤x', then U−ip≥−x≥−max(0,j−2). Whenever this number is negative, the **polynomial** binomial vanishes anyway: its top lies between 0 and j−2. Thus on the entire output digit interval the multiplicity is the polynomial
```
S_j(a,p;x,x') =
  Σ_(0≤i≤x') (−1)^i binom(j,i)
       binom((x'−i)p+a−x+j−1, j−1).
```
It has joint degree at most j−1 in (a,p). No lower bounds on a remain. Extending the binomial without first discarding i>x' would in general be wrong.

## Second cancellation: the cross carry has its own strip of zeros

Let z,z' be the incoming and outgoing cross carries; they lie between 0 and m−1. The m output digits must sum to pz'−z. Enforce their upper bounds by inclusion-exclusion: for a failed upper bound in a subset J translate a_i by p. The resulting weak-composition total is
```
N = p(z'−|J|)−z.
```
If |J|>z', this is always negative; discard that choice outright. Otherwise N≥−(m−1), so a negative N again falls in a strip where the polynomial form of the moment sum vanishes. To see this expand the product of the translated S_j in the basis ∏ binom(a_i,b_i), with polynomial coefficients in p. For N≥0 its moment sum is binom(N+m−1,Σ b_i+m−1). For −(m−1)≤N<0 its top is between 0 and m−2, so the same polynomial is zero, as required. Each basis coefficient has p-degree at most m(j−1)−Σ b_i, so every term has degree at most mj−1.

Both cancellations work at every p≥2, with no change in the index sets. Multiply the stage matrices from j=1 to r and apply the same terminal coarse-count weights as in the [pinned count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3122bdeaac69a30b5a88fbeadbe751a075e978d2/sources/effective-ridout-witt-carry-exact-dimension-gate.md); these weights are independent of the base by the strict integer slot cutoff. The degree bound is Σ(mj−1).

## Independent integer replay

Use the functions choose and carryBank from the pinned count. The test interpolates each *named terminal bank entry* at larger bases, then extrapolates back to base two. It checks 6,000 states across two through nine weights, not just aggregated totals. Since no theorem claims a smaller bound than base two, no exceptional-base treatment is needed for a root-bound all-prime decision.

```js
function diffs(xs){let z=[];xs=xs.slice();while(xs.length){z.push(xs[0]);for(let i=0;i+1<xs.length;i++)xs[i]=xs[i+1]-xs[i];xs.pop();}return z;}
function bchoose(j,k){return j>=0?choose(BigInt(j),k):(-1n)**BigInt(k)*choose(BigInt(k-j-1),k);}
function ev(d,n){return d.reduce((s,a,k)=>s+a*bchoose(n,k),0n);}
let checked=0,out=[];
for(let n=2;n<=9;n++){
 const r=n-1,old=2*n+2,D=r*r,P=Math.max(2,2*(r-2)), B=Array.from({length:D+1},(_,i)=>carryBank(old+i,n));
 const keys=[...new Set(B.flatMap(b=>[...b.keys()]))];
 const poly=keys.map(k=>diffs(B.map(b=>b.get(k)??0n)));
 let mism=[];
 for(let p=2;p<old;p++){
  const K=carryBank(p,n);
  for(const k of K.keys())if(!keys.includes(k))throw Error("extra state");
  const bad=keys.filter((k,i)=>ev(poly[i],p-old)!==(K.get(k)??0n));
  checked+=keys.length;
  if(bad.length){mism.push([p,bad.length,bad[0]]);throw Error("base-two interpolation");}
 }
 out.push([n,P,keys.length,mism]);
}
if(checked!==6000)throw Error(checked);console.log(checked,out);
```

This is the same useful distinction as a [residue-tree carry versus its order mark](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md): a forbidden interval is eliminated by an exact polynomial zero, not by dropping the carry label or pretending an inadmissible integer point exists.
