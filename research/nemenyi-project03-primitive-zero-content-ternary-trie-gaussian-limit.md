# Primitive signed Skolem sections: fixed-divisor trie and Gaussian extremal limit

2026-12-22. **Theorems:** exact ordinary integral normalization for the centered optimal trace-zero family, exact distribution for random marked times, and a square-root-scale limiting law. Extends the [full Newton observation and unit-quotient theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/67764f180d144e2e6f90f2f87ab18cb217dcd0c3/research/euler-project03-signed-full-observation-vandermonde.md). Randomness concerns the deliberately chosen zero times, not the actual primes or arbitrary Skolem inputs.

## 1. Primitive ordinary initial states have a fixed-divisor correction

Let n be the source recurrence order, k=n-1, and x_1,...,x_k distinct nonnegative integers. The normalized section U supplied by the unit-quotient theorem has
```
v_3(U(x)) = sum_i v_3(x-x_i), x in Z_3,
```
with rational initial values and normalized top Newton coordinate 1. Let u be its rational scalar multiple having relatively prime integral initial entries. Define
```
D(x_1,...,x_k)=min_(x in Z_3) sum_i v_3(x-x_i).
```
Then the exact ordinary primitive read is
```
v_3(u(x)) = sum_i v_3(x-x_i) - D(x_1,...,x_k).
```
Proof: the minimum valuation of U over all nonnegative integer times equals its minimum over its n initial entries, since the recurrence has integral coefficients. It also equals the minimum over Z_3 by density and continuity at any nonzero minimizing value. Scaling to relatively prime integral initial entries thus costs precisely -D in valuation irrespective of the rational scalar's other primes. This corrects the normalized Newton read by the integer fixed divisor rather than by a uniform factorial. The same statement describes the locally primitive Z_3 section at arbitrary 3-adic times.

In the ternary residue trie write n_b for the number of marks in the child b mod 3, and D_b for the same statistic of their scaled addresses (x_i-b)/3. Then
```
D = min_(b=0,1,2) (n_b+D_b).
```
Empty children have cost zero. This is an exact first-exit shortest path, with a load at every visited cell; merely counting empty classes at one fixed depth loses the charge from earlier depths. At each node at least one child has <=floor(k/3) marks. Iterating least occupancy proves
```
0 <= D <= sum_(a>=1) floor(k/3^a)=v_3(k!).
```
The upper bound is attained by consecutive zero times, because their falling factorial is k! times an integer-valued binomial on Z_3 and attains valuation v_3(k!) at the next integer. Lower bound attained when one class mod 3 is empty. These two cases have vastly different primitive normalization despite the same number of zeros.

## 2. Exact law of the content charge for random marked times

For k independent Haar-uniform marks in Z_3, distinct almost surely, write D_k for D, and F_k(d)=Pr(D_k>=d). Use independent tails conditional on the multinomial root split:
```
F_k(d)=3^(-k) sum_(a+b+c=k) multinomial(k;a,b,c)
                    F_a(d-a) F_b(d-b) F_c(d-c).
```
The base rules are F_k(d)=1 for d<=0 and 0 for d>v_3(k!). For d>0 all terms with an empty child are zero and the remaining calls have smaller k; thus this solves the complete exact law with rational arithmetic, no infinite recursion. The law is also the limit of sampling integer zero times uniformly in longer residue boxes, with repetitions discarded (their probability tends to zero). In fact the event D>=d is determined by the first d digits, since a path entering a nonempty cell pays at least one at each such step, and a path that enters an empty cell has its final cost already.

The literal order-54 source has k=53. Its maximum content price is 23, expected price 17.159940219700626, and probability of maximum price 0.00198487697495 (rounded from exact rationals). At k=42, expectation 12.916224062910755 vs maximum 19; at k=80, 28.005592705723185 vs maximum 36. The distribution is far from an unconditional factorial charge. 531,804 ordered small-box assignments independently reproduce the exact rational tail recurrence.

## 3. The growing-mark limit is an extremal Gaussian field, not a single Gaussian

For x in Z_3 let C_a(x) count marks in its residue class modulo 3^a. The load sum is sum_(a>=1) C_a(x). The minimum D_k centers at k/2 (the sum of mean loads k/3^a). Then, as k->infinity,
```
(k/2-D_k)/sqrt(k)  =>  L = -min_(x in Z_3) G(x),
E[D_k] = k/2 - E[L] sqrt(k) + o(sqrt(k)).
```
Here G is a centered continuous Gaussian field on Z_3 with
```
Cov(G(x),G(y))=3/4 - 3^(-v_3(x-y)), with 3^(-infinity)=0.
```
It is *not* a bank of independent time marks. In particular different first digits have covariance -1/4.

Proof. At any fixed depth B, the multinomial count process has the Gaussian limit by the ordinary finite-dimensional central limit theorem. Let G_B be the centered normalized sum of its first B level fluctuations, constant on depth-B cylinders. Build these compatible Gaussian vectors using the Gaussian bridge on the Haar probability space: for each cell indicator use a centered Gaussian linear functional with covariance inner product minus product of integrals. Each level has at most 3^a such indicators with variances <=3^(-a). The Gaussian maximum tail bound gives expected absolute supremum at most C sqrt(a+1)3^(-a/2). Summing yields a uniformly convergent series a.s. and in L1, hence a continuous G. Its covariance equals the covariance of v_3(Z-x) and v_3(Z-y) for one Haar Z. Each has mean 1/2. Given shared prefix r=v_3(x-y), the joint event at levels a,b has probability 3^(-max(a,b)) if min(a,b)<=r, and zero otherwise. Summing E[product]=2 sum_(a=1)^r 3^(-a)=1-3^(-r), giving the formula.

It remains to justify passing the minimum through *all* depths, including near the exact integer roots where individual load sums are infinite. Put M_(k,B)=min_x sum_(a<=B)(C_a(x)-k/3^a)/sqrt(k). A binomial one-sided Chernoff inequality and union bound over 3^a cells show
```
E max_x (k/3^a-C_a(x))_+ <= C sqrt(k)*sqrt(a+1)3^(-a/2).
```
This bounds uniformly in k the negative part of the full-minus-truncated minimum by the summable tail, after dividing by sqrt(k). For the other direction take a minimizing depth-B cylinder, with count m=C_B. There exists a continuation whose omitted load sum is <=m/2, because the Haar-average load within that cylinder is m sum_(l>=1)3^(-l)=m/2. Thus the positive discrepancy of the minima is <=max_x(C_B(x)-k/3^B)_+/(2sqrt(k)). For fixed B its expectation converges to the corresponding Gaussian maximum: uniform integrability follows from bounded second moments of the finitely many normalized cell counts. The limiting expected maximum is <=C sqrt(B+1)3^(-B/2). Consequently
```
limsup_(k->infinity) E| (D_k-k/2)/sqrt(k)-M_(k,B) |
                 <= C sum_(a>=B) sqrt(a+1)3^(-a/2).
```
At fixed depth the CLT applies to the minimum and expectation by the same finite second-moment bound. Sending B to infinity proves distribution and first moment convergence, not just a finite-tree extrapolation. The field average is zero a.s., so L>=0, and EL>0 since at a single site variance is positive.

The equivalent recursive distribution law is
```
L =_d max_(i=0,1,2) { (sqrt(3)/2)(Y_i-Ybar) + (1/sqrt(3)) L_i },
```
where Y_i are iid standard normals and L_i iid copies of L, independent. It follows from splitting the Gaussian bridge by first digit; the centered child masses have multinomial covariance diag 2/9 and off-diagonal -1/9, the residual sub-bridges are independent and scale by 1/sqrt(3). Each share persists into its whole descendant mean with factor 3/2. Global sign reversal of the Gaussian vector does not change its distribution. This is a self-similar extremal law, not a claim that the real prime rows have independent random residual digits. It applies along the actual allowed sequence of source orders n=Rm as k=n-1 increases.

## 4. Three historical mechanisms
- [S20gi March progressive tournament trie codec](https://github.com/eliottcassidy2000/math/commit/6ce661e8549987a235a4466d3f6e7dea62e1f72f): group common early path-layer prefixes before paying independent suffixes. Here names are ternary addresses and the retained statistic is cumulative occupancy along a path, not a compressed byte count.
- [September Collatz mod-192 inverse automaton](https://github.com/eliottcassidy2000/math/commit/800aff7c1ba909687fb7e56230d2d97531b7ca78): an inverse E step has exactly three free ternary lifts with Haar weight 1/3 after retaining the dyadic address. Here the first split and every descendant split really are independent conditional Haar digits; no Collatz drift or proof follows.
- [Fixed Erdős–Straus rows Gaussian maximum law](https://github.com/eliottcassidy2000/math/commit/3251e893fd7a64308a98764da083b54fb201b198): a fixed categorical bank can have a Gaussian maximum rather than additive normal variance. Here the bank grows over an infinite tree and remains correlated, so the one-sided occupancy bound is the essential additional step. This complements the full-part CRT tail work by distinguishing a sampled law from pointwise primitive normalization.

## Replay
Exact rational tails, with numerator denominator 3^(kd), and direct small-box enumeration. The asymptotic argument is analytic, independent of the checks.
~~~js
function vmax(k){let s=0;for(let x=Math.floor(k/3);x;x=Math.floor(x/3))s+=x;return s}
const K=80,B=Array.from({length:K+1},()=>Array(K+1).fill(0n));for(let i=0;i<=K;i++){B[i][0]=B[i][i]=1n;for(let j=1;j<i;j++)B[i][j]=B[i-1][j-1]+B[i-1][j]}
let pow=[1n];for(let i=1;i<=K*vmax(K);i++)pow.push(pow.at(-1)*3n);
const memo=new Map();function tail(k,d){if(d<=0)return 1n;if(d>vmax(k))return 0n;let key=k+","+d;if(memo.has(key))return memo.get(key);let r=0n;for(let a=1;a<k-1;a++)for(let b=1;b<k-a;b++){let c=k-a-b;if(c<1)continue;let v=[a,b,c],ds=v.map(x=>Math.max(d-x,0));let q=v.map((x,i)=>tail(x,ds[i]));if(q.some(x=>!x))continue;let e=k*(d-1)-v.reduce((s,x,i)=>s+x*ds[i],0); r+=B[k][a]*B[k-a][b]*q[0]*q[1]*q[2]*pow[e]}memo.set(key,r);return r}
function frac(a,b){return Number(a*10n**15n/b)/1e15}
function mean(k){let max=vmax(k),den=pow[k*max],r=0n;for(let d=1;d<=max;d++)r+=tail(k,d)*pow[k*(max-d)];return frac(r,den)}
let data=[3,6,9,12,24,42,53,64,80].map(k=>({k,max:vmax(k),mean:mean(k),deficit:(k/2-mean(k))/Math.sqrt(k),pmax:frac(tail(k,vmax(k)),pow[k*vmax(k)])}));console.log(data);
let num=0;function brute(xs){let a=xs.map(x=>[]);let max=vmax(xs.length),best=Infinity; // min over enough levels via DP
function tri(xs){let g=[[],[],[]];for(let n of xs)g[n%3].push(Math.floor(n/3));if(g.some(x=>!x.length))return 0;return Math.min(...g.map(x=>x.length+tri(x)))}return tri(xs)}
for(let k=1;k<=7;k++){let M=3**Math.max(vmax(k),1);let counts=Array(vmax(k)+1).fill(0n);let xs=Array(k).fill(0);function go(i){if(i===k){counts[brute(xs)]++;num++;return}for(let j=0;j<M;j++){xs[i]=j;go(i+1)}} if(M**k>3e6)continue;go(0);for(let d=1;d<=vmax(k);d++){let r=counts.slice(d).reduce((a,b)=>a+b,0n);if(r*pow[k*d]!==tail(k,d)*BigInt(M)**BigInt(k))throw Error("replay")}}console.log({num,memo:memo.size})
~~~

Not a general Skolem or global arithmetic A/C theorem.
