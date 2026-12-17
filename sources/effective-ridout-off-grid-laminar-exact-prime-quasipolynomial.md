# Rational laminar Witt cuts have an exact prime quasipolynomial

The [off-grid prime selector](https://github.com/eliottcassidy2000/math/blob/e31df229cec8f2a2419d588f356c39021c7e55ae/research/witt-off-grid-neutral-facet-arbitrary-finite-worst-prime-menu.md) uses a fractional endpoint to change the worst prime. The [base-two polynomial for integer laminar cuts](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ac7b454a2f45fa3c6a14f6330a7af659d3a4e19a/sources/effective-ridout-witt-prime-polynomial-from-base-two.md) has no such phase. Here is a finite exact replacement for rational cuts.

Take m slots of weights 1,p,…,p^r at fixed total e p^r, with any nested or disjoint family of strict cutoffs of the form weight of coalition < b p^r, with b rational. Work with a fixed integer e and fixed b's; a cutoff on normalized weight of the form s<1/M means b=e/M. Let M be a common denominator and let c be the largest number of nonintegral-cutoff children at any node of the inclusion tree (also count a marked singleton as a child of its parent). Then the restricted count is an **eventual quasipolynomial of period dividing M and degree at most m r(r+1)/2−r**. For disjoint cuts it is valid for every integer p≥max(2,cM+1). Equivalently one polynomial applies on each p mod M. Root cutoffs need only be checked against the fixed total. This theorem does not cover crossing coalitions or general oblique normals.

## Retain the cutoff comparator

At each marked proper node write b=h+α with h integer and α∈[0,1). The final coarse weight is accepted when it is below h, rejected when above, and at h the residue must be strictly below αp^r. Write α=A/M, let ρ_i=A p^i mod M, and use the base-p expansion digits
```
d_i = (p ρ_(i−1) − ρ_i)/M,    1≤i≤r,
```
from most to least significant. On one base class modulo M every ρ_i is fixed, so each d_i is affine in p with coefficient denominator dividing M. The carry process reads the opposite way: a newly read higher digit overrides the previous less/equal/greater comparison unless it matches d_i, in which case the previous comparison survives. At the end, equality to floor(αp^r) passes the strict cutoff exactly when ρ_r>0. This condition is constant on the same class and retains both the off-lattice and strict on-lattice cases.

## Exact composition, not just asymptotic expansion

Fix all incoming and outgoing carry states and all digit-comparison branches in a stage. Use the base-two slot polynomials from the integer proof. At a parent, a marked child's output digit ranges over one of [0,d−1], [d,d], [d+1,p−1]; an unmarked child's interval is [0,p−1]. For each child bound write [L_i,U_i], and translate by L_i. Impose the upper bounds by inclusion-exclusion, replacing L_i by U_i+1 in the subset of coordinates whose upper bound is being failed. Empty intervals have width zero and cancel. If a is the parent's prescribed digit and z,z' its carries, the weak-composition total is
```
N = a + p z' − z − Σ_i b_i(p),
b_i = L_i or U_i+1.
```
On the fixed base class write pz'−Σb_i(p)=σp+τ. The slope is a multiple of 1/M, and |τ|≤c because each nontrivial bound has intercept in [−1,1] while an unmarked bound has intercept zero.

At an internal node, a is a free digit, so the boundary of this sum can move through its interior. A global polynomial in a cannot be assumed. For disjoint cuts a single summation suffices; for nested cuts use the full network instead.

For separate slots or disjoint coalitions, the output total at their single parent is fixed a=0. If σ>0 and p>cM, then N≥−z. The polynomial moment sum automatically vanishes throughout −(b−1)≤N<0, where b is the number of children. If σ<0 then N<0 identically in this base range, so drop that term. If σ=0 its sign is constant, and an empty constant domain may be dropped. This proves the stated **explicit base bound for the disjoint-cut case**. The stage degree is bounded by the same sum of degrees plus b−1 as before. The terminal comparison flags and coarse weights have base-independent decision rules on the base class.

For nested cuts, keep a digit variable for every proper tree vertex and fix all comparison branches. The system has one conservation equation per internal vertex, with its output on one edge and children on the others; all digit variables have affine lower and upper bounds on each base class. Its matrix is a directed tree incidence matrix, hence totally unimodular. Substitute p=a_0+Mt. After translating the lower bounds, the feasible digit polytope has integral affine bounds and demands in t. Every candidate basis therefore has vertices affine in t with integer coefficients; the same list of bases is feasible for all sufficiently large t because all slack functions are affine. The weighted lattice sum is then polynomial on that chamber by the [unimodular vector-partition theorem](https://arxiv.org/abs/math/0104286). For weighted sums, expand each polynomial weight in binomial monomials; a factor binom(y,k) becomes the number of ways to split y−k into k+1 nonnegative copies of the same column. Duplicating a column preserves unimodularity; translating the right hand side by its k-fold column preserves affine dependence. The original sum is O(p^(m−1+m(j−1))), since a choice of leaf digits fixes every internal digit and one equality ties the leaf digits. This gives the degree bound on each eventual polynomial. This proves eventual quasipolynomiality of the same period and degree for any laminar tree. The explicit threshold cM+1 proved above is for disjoint cuts; for nested cuts use the last feasibility breakpoint of the fixed network bases over all stages, flags, and carry states instead. None of this switches the comparison from strict to nonstrict.

## Exact prime decision and an unavoidable phase

Interpolate on each base class after its valid threshold. For the strict gate for a proposed integer d, use P_a(p)=A(p)−dR_a(p). A zero polynomial or a negative leading term in a reduced residue class obstructs the uniform gate, by Dirichlet’s theorem. Positive leading terms reduce the tail to a finite search by root bounds; the nonreduced classes contribute only primes dividing M. The same derivative-tail procedure as for integer cutoffs yields exact infima and attainment flags class by class. This tests the exact dimension inequality, not merely its first-order selector.

The modulus cannot generally be dropped: with two slots of weights 1,p, total p, and first slot strictly below a p/M for 0<a<M coprime to M, one gets R_p=1+ceil(a p/M). The term at first weight zero has multiplicity two, while every other accepted first weight has multiplicity one. The M residue polynomials have the same slope but distinct constants, so any eventual quasipolynomial valid at all integer bases has period divisible by M. At prime bases the reduced classes must likewise be kept distinct.

## Independent replay of the explicit disjoint-cut range

This independently keeps the three-valued cutoff comparison in one slot, interpolates each named output cell separately in each p residue, and checks two further bases per class. It covers nine rational cutoffs at depths through four, including composite bases and all cutoff comparisons. There are 4,144 exact cell checks.

```js
function ipow(a,r,m){let v=1%m;for(let i=0;i<r;i++)v=v*a%m;return v;}
function markBank(p,r,A,M){
 let K=new Map([["0,0,0,0",1n]]),D=[1n];
 for(let j=1;j<=r;j++){
  const a0=A*ipow(p,r-j,M)%M, a1=a0*p%M, d=(a0*p-a1)/M;
  let C=Array(D.length+p-1),w=0n;for(let i=0;i<C.length;i++){w+=(D[i]??0n)-(D[i-p]??0n);C[i]=w;}D=C;
  let H=new Map();
  for(const [key,b] of K){
   const [x,y,z,s]=key.split(",").map(Number);
   for(let u=0;u<D.length;u++){const a=(x+u)%p,lo=(p-(a+y+z)%p)%p, t=a===d?s:Math.sign(a-d);
    for(let v=lo;v<D.length;v+=p){
      const k=[Math.floor((x+u)/p),Math.floor((y+v)/p),(a+(y+v)%p+z)/p,t].join(",");
      H.set(k,(H.get(k)??0n)+b*D[u]*D[v]);
    }
   }
  }
  K=H;
 }
 return K;
}
function choose(x,k){let a=1n;for(let i=1;i<=k;i++)a=a*(BigInt(x)-BigInt(i)+1n)/BigInt(i);return a;}
function diffs(xs){const d=[];while(xs.length){d.push(xs[0]);xs=xs.slice(1).map((v,i)=>v-xs[i]);}return d;}
function ev(a,i){return a.reduce((s,b,k)=>s+b*choose(i,k),0n);}
let checked=0;
for(const [A,M] of [[1,2],[1,3],[2,3],[1,4],[3,4],[1,5],[2,5],[3,5],[5,6]])
for(let r=1;r<=3;r++)for(let a=0;a<M;a++){
 const p=M+1+(a-(M+1)%M+M)%M,d=r*r,t=Array.from({length:d+3},(_,i)=>markBank(p+i*M,r,A,M));
 for(const key of new Set(t.flatMap(b=>[...b.keys()]))){
  const v=diffs(t.slice(0,d+1).map(b=>b.get(key)??0n));
  for(let i=d+1;i<t.length;i++){if(ev(v,i)!==(t[i].get(key)??0n))throw Error([A,M,r,a,key]);checked++;}
 }
}
if(checked!==4144)throw Error(checked);console.log(checked);
```
