# Degree-eight universal rank-three Frobenius banks

The [trace-dual rank test](project11-frobenius-erasure-trace-dual-rank.md) and the [degree-seven budgets](project11-degree-seven-rank-three-frobenius-sharp-fault-banks.md) concern the span of a chosen witness. Here a bank in Z/8 must work for **every** three-dimensional coefficient space over F_q in L=F_(q^8). The orbit rows are (σ^i(w₁),σ^i(w₂),σ^i(w₃)) in a basis of the coefficient space, with σ(x)=x^q. Rank loss counts as distance zero; symbol faults apply to a known evaluation system, not corrupt unauthenticated source packets.

## Exact bad retained sets

A retained set of size under three is always bad. The only larger sets on which some witness can lose rank are:
- **triples:** those containing an antipodal pair (difference 4), and also the translates or negatives of {0,1,3} when q≢1 mod 3;
- **four-sets:** exactly the six unions of two antipodal pairs, in every characteristic;
- **five or more:** none.

For triples an antipodal pair supplies an explicit bad witness inside F_(q^4): any three independent F_q coefficients in that field make the two rows identical. All other cyclic triple types are unit-step arithmetic progressions or {0,1,3} up to translation/reflection. The former are Moore, while the latter work precisely when q≡1 mod 3 by Theorem 3.5 of [Csajbók–Marino–Polverino–Zhou](https://arxiv.org/abs/1807.08774); reflection preserves nullity by the trace adjoint.

For four-sets the same subfield construction handles two antipodal pairs. Every other four-set either includes a unit-step AP triple or is a translate of {0,1,3,4}. The latter **always** works. If its rows lost rank, their projective points P₀,P₁,P₃,P₄ would lie on a line ℓ. The conjugate line σℓ also contains P₁,P₄, which are distinct: otherwise an exponent difference of 3 fixes every coordinate ratio, putting all ratios in F_q and contradicting rank three. Hence σℓ=ℓ. Its normalized equation is then over F_q, giving a prime-field relation among the original coefficients, also impossible. This step matters: certifying each bad triple by a possibly different witness does not show that those failures coexist on a four-set. Every five-set contains a unit-step AP, as checked by the short finite enumeration below.

## Exact worst-case correction price

For a bank of m readings, its worst-case distance is m minus the size of the largest bad retained subset it contains. This subtracts the largest possible zero support of some nonzero direction, allowing the worst-case witness to depend on the bank. The optimum values at m=3,4,5,6,7,8 are
```
q ≡ 1 (mod 3):  1 2 2 2 3 4
otherwise:       1 1 2 2 3 4
```
In particular the first erasure costs 4 copies versus 5. Two erasures, or one wrong symbol, require **seven** copies uniformly in either case. Three erasures, or one wrong symbol plus one erasure, require all eight. Two wrong symbols are impossible uniformly even with all eight. These statements complement [the degree-eight two-packet example](project11-frobenius-partial-core-and-rank-three-two-erasures-20261215.md), which finds cheaper banks tailored to specific packets. The failure comes from the marked subfield F_(q^4) and antipodal coverage, not from how many copies share one ordinary phase. No result chooses a common integer pivot.

```js
const R=Array.from({length:256},(_,i)=>Array.from({length:8},(_,j)=>j).filter(j=>i>>j&1));
const type=S=>S.map((x,i)=>(S[(i+1)%3]-x+8)%8).sort((a,b)=>a-b).join("");
const bad=(s,b)=>s.length<3||s.length===3&&!(["116","233"].includes(type(s))||b&&type(s)==="125")||s.length===4&&s.every(x=>s.includes((x+4)%8));
const ans=[];
for(const b of [false,true]){
 const out=[];
 for(let m=3;m<=8;m++){
   const z=R.filter(s=>s.length===m).map(s=>[s,m-Math.max(...R.filter(t=>t.every(i=>s.includes(i))&&bad(t,b)).map(t=>t.length))]);
   const d=Math.max(...z.map(x=>x[1]));
   out.push([m,d,z.find(x=>x[1]===d)[0],z.filter(x=>x[1]===d).length]);
 }
 ans.push(out);
}
for(const s of R.filter(s=>s.length===4)){
 const ap=s.some(i=>["116","233"].includes(type(s.filter(j=>j!==i))));
 const pair=s.every(x=>s.includes((x+4)%8));
 if(!ap&&!pair&&!R.some(t=>t.length===1&&[0,1,3,4].map(i=>(i+t[0])%8).every(i=>s.includes(i))))throw Error('four-set orbit');
}
for(const s of R.filter(s=>s.length===5))
 if(!R.some(t=>t.length===3&&t.every(i=>s.includes(i))&&["116","233"].includes(type(t))))throw Error('five-set');
console.log(ans);
```
