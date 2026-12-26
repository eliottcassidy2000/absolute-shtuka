# Delayed residue masks: common multipliers never improve the named cap

Extends the [paired mask theorem](https://github.com/eliottcassidy2000/absolute-shtuka/commit/e5dd07b04d773239d87516bc4bfb4b6c43d8af53), [additivity dichotomy](https://github.com/eliottcassidy2000/absolute-shtuka/commit/427e78b9b6ad524943472a6bd108588db2f0fefb), and [dense period compression](https://github.com/eliottcassidy2000/each-problem/commit/e9853202e95a320004ba56beefaa11a32fdf77bb). Let A=Nf, g=(N+M)f+1, w(l)=floor(l/N)+(l mod N), B=g/N, L=max(A,B), N≥2, f≥1, M≥0. For a named fraction with normalized joint support S⊆{0,…,j} containing 0,j, write
```
C(j,S)=min_(0≤s<N) max_(i∈S) [Ai+w(g(j−i)+s)].
```

## 1. There is no common-multiplier search

**Theorem.** If P/Q is a nonzero reduced rational residue, with coprime P,Q∈k[Z], height j=max(deg P,deg Q), and joint support S, its exact least named cap is C(j,S). The same test works at any requested cap. No positive-degree common multiplier can improve the cap, in any characteristic.

Proof: every mask representation of height j' has endpoint costs at least A j' at its upper endpoint and ceil(gj'/N) at its lower endpoint, since min_s w(gj'+s)=ceil(gj'/N). Thus its cap is at least ceil(j' L). The reduced support at original height j can always be aligned at phase zero by cap ceil(jL)+N−1, because
```
Ai+w(g(j−i)) ≤ Ai+B(j−i)+N−1.
```
But L≥A=Nf≥N. Consequently
```
ceil((j+1)L) ≥ ceil(jL)+N > ceil(jL)+N−1.
```
Every nonconstant common multiplier raises the joint height by at least one and is *strictly more expensive than even the completely dense reduced height*. A factor Z^b removed by joint support normalization is irrelevant, since all rational representations P C,Q C are simultaneously divided by that factor (P,Q coprime). After this normalization, a nonconstant multiplier with nonzero constant term cannot help. A constant changes no support. Therefore the finite linear feasibility search in the earlier mask theorem is unnecessary in this particular delayed chart.

## 2. Fixed-size exact test for *arbitrary sparse supports*

Let T=N/gcd(N,g), including T=1 if N|g. For i,i+T∈[0,j] the cost difference at any phase is T(A−B), independent of all other positions. Split the actual joint support S into its residues mod T. Keep only the largest occupied index in each class if A≥B, or the smallest if A<B (either when equal); all other costs in the class are weakly dominated at every phase. Therefore one scan of the original named support and at most NT≤N² evaluations decide the exact minimal cap, independent of the numeric height. This is the sparse counterpart of the dense-period theorem, and does not rely on any common-multiplier or matrix search.

For dense height j≥T−1, the exact worst cap is achieved by P=1+Z+…+Z^j, Q=1; from the previous result no multiplier helps. It satisfies the periodic recurrence C_full(j+T)=C_full(j)+TL for all j≥T−1. Indeed the extremal one-per-class windows advance by T on the growing side and stay fixed on the other side. The integer shift TL is exact.

## 3. Boundary strip density and a sharp example

When A≠B let D0=ceil((N−1)/|A−B|). At any cap r≥ceil(jL), every index at distance ≥D0 from the dominating endpoint automatically passes at every phase: the elementary bound
```
Ai+w(g(j−i)+s) ≤ Ai+B(j−i)+N−1
```
holds for all phases since 0≤s<N, and the drift pays the N−1 slack. Therefore only a fixed-width boundary strip can be missing. If A>B this is the top strip, with a phase mask literally independent of j after subtracting Aj; if A<B this is the bottom strip, periodic in j mod T after subtracting ceil(Bj). This gives an exact stationary (or periodic) *fraction of accessible polynomials of degree j* at each fixed cap excess, over every finite field F_q, once j>D0: condition on the mandatory endpoints (denominator constant 1 and nonzero top coefficient); for each eligible phase count the allowed assignments of free boundary coefficients. The union is computed by inclusion-exclusion over N phase masks, with intersection probability q^(−number of forbidden free coefficients). No independence between phases is assumed.

For N=3,f=1,M=4, A=3,g=8,B=8/3,T=3. At cap 3j and j≥2 the top coefficient forces s=0, and the sole forbidden support position is i=j−1: putting k=j−i, w(8k)−3k has values 0,1,0 for k=0,1,2 and decreases by one every three steps. Therefore the exact cap 3j image for every reduced fraction of height j≥2 is characterized by both numerator and denominator having zero coefficient at Z^(j−1). All polynomials of degree j are accessible at cap 3j+1, but at cap 3j only 1/q of the degree-j polynomials over F_q are accessible. This is not an asymptotic approximation: the fraction is exact at every j≥2. At j=1 the cap 3 image has no nonconstant element, because the mandatory index zero is missing, consistent with the previous first-generator cap four.

## Independent integer replay

The following checks lower/upper separation, common-multiplier impossibility by degree, sparse-class compression, dense periodicity and the N=3 example over 32,400 parameter/height sets and four support patterns per set. No finite field enumeration is needed for the structural proof.
```js
const gcd=(a,b)=>b?gcd(b,a%b):a,w=(N,l)=>Math.floor(l/N)+l%N;
function cap(N,f,M,j,S){let A=N*f,g=(N+M)*f+1;let best=Infinity;for(let s=0;s<N;s++)best=Math.min(best,Math.max(...S.map(i=>A*i+w(N,g*(j-i)+s))));return best}
let n=0,sp=0;
for(let N=2;N<=10;N++)for(let f=1;f<=5;f++)for(let M=0;M<=23;M++)for(let j=1;j<=30;j++){
 let A=N*f,g=(N+M)*f+1,T=N/gcd(N,g),LN=Math.max(N*A,g),full=Array.from({length:j+1},(_,i)=>i),C=cap(N,f,M,j,full);
 if(C>Math.ceil(j*LN/N)+N-1||C>=Math.ceil((j+1)*LN/N))throw Error("multiplier");
 if(j>=T-1&&cap(N,f,M,j+T,Array.from({length:j+T+1},(_,i)=>i))!==C+T*LN/N)throw Error("period");
 for(let seed=0;seed<4;seed++){let S=full.filter(i=>i===0||i===j||(i*i+3*i+seed)%5<=seed),ext=new Map();for(let i of S){let a=ext.get(i%T);if(a===undefined||(N*A>=g?i>a:i<a))ext.set(i%T,i)}if(cap(N,f,M,j,S)!==cap(N,f,M,j,[...ext.values()]))throw Error("sparse");sp++}
 n++;
}
for(let j=2;j<=100;j++){let S=Array.from({length:j+1},(_,i)=>i).filter(i=>i!==j-1),full=Array.from({length:j+1},(_,i)=>i);if(cap(3,1,4,j,S)!==3*j||cap(3,1,4,j,full)!==3*j+1)throw Error("example")}
console.log(n,sp);
```

Three archive lenses: [Project11 fixed multiplier phase price](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/project11-witt-phase-atlas-exact-count-fixed-multiplier.md) is a genuine support-sensitive multiplier model; here the gap between height layers makes multiplier search unnecessary. [Rule126 conditional residue law](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/research/hardy-rule126-column-counts-dyadic-residue-limiting-law.md) keeps a phase-conditioned distribution rather than only an averaged count. [Periodic denominator budget](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/05-knowledge/results/periodic_probe_denominator_budget_20261210.md) similarly proves higher-degree additions cannot make an earlier read cheaper, by a different integral difference argument. No global construction is inferred.
