# A sharp quarter-height integral mark for the weighted carry model

The [weighted carry mark](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5ba00f8446c87054405f12a9761d182552cc3b93/sources/bombieri-lang-weighted-carry-one-integral-mark.md) in the toy model associated to the [generic-tuple step](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M70673.lean#L37-L97) has a general Bézout norm bound 2M, where M is the largest normalized coefficient. The carry row was not arbitrary: **every normalized coefficient divides M**. Consequently one simultaneous integral mark always has coefficient ℓ₁-norm at most **ceil(M/4)**. Equality occurs inside the very same mixed-radix model for every M=2b with b≥3 odd. This is not a bound for general Lean size-filter rows.

## Divisor roof from carrying

Fix the address E and degree cap s. A legal carry replaces Xᵢ₋₁ to the power Dᵢ by Xᵢ. It stays inside the cap because Dᵢ≥2. The coefficient of the evaluated monomial is multiplied by cᵢ. Repeating the ordinary low-to-high carries gives the unique mixed-radix digit string for E, with an unbounded top digit. Its coefficient is divisible in absolute value by every coefficient in the row. Thus its normalized absolute value is M, and the row consists of divisors of M. This is an integral divisibility transfer, not the probabilistic statement in the archived [fixed-address Smith carries chain](https://github.com/eliottcassidy2000/math/blob/a0d56c5607ce0fe302f6ffdbf00736310b995c67/05-knowledge/results/affine_smith_holte_markov_carry_pressure_fixed_address_dimension_20261210.md).

## Primitive divisor rows

Let a gcd-one set of positive divisors of M be given; discard duplicates and take an inclusion-minimal gcd-one subset. Signs in the original row can be restored at the end. If 1 is present it suffices. For an arbitrary gcd-one row with smallest entry d≥2 and largest entry B, a signed walk modulo d reaches any target in at most floor(d/2) steps. Indeed the undirected Cayley graph is connected and vertex transitive; for d≥3 it has no cut vertex, so between nonadjacent vertices two internally disjoint paths give a shortest path of length at most floor(d/2). The d≤2 and adjacent cases are immediate. Correcting the signed sum to 1 using d gives length at most floor((d+B)/2+1/d)≤B. This handles largest entry ≤M/4.

Otherwise the largest entry of the minimal subset is b=M/p, with p=2 or 3 (M itself is redundant unless the row is the unit row). No other entry divides b, by minimality. Since every entry divides M, every other entry then contains the full p-part of M. Gcd one forces p not to divide b. The remaining entries are p c_i where c_i are proper divisors of b with gcd one. Put c=min c_i, B=max c_i. Take ε=±1 with εb≡1 mod p. A signed walk on the c_i modulo c makes their sum S congruent to (1−εb)/p in at most floor(c/2) steps. One correction with the entry p c gives total norm at most
```
1 + floor(c/2)*(1+B/c) + (b+1)/(p*c).
```
For p=2, b is odd. If c=1 choose ε=+1 and get exactly the bound (b+1)/2. Otherwise 3≤c≤B≤b/3. For b≥13, bound floor(c/2) by c/2 and B by b/3. The resulting convex function of c is bounded at the endpoints 3 and b/3, where both values are ≤(b+1)/2. For p=3 and b≥9, c=1 costs at most 1+(b+1)/3. Otherwise use 2≤c≤B≤b/2: the same convexity at 2 and b/2 gives ≤3b/4. The leftover cases all have M≤24, checked exhaustively below. In particular, the bound uses no separate local pivot choice.

## Sharpness on actual rows

Take radices all 2, c=(2,1,b), degree cap 3 and E=10, with odd b≥3. The only three monomials are X₁X₂², X₀²X₃ and X₁X₃; their normalized coefficients are 2,b,2b. If 2x+by+2bz=1 then y is odd and |x|≥(b−1)/2, so the norm is at least (b+1)/2. Taking y=1, z=0 gives equality. Thus the quarter-height constant cannot be reduced in general. The gcd image ideal and its prime-power valuation lengths are unchanged.

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function shortest(A){
 let q=[0],seen=new Set(q),d=0;
 while(!seen.has(1)){
  let next=[];for(const x of q)for(const a of A)for(const y of [x+a,x-a])
   if(!seen.has(y)){seen.add(y);next.push(y)}
  q=next;d++;
 }
 return d;
}
for(let m=1;m<=24;m++){
 const D=Array.from({length:m},(_,i)=>i+1).filter(x=>m%x===0);
 for(let s=1;s<1<<D.length;s++){
  const A=D.filter((_,i)=>s>>i&1);
  if(A.reduce(gcd)===1&&shortest(A)>Math.ceil(m/4))throw Error("small row");
 }
}
for(let b=3;b<30;b+=2)if(shortest([2,b,2*b])!==(b+1)/2)throw Error("sharp");
```
