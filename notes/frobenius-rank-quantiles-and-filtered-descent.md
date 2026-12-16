# Rank quantiles descend whole filtrations, not just one subobject

This extends the [completed Frobenius fixed-locus theorem](completed-frobenius-fixed-locus-and-rank-median.md) in the same Project Zeros measured-lattice interface. It is not a new Lean formalization or an assertion that these ranks reproduce the source's arithmetic height or entropy.

Let G be a compact group acting as in that theorem. Write μ for modular mass and d for the rank metric; averages below use Haar probability. For 0<t<1 let Q_t(X) be the **greatest** maximizer of
```
f(t,X;Y) = average_g μ(Y ∧ gX) − t μ(Y).
```
At t=1/2 this is the greatest rank median. For the coefficient action, Q_t lies in the closed smaller-field image, not merely at small distance from it. The interval of thresholds has a concrete role: it produces a decreasing filtration with the original mass exactly recovered upon integration.

## The exact dictionary

1. **Filtrations descend coherently:** X≤X' implies Q_t(X)≤Q_t(X') for every t. At any fixed threshold, an entire input flag or diagram of inclusions can therefore be repaired simultaneously. At t=1/2 each node takes its nearest descended value, so this also minimizes every nonnegative weighted sum of the nodewise distances among repairs that respect the input inclusions.
2. **Threshold structure and exact mass:** t↦Q_t(X) is decreasing. Its endpoint limits are the orbit join (t↓0) and the orbit meet (t↑1). Its mass integrates to μ(X).
3. **1-Lipschitz in integrated rank distance:** ∫d(Q_t(X),Q_t(X')) dt≤d(X,X'), and equality holds if X≤X' or X'≤X. A single chosen threshold need not be 1-Lipschitz and need not preserve joins or meets.
4. **Direct sums are exact:** for invariant complementary summands, Q_t(X_A⊕X_B)=Q_t(X_A)⊕Q_t(X_B). This is an additive compatibility, not a statement about tensor products.
5. **Equivariance:** any mass-preserving lattice automorphism normalizing G commutes with Q_t. In particular one can preserve a marked invertible matrix symmetry when it commutes with the coefficient action. For arbitrary lattice preimages or noninvertible images no such claim follows.

## Proof

Existence, greatest choice, and G-fixity follow from the supermodular maximization proof in the preceding note, unchanged after replacing 1/2 by t. For X≤X' and Y≤Z, modularity and
```
(Z ∧ gX) ∨ (Y ∧ gX') ≤ Z ∧ gX'
```
show that f(t,X';Y)−f(t,X;Y) is increasing in Y. Thus, if Y maximizes for X and Z maximizes for X', supermodularity and increasing differences give
```
f(t,X;Y)+f(t,X';Z) ≤ f(t,X;Y∧Z)+f(t,X';Y∨Z).
```
Both right terms are bounded by the matching maxima, so Y∨Z is again a maximizer for X'. With greatest Z this forces Y≤Z. The same proof comparing t' to t with t'<t works since f(t',X;Y)−f(t,X;Y)=(t−t')μ(Y) is increasing; hence t↦Q_t decreases. Equivariance follows by transporting the optimization; normalization of G preserves the orbit measure.

Clip maximizers to the orbit hull: clipping leaves all gX intersections unchanged and decreases the mass penalty unless they were already inside. Dually add the orbit core: adjoining the core increases each intersection mass by exactly the increase in total mass, so f strictly increases unless the core was already contained. The monotone endpoint limits exist by metric completeness. At t↓0 the limiting objective is maximized with value μ(X), hence the limit contains every gX. At t↑1 the limiting objective is 0, hence the limit is contained in every gX. In both arguments integral equality implies pointwise equality because the orbit map is continuous and Haar probability has full support.

Put P(t)=max_Y f(t,X;Y). It is convex and Lipschitz on [0,1], with P(0)=μ(X), P(1)=0. Comparing the optimizer at t against t+h shows −μ(Q_t(X)) is a subgradient at t, hence equals P'(t) almost everywhere. The integral of its negative is exactly μ(X). A monotone rank-lattice path is metric-continuous at continuity points of its mass, so the distance integrals are well defined. For comparable inputs, use monotonicity of Q and subtract the two mass integrals. For arbitrary inputs, route through X∧X' and sum the two comparable distances; modularity gives the claimed input distance.

For direct sums write A,B for invariant complementary summands. Let π_B Y=(Y∨A)∧B. Modularity gives μ(Y)=μ(Y∧A)+μ(π_B Y). Applied to Y∧g(X_A⊕X_B), and using monotonicity of π_B, this splits its mass into an A-term and a B-term bounded by the two separate intersections. Consequently the objective of Y is at most the sum of objectives at Y∧A and π_B Y. The decomposed pair of greatest maximizers attains this bound. Any maximizer Y must have those two projections individually optimal, and the symmetric argument shows π_A Y≤Q_t(X_A) as well. Therefore Y lies inside the decomposed greatest optimizer.

## Where ordinary functoriality fails

In F₈³ take a with a³+a+1=0. At t=1/2, the greatest median of the line (a,1,0) is the rational coordinate plane spanned by e₁,e₂, whereas that line meets e₁ in zero. Thus greatest-median descent does not respect meets. The line (a²,a,1) has three independent conjugates, so its median is zero, whereas its join with e₁ has greatest median the full space. These failures are not numerical approximation: fixed-space optimization really changes the meet/join relations. In the Boolean special case Q_t is just thresholding orbit occupancies of marked bits; in the subspace lattice the whole comparison geometry is needed.

## Exact replay

Frobenius has order 3 and ranks are at most 3, so all objective crossing thresholds occur at multiples of 1/18. Check one midpoint on each subinterval. The replay checks all 148 input masses and all 21,904 ordered pairs, finds equality on all 1,098 comparable pairs, and finds strict contraction on 19,044 ordered pairs.

```js
function mul(a,b){let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&8)a^=11;}return c}
function scale(a,v){return mul(a,v&7) | (mul(a,(v>>3)&7)<<3) | (mul(a,v>>6)<<6)}
const bits=Array.from({length:512},(_,i)=>1n<<BigInt(i));
const all=(1n<<512n)-1n;const size=new Map([[1n,0],[all,3]]);
const line=[];
for(let v=1;v<512;v++){let u=0n;for(let a=0;a<8;a++)u|=bits[scale(a,v)];line[v]=u;size.set(u,1)}
for(let v=1;v<512;v++)for(let w=v+1;w<512;w++){
 if(line[v]&bits[w])continue;let U=0n;
 for(let a=0;a<8;a++)for(let b=0;b<8;b++)U|=bits[scale(a,v)^scale(b,w)];size.set(U,2);
}
function frob(U){let V=0n;for(let i=0;i<512;i++)if(U&bits[i]){let x=i&7,y=(i>>3)&7,z=i>>6;V|=bits[mul(x,x)|(mul(y,y)<<3)|(mul(z,z)<<6)]}return V}
function dist(U,V){return size.get(U)+size.get(V)-2*size.get(U&V)}
const subs=[...size.keys()], fixed=subs.filter(U=>frob(U)===U);
const join=(U,V)=>fixed.filter(W=>!((U|V)&~W)).reduce((a,b)=>a&b,all);
const Q=new Map();
let mass=0;
for(const U of subs){
 const orbit=[U,frob(U),frob(frob(U))], qr=[];
 for(let j=0;j<18;j++){
  let best=-1e6, answer=1n;
  for(const V of fixed){
    let score=12*orbit.reduce((s,W)=>s+size.get(V&W),0)-(2*j+1)*size.get(V);
    if(score>best){best=score;answer=V;}else if(score===best)answer=join(answer,V);
  }
  if(j>0&&(answer&~qr[j-1]))throw Error('level order');
  qr.push(answer);
 }
 if(qr.reduce((s,V)=>s+size.get(V),0)!==18*size.get(U))throw Error('mass');
 Q.set(U,qr);mass++;
}
let strict=0, equal=0, comp=0,maxGap=0;
for(const U of subs)for(const V of subs){
 let dq=Q.get(U).reduce((s,X,j)=>s+dist(X,Q.get(V)[j]),0), target=18*dist(U,V);
 if(dq>target)throw Error('distance');
 if(dq<target)strict++;else equal++;
 if(!(U&~V)){comp++;if(dq!==target)throw Error('comparable equality');}
 maxGap=Math.max(maxGap,target-dq);
}
if(mass!==148||strict!==19044||equal!==2860||comp!==1098||maxGap!==36)throw Error('census');
console.log({mass,strict,equal,comp,maxGap});

```
