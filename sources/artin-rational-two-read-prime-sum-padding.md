# With only rank and trace at one, prime sums classify low-rank ambiguity

Let m be squarefree with smallest two primes p<q. Observe only dimension and T(1) of a rational cyclic factor of order dividing m. At any rank (n<(p-1)(q-1)) the only available irreducibles are (V_1) and the prime blocks (V_r) for primes (r\mid m) with (r-1\le n). Any product of two distinct primes already exceeds the cutoff in cyclotomic dimension.

Write a representation as x_0 copies of V_1 and k prime blocks with multiset of prime labels R. Then
```
n=x_0 + sum_(r in R)(r−1),    T(1)=x_0−k,
n−T(1)=sum_(r in R) r.
```
A pair agrees at both reads exactly when its prime sums agree. **If the two representations have no trivial summands, agree in rank, and agree at T(1), the multisets must additionally have the same length.** When trivial padding is allowed, the lengths need not match. More precisely, cancel common primes and start with two distinct multisets of equal sum S, lengths k and l. The earliest common rank for that primitive pair is (S-\min(k,l)); the side with fewer prime blocks has no trivial copies, and the other needs |k−l| trivial copies. Any higher rank is obtained by adding common trivial copies. This is a finite integer-knapsack classification, not just an example from an equal two-prime sum.

The retained trace at a divisor (a\mid m) reads the signed multiplicity change as
```
ΔT(a) = sum_(r | a) r·Δx_r,
```
because `ΔT(1)=0`. Thus any individual prime where the two multisets differ supplies an immediate repairing read. A read at a composite divisor can still cancel several such signed weights.

The [rank-44 example at 17·23·29](https://github.com/eliottcassidy2000/absolute-shtuka/blob/684ac0050ee409667444760d5e5f943dee49a83f/sources/artin-rational-coatom-erasure-rigidity-and-prime-pair-collisions.md) is the equal-length case 17+29=23+23. For an **unequal-length first collision**, take m=5·7·17. The relation 5+5+7=17 gives (2V_5+V_7+2V_1) versus (V_{17}), both rank **16** and trace −1. The replay certifies it is the first collision and is unique there.

```js
for(const [P,expected] of [[[5,7,17],16],[[17,23,29],44]]){
 let first=null,pair=[];
 for(let n=0;n<=expected&&!pair.length;n++){
  const map=new Map();
  function rec(i,c,k,W){
   if(i===P.length){const t=n-c-k,a=[n-c,...W],old=map.get(t)??[];
    old.push(a);map.set(t,old);return;}
   for(let j=0;c+j*(P[i]-1)<=n;j++)rec(i+1,c+j*(P[i]-1),k+j,[...W,j]);
  }
  rec(0,0,0,[]);
  pair=[...map.values()].filter(a=>a.length>1);
  if(pair.length)first=n;
 }
 if(first!==expected||pair.length!==1||pair[0].length!==2)throw Error(JSON.stringify([P,first,pair]));
}
```

This is a divisor-trace result in the rational local representation ring. It does not constrain global Artin holomorphy.
