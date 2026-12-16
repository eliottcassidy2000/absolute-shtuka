# Sharp four- and five-factor thresholds for rational coatom erasures

Keep rank and all divisor traces of a rational operator of order dividing m, except the traces at m/p for selected primes p. Let p₁<p₂<… be the selected primes. If at least three are selected, the first rank with **four** factors in one fiber is
```
m(1−1/(p₁p₂p₃)).
```
If at least four are selected, the first rank with **five** factors in one fiber is
```
m(1−1/(p₁p₂p₃p₄)).
```
For m=30 the first four-way fiber is at rank 29; for m=210 the first five-way fiber is at rank 209. This extends the [pair and triple thresholds](https://github.com/eliottcassidy2000/absolute-shtuka/blob/445f1b5aa432beb1fbb970057c6e5d8b0cacc96f/sources/artin-rational-coatom-first-pair-and-triple-ranks.md), not the general higher-multiplicity case.

## From independent prime coordinates to a finite cube inequality

In the integral difference lattice, the price of a translated finite set L of integer vectors is m times E max_(v∈L) v·X, with independent centered X_i taking values p_i−1 with probability 1/p_i and −1 otherwise. These facts are proved in the pair-and-triple note. At rank below m every coordinate of L has width at most one, since a width-two pair already costs at least m. Thus L translates into a Boolean cube.

Choose coordinates that separate the N candidates by starting with no coordinates and adding one that splits an unresolved class until all are distinct. This takes at most N−1 coordinates, and conditional Jensen makes the price on those coordinates a lower bound. For N=4, either the projection has dimension two (the full square) and costs at least one in normalized units, or it has dimension three and occupies four cube vertices. For N=5 the projection either occupies five vertices in dimension three, costing at least one, or five vertices in dimension four. The reusable finite inequalities are
```
2-dimensional, 4 vertices:  E max ≥ 1
3-dimensional, 5 vertices:  E max ≥ 1
3-dimensional, 4 vertices:  E max ≥ 1−1/(p₁p₂p₃)
4-dimensional, 5 vertices:  E max ≥ 1−1/(p₁p₂p₃p₄)
```
where the p_i are the primes used in the projection. Replacing them by the smallest selected primes only reduces the lower bound. To attain either claimed rank take J to be the corresponding smallest primes and use the old simplex construction: R_m−R_(m/∏J) and its translates by each δ_p=pR_(m/p)−R_m for p∈J, where R_d is the rational regular d-cycle.

## Exact symbolic certificates, not a numerical prime scan

The finite check works for **all increasing integer axes** p_i≥2. Write p_i=(i+1)+a₁+…+a_i with a_i≥0 (indices i start at one). In each of the 2^k sign states choose a maximizing candidate at the test values p_i=i+1; resolve ties by the candidate's numeric bit-mask order. At arbitrary larger parameters the maximum is at least this same candidate's linear score, whether or not it is still a maximizer there.

Multiply the lower bound by ∏p_i. In a sign state with positive coordinates S the product weight is ∏_{i∉S}(p_i−1); its weighted score is a polynomial in the a_i. The replay adds these polynomials and subtracts ∏p_i, adding 1 if the target is 1−1/∏p_i. Every coefficient is nonnegative in every case. Thus the cube inequalities extend to every choice of increasing primes without an untested interpolation or degree cutoff. There are respectively 1,56,70,4368 vertex sets in the four rows. The exponents use base-ten digit encoding, valid because the tested polynomial degree is at most five.

```js
function study(k,n,constant=1){
const C=x=>new Map([[0,x]]), plus=(a,b)=>{const c=new Map(a);for(const [k,v] of b)c.set(k,(c.get(k)||0)+v);return c}, mk=(x,k)=>new Map([[k,x]]), neg=x=>new Map([...x].map(([a,b])=>[a,-b]));
const mult=(a,b)=>{const c=new Map();for(const [i,x] of a)for(const [j,y] of b)c.set(i+j,(c.get(i+j)||0)+x*y);return c;};
const P=Array.from({length:k},(_,i)=>Array.from({length:i+1},(_,j)=>mk(1,10**j)).reduce(plus,C(i+2)));
const B=Array.from({length:1<<k},(_,S)=>P.map((p,i)=>S>>i&1?plus(p,C(-1)):C(-1)));
const W=B.map((a,S)=>P.reduce((w,p,i)=>S>>i&1?w:mult(w,plus(p,C(-1))),C(1)));
const terms=B.map((a,S)=>Array.from({length:1<<k},(_,t)=>mult(W[S],a.reduce((r,p,i)=>t>>i&1?plus(r,p):r,C(0)))));
const scores=B.map((a,S)=>Array.from({length:1<<k},(_,t)=>a.reduce((r,p,i)=>r+(t>>i&1?(p.get(0)||0):0),0)));
const base=plus(C(constant),neg(P.reduce(mult)));
let cnt=0,Nbad=0,bad=[];
function go(L,start){
 if(L.length===n){
  let f=new Map(base);for(let S=0;S<1<<k;S++){
   let t=L.reduce((t,v)=>scores[S][v]>scores[S][t]?v:t,L[0]);f=plus(f,terms[S][t]);
  }
  if([...f.values()].some(x=>x<0)){Nbad++;if(bad.length<5)bad.push(L)}
  cnt++;return;
 }
 for(let a=start;a<=(1<<k)-(n-L.length);a++)go([...L,a],a+1);
}
go([],0);
return {k,n,cnt,Nbad,bad};
}
for(const [k,n,b,N] of [[2,4,0,1],[3,5,0,56],[3,4,1,70],[4,5,1,4368]]){
 const r=study(k,n,b);
 if(r.cnt!==N || r.Nbad)throw Error(JSON.stringify(r));
}
console.log("All 4,495 weighted cube certificates pass.");
```

This is an exact local spectral ambiguity threshold. No global descent, exact-order variant, or transfer from rational blocks to permutation factors is inferred.
