# Common-frame Frobenius defect-zero fibers: exact multiplicities and rank-one twists

The [quadratic two-spread calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fa6a555d87a1bd13a855b4c52b34eb84c97ec32c/notes/quadratic-mixed-defect-common-planes-gap.md) generalizes to any common projective frame. The geometric subfield classification is known: see [Alderson–Mellinger, Theorem 2.6](https://msp.org/iig/2008/8-1/iig-v8-n1-p03-p.pdf) for projective lines and [Cossidente–Pavese–Santonastaso–Sheekey, *Segre Varieties and Desarguesian Spreads*](https://arxiv.org/abs/2605.22194) for a common frame in higher rank. The additional data here are an exact common-frame multiplicity law and an explicit rank-one twist realizing each possible proper subfield except the binary quadratic obstruction. Everything is same-prime finite geometry.

## Why the shared repair family is the projective space of a common subfield

Let F=F_q, K=F_(q^m), and work on rational ambient rank km with k≥2, m≥2. An action of K giving a k-dimensional vector space splits after extension to K into m complementary eigencharts of rank k, permuted by coefficient Frobenius. A rational rank-m query Y is a K-line exactly when its extension decomposes as the direct sum of its intersections with all these eigencharts. Indeed decomposition is equivalent to K-invariance (by the distinct spectral projections), and dimension m over F then means dimension one over K. This generalizes the quadratic defect-zero test.

Suppose two such scalar actions share k independent axes and their projective diagonal. Use the first action to identify all coordinate axes with K. The second action is forced to operate by the same endomorphism on each coordinate: preserving the named diagonal says the coordinate actions coincide. Thus the two actions are diagonal copies of regular field algebras E,E′⊂End_F(K), each isomorphic to K. A line of the first action in a normalized leading-coordinate chart has the shape (x,A₂x,…,A_kx) with A_j∈E. It is invariant under the second action iff all A_j commute with E′, i.e. A_j∈E′ because the centralizer of its regular action is itself. Hence the common queries are exactly PG(k−1,q^d), where E∩E′ has order q^d and d divides m. The same argument works for any number of actions with the same marked frame by intersecting their fields.

## Count the possible intersections, not just their sizes

Fix E, and vary E′ among the conjugate regular field algebras, with the frame held fixed by using the same conjugation on every axis. Let E_d⊂E denote its unique subfield of order q^d. The inclusion E_d⊂E∩gEg^(-1) holds exactly when g normalizes E_d: its inverse must carry it to the unique subfield of that size in E. This relative normalizer has size
 
    d · |GL_(m/d)(q^d)|,
 
since conjugation induces an element of Gal(F_(q^d)/F_q) and the kernel is the group of E_d-linear units. All d automorphisms extend by applying them to coefficients in an E_d-basis. The full field normalizer has order m(q^m−1). Thus the exact number of distinct fields E′ with intersection degree d is

    [∑_(d|e|m) μ(e/d) e |GL_(m/e)(q^e)|] / [m(q^m−1)].

In particular for q=2,m=4 the exact counts of intersection degrees 1,2,4 are 330,5,1. For q=2,m=2 there is only one field in this framed model; the subfield-sized intersection cannot occur between distinct spreads sharing three lines. In the full unframed binary rank-four case the 56 spreads have common-plane counts 0,1,2,5 with a fixed spread, with multiplicities 30,15,10,1 respectively (replay). Thus the exceptional binary case has no 3.

## An explicit one-direction twist for every attainable proper d

Put L=F_(q^d), e=m/d≥2. Regard K as an e-dimensional L-space. For e≥3 take a transvection g=I+u f with f an L-linear functional, f≠0, u≠0, and f(u)=0. Then rank_L(g−I)=1 and E_d is fixed. If g normalized a strictly larger common subfield K_0, it would be semilinear over K_0. In the linear case, rank_L(g−I) would be divisible by [K_0:L]>1. In the genuinely semilinear case with companion automorphism τ, its fixed space has L-dimension at most e/[K_0:K_0^τ]≤e/2, contradicting e−1. To justify that bound, fixed vectors independent over K_0^τ stay independent over K_0: normalize a shortest relation to have final coefficient one and subtract its transform; all coefficients must be fixed. Therefore E∩gEg^(-1)=E_d.

For e=2 and odd characteristic the same transvection has odd prime order, so its action on a possible quadratic subfield has trivial image in the order-two automorphism group, again impossible by rank. For e=2 and even |L|>2, scale one L-axis by c≠0,1 and fix the other. Rank_L(g−I)=1. A genuinely semilinear map on the one-dimensional K-space would have square scalar over L, whereas this g has eigenvalues 1,c and its square is not scalar. The case e=2, |L|=2 is precisely q=2,m=2,d=1, excluded above. Rank one on a coordinate is minimal for a nonidentity twist, so these constructions change only one L-direction per named axis. To make several framed comparisons with the fixed E, choose these twists separately: their joint common field has degree the gcd of the individual intersection degrees. No conclusion follows for configurations without that common frame or for gluing across primes.

## Exact replay

```js
const ck=x=>{if(!x)throw Error("spread count failed")};
function gl(n,q){
 q=BigInt(q);let z=1n;for(let i=0;i<n;i++)z*=q**BigInt(n)-q**BigInt(i);return z;
}
function histogram(q,m){
 const ds=Array.from({length:m},(_,i)=>i+1).filter(d=>m%d===0).reverse(),R={};
 const N=BigInt(m)*(BigInt(q)**BigInt(m)-1n);
 for(const d of ds){
   let t=BigInt(d)*gl(m/d,BigInt(q)**BigInt(d))/N;
   for(const e of ds)if(e>d&&e%d===0)t-=R[e];
   R[d]=t;
 }return Object.fromEntries(ds.map(d=>[d,String(R[d])]));
}
ck(JSON.stringify(histogram(2,2))==='{"1":"0","2":"1"}');
ck(JSON.stringify(histogram(2,3))==='{"1":"7","3":"1"}');
ck(JSON.stringify(histogram(2,4))==='{"1":"330","2":"5","4":"1"}');
ck(JSON.stringify(histogram(3,2))==='{"1":"2","2":"1"}');
const fixed=[[1,2,3],[4,8,12],[5,10,15],[9,14,7],[13,6,11]];
const label=x=>x.slice().sort((a,b)=>a-b).join(".");
const L=fixed.map(label),seen=new Map();
for(let a=1;a<16;a++)for(let b=1;b<16;b++){
 if(a===b)continue;
 const S=[0,a,b,a^b];
 for(let c=1;c<16;c++){
  if(S.includes(c))continue;
  const T=[...S,...S.map(x=>x^c)];
  for(let d=1;d<16;d++){
   if(T.includes(d))continue;
   const V=[a,b,c,d],mul=x=>V.reduce((u,v,i)=>u^((x>>i&1)?v:0),0);
   const M=fixed.map(z=>label(z.map(mul))).sort();
   seen.set(M.join("|"),M.filter(x=>L.includes(x)).length);
  }
 }
}
const H={};for(const v of seen.values())H[v]=(H[v]??0)+1;
ck(seen.size===56&&JSON.stringify(H)==='{"0":30,"1":15,"2":10,"5":1}');
console.log(H);

```
