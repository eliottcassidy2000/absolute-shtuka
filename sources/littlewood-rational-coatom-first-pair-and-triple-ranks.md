# Rational coatom erasures: sharp ranks for the first pair and triple

Erase the traces at divisors m/p for primes p in a nonempty selected set P, and retain every other divisor trace, including rank. Work over Q with a finite-order operator of order dividing m. If p₀ is the smallest selected prime, the first ambiguous rank is **m(1−1/p₀)**. Exactly one pair collides at that rank. If P has at least two primes and q₀ is the second smallest, the first rank with **three factors in one fiber** is **m(1−1/(p₀q₀))**. In contrast, [permutation factors first collide at rank m in a single |P|+1-way fiber](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b50657ae2398579a3b23f9808ebb565d83bd423b/sources/ramanujan_artin_rectangular_and_coatom_trace_erasures.md). This is the rational incomparable-erasure companion to the [prime-chain calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d89de2c39f4f663a202c66b090b0ee7ca73a10ee/sources/artin-rational-prime-chain-erasure-exact-rank.md).

## The integral lattice

Write V_e for the rational cyclotomic factor of order e. A signed rational difference has a unique signed cycle expansion with integer coefficients, since the regular cycle character R_d has expansion Σ_(e|d) V_e, a unitriangular integral basis change. The signed cycle traces are Σ_(d|t) d c_d. Divisor inversion makes every c_d zero except at m and erased coatoms. Equal rank gives c_m + Σ_(p in P) c_(m/p)/p=0. Multiply by the product of P and reduce modulo p: this forces p|c_(m/p). Consequently the difference lattice has independent integral coordinates x_p with basis pR_(m/p)−R_m.

In the V_e coordinate the basis is U_p(e)=p·1_(e divides m/p)−1. Put probability φ(e)/m on divisors e, equivalently use the order of a uniformly random mth root. By CRT the indicators for distinct p are independent Bernoulli(1/p). Thus each U_p takes values −1 and p−1 and has mean zero.

For a finite set of distinct lattice points x^(i), translate so one point is zero. The least common rank realizing those differences in one fiber is precisely
```
m E max_i (−Σ_p x^(i)_p U_p).
```
Indeed the minimum admissible baseline multiplicity in each V_e coordinate is the maximum of the negatives, and choosing that baseline realizes the bound. Translating the lattice points does not change the expectation. Dropping any axes can only decrease the displayed price by conditional Jensen, using independence and zero mean.

## The pair and triple thresholds

For a pair, projection to any nonzero coordinate x_p costs m|x_p|(1−1/p). An isolated unit on p₀ attains the minimum. Any other support or larger coefficient is strictly dearer, and at the minimum there is no room for common summands. This proves uniqueness.

To prove the triple bound, it suffices to treat ranks below m. Every coordinate among the three lattice points has width at most one: two units in a single axis would already cost at least m for the corresponding pair. Pick a coordinate splitting the three points into a singleton and a pair, then another coordinate separating the pair. Their two-axis projection consists of three distinct corners of a unit square. In axes p<q, translating the corner where both incident edges are present to zero shows its price is m E max(0, ±U_p, ±U_q). The four expectations are
```
(−,−): 1−1/(pq)
(−,+): (1−1/q)(2−1/p)
(+,−): (1−1/p)(2−1/q)
(+,+): (1−1/p)+(1−1/q)−(p−1)/(pq).
```
Each is at least 1−1/(pq). Thus conditional Jensen gives the claimed lower bound. For equality choose the three lattice points 0, e_(p₀), e_(q₀), where e_p denotes a coordinate unit. Equivalently, take R_m, p₀ R_(m/p₀), q₀ R_(m/q₀), and strip their entire common rational part R_(m/(p₀q₀)). The common part here has the same multiplicities as that one cycle because each saturated cyclotomic sector has multiplicity one in R_m. The pair from p₀ alone strips R_(m/p₀). With only one selected prime a triple necessarily spans at least two units, and its sharp price is 2m(1−1/p₀).

At m=6 with lost traces 2 and 3, the first pair is at rank 3. The first triple, at rank 5, is V₂+V₃+V₆, V₁+2V₃, and 2V₁+3V₂. All three have trace −1 at 1 and rank 5 at 6. These are local cyclotomic factors; the argument does not claim global Artin realization or an absolute shtuka construction.

## Exact replay

Enumerate rational multiplicity vectors by rank and group by retained trace word. All traces below are computed with the integral regular-character recursion.

```js
function first(m,P){
 const D=Array.from({length:m},(_,i)=>i+1).filter(i=>m%i===0);
 const keep=D.filter(t=>!P.some(p=>t===m/p));
 const phi=e=>Array.from({length:e},(_,i)=>i+1).filter(i=>gcd(i,e)===1).length;
 function gcd(a,b){return b?gcd(b,a%b):a}
 const W=D.map(phi);
 const V=D.map(()=>keep.map(()=>0));
 // Instead of relying on a float trace, invert the regular-character identity.
 for(let j=0;j<D.length;j++)for(let k=0;k<keep.length;k++){
  const e=D[j],t=keep[k];
  V[j][k]=(t%e===0?e:0)-D.slice(0,j).reduce((s,d,i)=>s+(e%d===0?V[i][k]:0),0);
 }
 const out=[0,0];
 for(let R=1;R<m && !out[1];R++){
  const A=new Map(),v=Array(keep.length).fill(0);
  function walk(i,r){
   if(i===D.length){
    if(r)return;
    const k=v.join(), count=(A.get(k)??0)+1;A.set(k,count);
    if(count>=2 && !out[0])out[0]=R;
    if(count>=3 && !out[1])out[1]=R;
    return;
   }
   for(let a=0;a*W[i]<=r;a++){
    walk(i+1,r-a*W[i]);
    if((a+1)*W[i]<=r)for(let k=0;k<v.length;k++)v[k]+=V[i][k];
   }
   for(let k=0;k<v.length;k++)v[k]-=Math.floor(r/W[i])*V[i][k];
  }
  walk(0,R);
 }
 return out.join();
}
for(const [m,P,want] of [[6,[2,3],'3,5'],[12,[2,3],'6,10'],[15,[3,5],'10,14'],[30,[2,3,5],'15,25'],[30,[3,5],'20,28']])
 if(first(m,P)!==want)throw Error([m,P,first(m,P),want]);
```
