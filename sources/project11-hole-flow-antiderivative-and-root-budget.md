# One polynomial carries the hole charges, top mark, and packet budget

This takes [the finite-log flow](https://github.com/eliottcassidy2000/absolute-shtuka/blob/acca50f8943be88d454c1869c688e7e2beb38031/sources/project11-split-wild-finite-log-hole-flow.md) and [Euler's half-support rank result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cfc7cdbc771d915143d7e75afbe5d33057ca2de3/sources/project11-finite-log-hole-charge-and-top-mark-rank.md) into an explicit coefficient chart. The new mark is the packet budget modulo p, carried in the same chart as the hole charges and obstruction. This is still the first-wild split determinant interface.

Let m be the packet populations modulo p, as a function on F_p^*. Use the unique interpolating polynomial m(x) of degree ≤p−2. Its canonical antiderivative G has G(0)=0. Then the exact identifications are
```
hole charges                 G(c), c∈H;
packet budget W modulo p     −G′(0);
nontriviality g              [x^(p−1)]G.
```
The higher-moment test is precisely that the first values agree; this common value λ costs one normalized-zero root with first displacement −λ unless λ=0.

To prove the first identity, on functions on F_p^* use the Mellin operator T(f)(c)=Σ_{d≠0} f(d)ℓ(d/c). The monomial x^j, 0≤j≤p−2, has eigenvalue 1/(j+1): summing t^j ℓ(t) over t≠0 selects degree p−1, with factor −1 from the sum. Thus T is the inverse of 1+x∂_x on this canonical basis. Since T(1)=1, the hole charge is c(Tm)(c)=G(c). The two other claims follow by summing m(x) and x m(x) over x≠0, respectively.

## Uniform common-charge chart

Set B(x)=∏_{c∈H}(x−c), k=|H| and D=p−1−2k. If G satisfies the test then every hole is a double root of G−λ. Hence the whole chart is
```
G=λ+B(x)^2 P(x),       deg P≤D,
P(0)=−λ/B(0)^2,
P′(0)=(−W−2B(0)B′(0)P(0))/B(0)^2,
[x^D]P=g.
```
Conversely every such P gives the mod-p solution; require that m=G′ is nonzero on the designated support and that the sum of its least positive residues is exactly the intended integer budget. The last requirement is substantive: a residue budget can hide extra multiples of p.

Since D is even, if the occupied support exceeds the holes by one or more, D≥2. The three marks λ,W,g are then independently prescribable, leaving D−2 coefficients (zero free coefficients at the first strict support size). If they tie, D=0, and both charge and budget are forced by g:
```
λ=−g B(0)^2,        W=−2g B(0)B′(0),        m_u=2g B(u)B′(u).
```
Thus at the tie a nonzero g always forces the spare. The formulas also expose another exclusion: if B′(u)=0 at an allegedly occupied u, that support needs at least one occupied cluster with packet count divisible by p. In the low-budget regime W<p, this excludes it altogether.

## Unequal named charges and an explicit decoder

For arbitrary values λ_c, require G(c)=λ_c and G′(c)=0 at all holes. Also require G(0)=0 and G′(0)=−W. The unique Hermite interpolant of degree ≤2k+1 gives a particular solution. At strict support, the residual polynomial is a multiple of x²B(x)^2 of degree ≤p−1; precisely its top coefficient enforces g. This gives a direct simultaneous decoder from arbitrary hole-charge reads and the two marks without a dense linear solve. At threshold D=2 there is no free polynomial after decoding, so the least-residue budget can be checked by evaluating one explicit polynomial per proposed charge/budget/top triple.

The [Mirimanoff mirror](https://github.com/eliottcassidy2000/math/commit/b3dea1b19f3efa4cc48de8bc8d1efb81a140b4ae) supplies the finite-log kernel, the [marked smoothing witness](https://github.com/eliottcassidy2000/math/commit/6084f3b0f7c77b1e89286fcffa84c32f995aa89d) is the reason to keep the actual common state, and the [square-peg affine cube](https://github.com/eliottcassidy2000/math/blob/99bf424dd5b0107273824beba774caa3f24cccf2/research/square-peg-transverse-four-arc-sharp-noise-threshold.md) is a separate finite-dimensional instance separating an exact joint chart from the existence of a small witness within its parameter bounds. No bound on the terminal weighted null-space follows from the polynomial chart alone.

## Exact least-integer budget at the half-support tie

The coefficient chart gives a finite census with no search over displacement vectors or population partitions. For each k=(p−1)/2 set of holes up to dilation and each g∈F_p^*, calculate the least **positive** representative of each 2g B(u)B′(u), charging p at a zero. This is the cheapest integer population with that residue; all second-digit tests and the named-pair lift survive reducing an occupancy by a multiple of p, provided it remains positive. Dilation weights each count by the orbit size of its support; all g are traversed on the representative.

```
p                        13    17    19    23
minimum packet budget    17    23    38    35
minimum root count      222   392   723   806
labeled minimizers       24    16   144    22
```
At 23 one minimum is H={1,3,4,5,8,11,14,15,17,18,20}, g=2; the populations at the increasing complement are (9,1,3,2,5,1,1,1,7,4,1). The single spare is mandatory. These are exact half-support minima, not global minima. In particular the separate denser witness costs only 460 roots. In all four rows charging p at zero residues adds no minimizers compared with the restricted census that disallows zero residues at occupied sites.

```js
function half(p){const n=p-1,k=n/2,M=x=>((x%p)+p)%p,iv=Array(p).fill(0);for(let u=1;u<p;u++){let v=1;while(u*v%p!==1)v++;iv[u]=v}
const D=Array.from({length:p},(_,a)=>Array.from({length:n},(_,j)=>1<<(a*(j+1)%p-1)));
let best=p*p, nbest=0, example=null, ok=0, empty=0;
for(let mask=1;mask<2**n;mask+=2){const H=[];for(let b=mask;b;b&=b-1)H.push(32-Math.clz32(b&-b));if(H.length!==k)continue;let fix=0;
for(const c of H){let t=0;for(const d of H)t|=D[iv[c]][d-1];if(t<mask){fix=0;break}if(t===mask)fix++}if(!fix)continue;
let Dm=[],U=[];
for(let u=1;u<p;u++)if(!(mask>>(u-1)&1)){let v=1,w=0;for(const c of H){w=M(w*(u-c)+v);v=M(v*(u-c));}Dm.push(M(2*v*w));U.push(u);}
if(Dm.includes(0))empty++;else ok++;for(let g=1;g<p;g++){const m=Dm.map(a=>M(g*a)||p),b=m.reduce((v,w)=>v+w,0);if(b<best){best=b;nbest=0;example={H,U,g,m,b};}if(b===best)nbest+=n/fix;}
}
return {p,best,roots:p*best+1,nbest,ok,empty,example};}
for(const p of [13,17,19,23])console.log(half(p));
```

## Information-set enumeration for the low-support bands

The same chart gives a way to enumerate actual low integer budgets without all multiplicity tuples. Put d=D+1=p−2k. On occupied u the population is the row vector with entries u^j(B²)′(u)+j u^(j−1)B(u), applied to the d coefficients of P, where j=0,…,D. These rows collectively have rank d: vanishing of all populations gives G′ zero on all p−1 nonzero residues, but its degree is ≤p−2. Hence G′=0 and G(0)=0 force P=0. Choose any information set of d independent occupied rows by elimination. Under an integer budget cap W, enumerate only positive counts on those d rows whose sum is ≤W−(k−1); the remaining k−1 occupied rows each cost at least one packet. This makes exactly binom(W−k+1,d) inputs per support instead of binom(W,s), before global residue-budget and top-mark checks. Reconstruct P, reject if g=0, then take least positive residues at the other sites and check the total. To count inventories that cost ≤W<p no adding of p-packets can be relevant. At p=23,W=20,s=12 this cuts the per-support input bank from binom(20,12)=125970 to binom(11,3)=165. This improvement targets the low-support bands; for denser support the complementary hole-flow meet-in-the-middle may be cheaper.
