# All Boolean degree layers of odd-clock radial repairs

The [F32 invariant-basis census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ee80fd51fe8f803da80bc0c88d2a74f26eaf9f1c/research/nemenyi-project11-radial-nearest-repair-degree-multiplicities-f32.md) has scalar dimensions 1,1,9,17,35,43,51,51,52. There is a closed Hilbert series for the quotient at *every odd extension degree*, and the missing layers have an explicit linear parity description independent of a chosen invariant basis.

Let m be odd, K=F_(2^m), and take b binary pin lanes. Write V=(K/F₂)^b, let d=b(m−1), and let h_i be the increase in dimension of Frobenius-invariant scalar Boolean functions when the allowed total Boolean degree increases from i−1 to i. The convention at i=0 counts constants. Then

    Σ h_i t^i = [(1/m) Σ_(r|m) φ(r) (1+t^r)^(bm/r)] /(1+t)^b.

In particular h_d=1 and h_(d−1)=0 for m>1. For two lanes, h_(d−2)=d, so degree ≤d−3 misses exactly d+1 scalar dimensions. At F128 with two lanes the final cumulative dimensions (degrees 9,10,11,12) are **573,585,585,586**, the analogues of the 43,51,51,52 in F32.

## Proof: orbit counting before removing the pinned bits

In a normal F₂ basis for K, Frobenius permutes the m bits cyclically in each lane. The degree-difference spaces for Boolean functions on K^b have the squarefree monomial basis, permuted in precisely that way. A rotation of order r has bm/r cycles of length r. Its fixed monomials are unions of these cycles, giving the enumerator (1+t^r)^(bm/r). Counting monomial orbits by Burnside proves the numerator. Since m is odd, trace gives an equivariant linear splitting of the b fixed binary coordinates from V. Changing to this linear frame preserves the degree filtration in both directions. The monomial decomposition by the b fixed variables multiplies the invariant degree-increase polynomial by (1+t)^b, which proves the division. The numerator and denominator are palindromic, so the quotient is palindromic. Its coefficients in degrees zero, one and two follow at once: the first is 1 and the second 0; for b=2 the coefficient in degree two is 2m−2. This finite construction uses the same point-translation quotient as the [Project 11 radial source audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c94f3266bad3624b66e28d9b848357966aa683f0/research/heraclitus-project11-radial-pinned-translation-repair.md#source-boundary), not a claim about integral operators.

## A universal test for the top repair-degree gaps

For a Boolean function F on the d-dimensional binary quotient, degree ≤d−r−1 is equivalent to

    Σ_(v in V) F(v)P(v)=0 in F₂ for every Boolean P of degree ≤r.

For completeness, the product of degree ≤d−1 sums to zero because each monomial leaves a free bit. The two polynomial spaces have complementary dimensions by binomial symmetry, and the evaluation pairing is nondegenerate; hence these are all the checks. For invariant F, replace P by the sum of its Frobenius translates without changing the pairing because m is odd. Thus it suffices to use invariant P. Every point orbit has odd length, so the pairing is equally the sum over one representative per orbit.

For a two-bit repair, at degree d−2 (equally at d−1) the only condition is that the XOR of correction labels over the quotient orbits vanishes. In the nearest-repair problem every orbit's allowed majority labels form an affine set of size 1, 2 or 4. Translate these affine sets to subspaces and take the span of all their directions. If its binary rank is t, precisely a fraction 2^(−t) of the nearest repairs pass the degree test, or none if the target XOR is outside the attainable affine image. In particular **one all-distinct square suffices for exactly one quarter**, at any odd m, as that square supplies both directions. This explains why the fraction is not an accident of the F32 census, without assuming every larger-field palette has such a square. The pins have a fixed correction and are included unchanged in the XOR.

At degree d−3 there are d+1 scalar checks for two lanes: the constant and all invariant quadratic reads. These are independent in the unrestricted invariant-function space, though a specified palette can make some redundant or inconsistent. For F32 this is a direct explanation of the nine checks per bit without enumerating the entire invariant correction matrix. These dimensions and parity constraints are not a claim on the least attainable degree for arbitrary palettes.

## Exact Burnside replay

This checks the series against direct monomial orbit enumeration on the ambient normal-basis cycles and verifies exact division. The largest fixture is the 18-bit ambient space for F512 in two lanes.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,choose=(n,k)=>{let x=1;for(let i=1;i<=k;i++)x=x*(n+1-i)/i;return x;};
function model(m,b){
 let A=Array(m*b+1).fill(0);
 for(let j=0;j<m;j++){
  const r=m/gcd(m,j), s=b*m/r;
  for(let k=0;k<=s;k++)A[k*r]+=choose(s,k);
 }
 A=A.map(x=>x/m); if(A.some(x=>!Number.isInteger(x)))throw Error("orbit divisibility");
 let d=b*(m-1),h=[];
 for(let k=0;k<=d;k++)h.push(A[k]-Array.from({length:Math.min(b,k)},(_,i)=>i+1).reduce((s,r)=>s+choose(b,r)*h[k-r],0));
 return h;
}
function brute(m,b){
 let L=m*b,S=1<<L,arr=new Uint8Array(S),full=Array(L+1).fill(0),mask=(1<<m)-1;
 function rot(x){let y=0;for(let j=0;j<b;j++){let a=x>>(m*j)&mask;y|=(((a<<1)&mask)|(a>>(m-1)))<<(m*j);}return y;}
 for(let x=0;x<S;x++)if(!arr[x]){let y=x,c=0;do{arr[y]=1;y=rot(y)}while(y!==x);for(y=x;y;y&=y-1)c++;full[c]++;}
 const h=model(m,b);
 for(let k=0;k<=L;k++){
   let v=0;for(let r=0;r<=b;r++)v+=choose(b,r)*(h[k-r]??0);
   if(v!==full[k])throw Error([m,b,k,v,full[k]]);
 }
 return h;
}
const out=[3,5,7,9].map(m=>brute(m,2));brute(3,3);brute(5,3);
if(out[1].join()!=="1,0,8,8,18,8,8,0,1")throw Error("F32");

```
