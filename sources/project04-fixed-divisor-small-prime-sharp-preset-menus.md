# Exact fixed-divisor fiber menus when one prime is small

The [digit fixed-divisor theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0206f7c2f818e4493d2a6bebc53948d135f0de9f/sources/project04-one-integral-fiber-fixed-divisor-digit-density.md) gives a sharp support on a complete prime-power period, and the shortest universal menu when all primes are larger than its length. A small prime changes that menu. Here are an exact punctured support formula for every length, and an exact optimum over **all preset menus** at rectangular digit cutoffs.

Fix degree bound B and the small prime p, and seek an integer address attaining the p-valuation of the fixed divisor of a given nonzero F∈Z[t] at p and r other primes. This is a universal menu that works for every F; it is not an optimal height or precision claim for a known discriminant. Valuation of the zero value is understood to be infinity.

## Exact survival in an initial interval

Let t≽ₚi mean each base-p digit of t is at least the corresponding digit of i. Then the exact minimum number of optimal addresses among 0,…,N−1 is
```
min_{0≤i≤B} #{0≤t<N : t ≽ₚ i}.
```
The formula works also when N includes multiple prime-power periods, without a separate rounding lemma. For the proof choose K with p^K>B and p^K≥N. By Lucas' digit identity and division by the fixed divisor, the local code is the span of digit monomials with base-p index at most B. All such coefficient vectors can occur up to a p-unit. In digit space the positions 0,…,N−1 are a lower set D for coordinatewise order.

Use any monomial order, and let x^i be the leading monomial of the normalized polynomial f. The Newton product of index j is the product over coordinates u of all (x_u−v) for integers 0≤v<j_u. If j is outside D this product vanishes on D, because no point of D dominates j. It is monic with leading monomial x^j. Therefore one can reduce outside monomials to smaller terms without changing evaluations. The inside Newton products give an invertible triangular evaluation basis indexed by D (ordered compatibly with the coordinatewise order). For each inside j≥i, the product x^(j−i) f has leading monomial x^j; reducing outside terms leaves that leading monomial. Their evaluation vectors are independent and each is supported where f is nonzero. This proves the lower bound for the leading i, then the stated minimum. The digit-binomial basis element at a minimizing i is nonzero exactly on its coordinatewise upper set, proving sharpness. In particular the residue repetition is handled by the high digits beyond those needed for B.

If each other prime exceeds both B and N−1, exactly the first N for which this minimum exceeds Br gives the shortest consecutive menu. The other primes can each kill at most B addresses, and can realize any designated B addresses as roots. The lower bound holds by CRT on binomial coefficients; each other prime only needs to exceed B for that direction. Scaling a rational integer-valued polynomial by B! does not affect which values attain the local minimum valuation.

## Rectangular cutoffs: exact even for unrestricted preset menus

Write B=q·p^s−1 with integers 1≤q≤p and s≥0, and let a=p−q+1 and D₀=Br+1. Assume the r ordinary primes are larger than B and at least as large as the menu size displayed below. Then the shortest universal preset menu has exactly
```
p^s · (D₀ + (p−a)·ceil(D₀/a))
```
addresses. The initial interval of that size is optimal, not merely one possible construction.

In this case the high digit has degree at most q−1, and its coefficients are arbitrary functions of the s low digits. For each low-digit address the high-digit polynomial is independent of the other addresses. A nonzero high-digit polynomial has at least a good slots, and any chosen a slots are exactly its support for a suitable polynomial (vanish at the q−1 other slots). Give each p^(s+1) residue a weight equal to the number of menu addresses in its class. Thus all sets of a weights in *each* low-digit group must sum to at least D₀. Otherwise one small-prime polynomial can concentrate its good points on that group and those slots, then allocate the ≤Br survivors to the other primes. CRT realizes the same polynomial at all primes. To attain the bound, balance the a smallest weights to total D₀, repeating their ceiling as the other p−a weights. Conversely the sum of the a smallest must be at least D₀ and every other weight is at least that ceiling. Because the proposed N is divisible by p^s, its initial interval distributes the weights at the high digit in each low-digit group in exactly this balanced way. The ordinary primes see distinct addresses. The s=0 case includes p>B and allows that one prime to be smaller than the menu.

**Example.** For B=5, small prime 3, and two primes greater than 50 (and at least 51), the exact optimum is **51**. Each of three low-digit groups must have at least 11 addresses in its two least-used high slots. Weights (5,6,6) in each group meet that condition with 17 addresses. A general unpunctured product-of-periods bound does not see this rounding law.

## Weighted recursion for a nonrectangular cutoff

For completeness the local survival count for an arbitrary weighted menu can be reduced without monomial-order bounds. On a p^K period write B=q·p^(K−1)+u and let w(x,j) be the weight at lower address x and high digit j. Define s_v(x) as the sum of the v lightest weights in the high-digit group over x. The exact minimum good weight is the lesser of:
1. min_x s_(p−q+1)(x), allowed only if q≥1;
2. the exact weighted minimum for lower-digit degree cutoff u, with weights s_(p−q)(x).

For a polynomial whose top high-digit coefficient at degree q vanishes identically, the lower coefficients are unrestricted functions of x. It can concentrate in one lower group, with degree ≤q−1, giving case 1. If the top coefficient is nonzero, it is a lower-digit polynomial in the cutoff u. Wherever it is nonzero the high polynomial can choose its q roots among the heaviest slots, and wherever it is zero it can vanish identically. The lower coefficients may be chosen separately at each x, making case 2 sharp. When q=0 the weight is simply summed over the high digit. The zero-digit base is the only remaining weight. This describes the exact one-prime local test, not an optimization across several simultaneously small primes.

The digit downset is the useful common structure with the [Pascal carrier automaton](https://github.com/eliottcassidy2000/math/blob/c4361c99ad8099b6c43ac435b83929c89089ebe2/05-knowledge/results/fermat_pascal_carrier_minimal_digit_automaton_20261212.md): truncating the address interval does not erase arbitrary cells, it leaves an order ideal. This is separate from the source's global height comparison.

## Exact checks

```js
function good(p,B,N){
 let ans=N;
 for(let i=0;i<=B;i++){
  let cnt=0;
  next:for(let t=0;t<N;t++){
   let a=i,b=t;while(a){if(a%p>b%p)continue next;a=Math.floor(a/p);b=Math.floor(b/p);}
   cnt++;
  }
  ans=Math.min(ans,cnt);
 }
 return ans;
}
function least(p,B,r){for(let N=1;;N++)if(good(p,B,N)>B*r)return N;}

function verify(p,K,Bmax){
 const P=p**K,M=Array.from({length:P},(_,i)=>Array.from({length:P},(_,t)=>{
 let a=i,b=t,v=1;while(a){let j=a%p,k=b%p,z=1;if(k<j)return 0;
 for(let s=1;s<=j;s++){let inv=1;while(inv*s%p!==1)inv++;z=z*(k-s+1)*inv%p;}
 v=v*z%p;a=Math.floor(a/p);b=Math.floor(b/p);}
 return v;}));
 let n=0;
 for(let B=0;B<=Bmax;B++){
  const min=Array(P).fill(P);
  for(let code=1;code<p**(B+1);code++){
   n++;
   const z=Array.from({length:B+1},(_,i)=>Math.floor(code/p**i)%p);let s=0;
   for(let t=0;t<P;t++){if(z.reduce((v,c,i)=>v+c*M[i][t],0)%p)s++;
    min[t]=Math.min(min[t],s);}
  }
  for(let t=0;t<P;t++)if(min[t]!==good(p,B,t+1))throw Error("puncture");
 }
 return n;
}
const cases=[verify(2,3,7),verify(3,2,7),verify(5,1,4)];if(String(cases)!=="502,9832,3900")throw Error(cases);
if(least(3,5,2)!==51||least(2,5,2)!==46||least(7,5,2)!==41)throw Error("menus");
```
