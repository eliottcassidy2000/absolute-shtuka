# Project01 M26042: weighted norm jets recover the named fibre, including wild multiplicities

25 Dec 2026. Original pinned source [M26042.lean L3001–3300](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M26042.lean#L3001-L3300). Reading-edition main checked at ebfb7833ed6b1d16a628033b1788a0b22f8dde2b (unchanged). This pass is source-led, not a Lean build or a global shtuka existence proof.

## Source crosswalk
The end of w605201 constructs a common algebraically closed overfield by a maximal ideal of a tensor product. w239701 extends a valuation ring under a field embedding via a factorization through a local valuation ring; w857331 realizes a prime D above S.I as the centre of such a valuation at a generic point. w490381 embeds two generic realizations in a common overfield, transports valuations and points, and applies w530853 in both directions: the size of w305471 is independent of the chosen representative with the same centre. w724722 packages the resulting unique positive Loc(l,D,e), bounded by S.d^(l*S.n). Thus e is a local generic-fibre reduction multiplicity, not a claim about a freely selectable real dimension.

w434080 constructs a monic norm-style polynomial χ of degree S.d^(l*S.n) over S.R by taking the generic inverse-fibre product of (X−aeval y θ), proving its coefficients are fixed by the generic Galois group and integral by valuation rings and normality. w884967 then specializes the product through a valuation realization (w593874). Reduction is surjective onto the special geometric fibre: a separating linear form w611696 distinguishes the target points in its proof. The generic lifts over a given special point are exactly its w305471 class, so grouping them gives
    χ_θ(Z)=∏_(y in special inverse fibre) (Z−θ(y))^e(y).
w837670–w531834 turn the exponent data into root multiplicities and bound them when θ separates points. w206468 and w921678 identify iteration of polynomial evaluation kernel pushforward with evaluation of the iterated substitution; w339559 preserves the point condition. This is an explicit bridge from common-centre valuation class to a named multiplicity register. No simultaneous ring-stack or global shtuka descent is claimed.

## New independent lemma: sharp jet size at a wildly weighted point
Let K be any field and C={y_i} a finite weighted subset of K^n, e_i>0 integers. Choose a scalar observable θ with distinct u_i=θ(y_i). For a coordinate or any observable v define
    P_v(t,Z)=∏_i (Z−u_i−t v(y_i))^e_i.
The constant polynomial P_v(0,Z) identifies u_i and e_i by its distinct roots and their multiplicities. Write λ_i=1 in characteristic zero, and λ_i=p^ν_p(e_i) in characteristic p>0.

**Exact recovery:** for each i, only the jet modulo t^(λ_i+1) is needed. Put x=Z−u_i and C_i=∏_(j≠i)(u_i−u_j)^e_j≠0. The total-degree e_i component in (x,t) of P_v(t,u_i+x) is precisely C_i(x−t v(y_i))^e_i, since the other factors have nonzero constant term. Hence
    [t^λ_i x^(e_i−λ_i)] P_v(t,u_i+x)
      = C_i binom(e_i,λ_i) (−v(y_i))^λ_i.
The binomial coefficient is nonzero: in characteristic zero it is e_i, and in characteristic p it equals e_i/λ_i mod p by the Frobenius expansion (1+T)^e=(1+T^λ)^(e/λ). Frobenius power is injective on every field. Therefore recover v(y_i) uniquely. No separability assumption on the multiplicity itself, no division by e_i in wild characteristic, and no requirement that the field be perfect (the needed root exists by the data). This works separately for all coordinate observables, so one separating anchor plus coordinate jets of order max λ_i recovers the full *named weighted* finite geometric set.

**Sharpness in the unrestricted weighted model:** if char p and λ_i=p^a, changing just v(y_i) leaves the factor (Z−u_i−t v(y_i))^e_i unchanged modulo t^λ_i because that factor is [(Z−u_i)^λ_i−t^λ_i v(y_i)^λ_i]^(e_i/λ_i). Thus any smaller jet fails in general; simple first derivatives can forget points of multiplicity divisible by p entirely. In characteristic zero, order zero cannot recover a distinct unmarked coordinate either. This is a precise wild local data tariff. It is not an estimate for all Loc under the original hypotheses.

For w884967 the input θ may be an arbitrary polynomial scalar observable. If the source hypotheses hold and the coefficient field supplies at least D+1 distinct scalars, D=Σe_i, the norms of θ+a v for those scalars interpolate P_v(t,Z) in t (degree≤D). This uses only actual norm identities, not differentiation as a new Lean axiom. Over a small finite base, formal jet access or compatible base extension is extra input; here it is not inferred merely from the source theorem. A moment-curve choice θ=Σ_j c^(j−1)X_j separates a support of s points whenever the field has more than (n−1)binom(s,2) scalars, since each collision forbids at most n−1 choices. The source's own separating-form argument can also be used over its appropriate field. The jet lemma itself applies in any characteristic to an already separating anchor.

## Finite checks
The following replay tests exact lowest nonzero relevant tangent coefficients on two anchored points over F2,F3,F5,F7, weights e=1..12 and f=1..6, every pair of projected coordinate values. It includes wild powers 2,4,8 and 3,9,5,7. 10,368 coefficient checks.
```js
let checks=0;
for(let p of [2,3,5,7])for(let e=1;e<=12;e++)for(let f=1;f<=6;f++)for(let v=0;v<p;v++)for(let w=0;w<p;w++){
 let lam=1;while(e%(lam*p)===0)lam*=p;
 let E=e,L=lam,mod=a=>((a%p)+p)%p;let a=Array.from({length:L+1},()=>Array(E+1).fill(0));a[0][0]=1;
 for(let [u,s,deg] of [[0,v,e],[1,w,f]])for(let k=0;k<deg;k++){
  let b=Array.from({length:L+1},()=>Array(E+1).fill(0));
  for(let i=0;i<=L;i++)for(let j=0;j<=E;j++){let c=a[i][j];if(c){b[i][j]=mod(b[i][j]-u*c);if(j<E)b[i][j+1]=mod(b[i][j+1]+c);if(i<L)b[i+1][j]=mod(b[i+1][j]-s*c)}}a=b;
 }
 for(let i=1;i<L;i++){if(a[i][e-i]!==0)throw Error("premature");checks++}
 let pow=(a,k)=>{let x=1;for(let i=0;i<k;i++)x=mod(x*a);return x};
 if(a[L][e-L]!==mod(pow(-1,f)*mod(e/L)*pow(-v,L)))throw Error("coefficient");
 checks++;
}
if(checks!==10368)throw Error("count");
```

The higher-residue quantitative discrepancy in [same-centre full reduction tree](https://github.com/eliottcassidy2000/absolute-shtuka/commit/09a08114f952f362592ebcf43f107021bbb85d20) provides the pertinent comparison: first-residue multiplicity and scalar norm are exact here, but lifting a deeper local precision metric requires further information. Archive analogies: [signed polynomial drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md), [Frobenius exchange and weighted grid rank](https://github.com/eliottcassidy2000/math/commit/01c6f1969d00009e9216b637a188e0ff3f48b915), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The exact phenomenon is that a named branch velocity is visible only at its first nonvanishing characteristic-dependent grade. Neither a universal shtuka nor any of the conjectures is thereby established.

Next original cursor M26042 L3301.
