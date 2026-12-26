# Exact ramified DVR-order rank profiles in prime residue degree

A refinement of the marked local comparison in [atlas A01/A05](https://github.com/eliottcassidy2000/abstract-structures/blob/37cae449d888bc7d290a773a35eb8512aa834d4f/cards/kaczynski-observation-gluing-atlas.md). The object is the coefficient flag of a single local order, not a Frobenius modification or a global shtuka.

Let R⊂O be DVRs with finite residue extension k⊂K of prime degree f and ramification e. If B⊂O is a full R-order, let V_i be the image of π^{-i}(B∩π^i O) in K and a_i=dim_k V_i for i≥0. Then:

1. 0≤a_i≤f, a_0≥1, and a_i=f eventually.
2. a_{i+e}≥a_i.
3. If a_i,a_j>0, then a_{i+j}≥min(f,a_i+a_j−1).

In the split equicharacteristic chart R=k[[π^e]]⊂O=K[[π]], these conditions are also **sufficient**, simultaneously at every depth.

**Proof.** Fullness includes a power of the base maximal ideal times O. Multiplication by the base uniformizer induces an injective scalar times the leading-coefficient space and hence condition 2. The span of products V_i V_j lies in V_{i+j}. [Hou–Leung–Xiang, Theorem 2.4](https://bpb-us-w2.wpmucdn.com/sites.udel.edu/dist/a/6387/files/2017/08/Kneser-167tfeu.pdf#page=6) bounds its dimension below by a_i+a_j minus the dimension of its multiplicative stabilizer field. For prime f a nonzero proper product span has stabilizer exactly k, because a nonzero K-stable subspace is all of K. This gives condition 3. For sufficiency fix one generator θ of K/k and set W_0=0 and W_m=span_k(1,θ,…,θ^{m−1}) for 1≤m≤f. For positive m,n the product span is exactly W_min(f,m+n−1): consecutive monomials up to degree m+n−2 occur, and once f occur they already span K. Define B={∑b_iπ^i : b_i∈W_{a_i}}. Conditions 1 and 2 put R inside B, condition 3 makes it a ring, and its eventual full tail makes it a full finite R-module. Its leading profile is the prescribed one.

**Exact least closure and conductor in this chart.** For finite nonzero seed lower bounds and a seeded full tail, include a seed (e,1) for base shifts and (0,1) for the identity. At depth i take the maximum over lists of nonzero seed pairs (j,m) of total depth i, with value min(f,1+Σ(m−1)); if no such list exists use 0. This is the componentwise least admissible full profile subject to the seeds: concatenation adds weight, the seed at e shifts by a base step, and every admissible profile dominates each list by multiplication. Depth-zero seeds of rank >1 force rank f at depth zero by repetition and can be replaced by (0,f). The conductor exponent is one plus the last deficient depth, with convention −1 when there is none. Indeed full leading spaces throughout a tail let one match coefficients successively, using the π-adic closedness of the finite R-submodule B; conversely the full ideal forces those spaces. Consequently the least-profile model attains the worst conductor allowed by the seeds. Example: e=1, f=11, rank at least 3 at depth one. The sharp forced ranks are 1,3,5,7,9,11,…, so the sharp conductor is 5, while two copies of the first half-full depth would only give 6.

**Composite obstruction, even with optimal pair bounds.** Take e=1 and [K:k]=6, and demand ranks 1,2,2,3,3,3,3,6,… . This satisfies base monotonicity and *every* pairwise rank bound given by the minimum product rank over independent subspaces of the prescribed dimensions. For the below-tail nontrivial pairs it suffices to use the quadratic subfield for (2,2) and the cubic subfield for (2,3) and (3,3); each example attains the trivial lower bound max(m,n). Pairs with one dimension 1 have that same minimum, and all remaining constraints land in the full tail. Nevertheless nesting and multiplication force V_1=V_2 to be the quadratic subfield and V_3=V_6 to be the cubic subfield: both contain 1 and are closed under products. They cannot be nested. The missing data is a compatible stabilizer tower, not a stronger stand-alone pair tariff. This obstruction works over any finite k.

## Exact replay of small product-rank tables
Binary irreducible polynomials encoded below: x²+x+1, x³+x+1, x⁴+x+1, x⁵+x²+1. The replay examines 143,726 ordered pairs of nonzero spaces; the prime degrees match the formula and degree four has minimum 2 for (2,2).

```js
function run(f,poly){
const q=1<<f,mul=(a,b)=>{let c=0;for(;b;b>>=1){if(b&1)c^=a;a<<=1;if(a&q)a^=poly}return c};
const span=(A,x)=>[...new Set([...A,...A.map(a=>a^x)])].sort((a,b)=>a-b);
let l=[{A:[0],basis:[]}],seen=new Set(["0"]);
for(let i=0;i<l.length;i++)for(let x=1;x<q;x++)if(!l[i].A.includes(x)){
 let A=span(l[i].A,x),k=A.join();if(!seen.has(k)){seen.add(k);l.push({A,basis:[...l[i].basis,x]});}
}
let mins={},checks=0;
for(let a of l.slice(1))for(let b of l.slice(1)){
 let c=[0];for(let x of a.basis)for(let y of b.basis){let z=mul(x,y);if(!c.includes(z))c=span(c,z)}
 let i=a.basis.length,j=b.basis.length,k=i+","+j;
 mins[k]=Math.min(mins[k]??f,Math.log2(c.length));checks++;
}
return {f,spaces:l.length,checks,mins,primeMatch:f===4?null:Object.entries(mins).every(([k,h])=>{let [i,j]=k.split(",").map(Number);return h===Math.min(f,i+j-1)})};
}
for(const [f,p,n] of [[2,7,16],[3,11,225],[4,19,4356],[5,37,139129]]){
  const r=run(f,p);
  if(r.checks!==n || (f===4 ? r.mins["2,2"]!==2 : !r.primeMatch)) throw Error("product rank");
}
```

## Archive connections
- [Cayley four-step chart](https://github.com/eliottcassidy2000/math/commit/84a158352c2cc537e42afbdb45160607e436cad2): the chart's square is −1/x, not independent choices of the two steps. Here the power flag realizes *all* products in one generator rather than using a minimizing flag per pair.
- [Pell half-unit wall](https://github.com/eliottcassidy2000/math/commit/4d80a414e85c65578ee03e2f0b247b51a99324a4): prime scale 11 occurs on route 5, not route 11. Here neither the first global rank nor an unlabelled maximum can recover the individual depth classes.
- [Tournament first creators](https://github.com/eliottcassidy2000/math/commit/14487ef2089c3da95767fa02e6079847b1c2c558): a count can have an extension witness without providing a genealogy for every class. The power-flag construction realizes a dimension profile; it does not classify all orders with that profile.

Next test: retain stabilizer inclusions at composite degree and ask whether a chain of intermediate fields is enough for simultaneous optimality. None of these local arguments identifies the geometric shtuka of the reconstruction program.
