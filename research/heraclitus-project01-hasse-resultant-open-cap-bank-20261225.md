# Project01 M26042: characteristic-free finite principal-open bank for multiplicity caps

25 Dec 2026. Original source [M26042 L3301–3600, pinned 0cb509c](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M26042.lean#L3301-L3600). Reading edition main checked unchanged at ebfb7833ed6b1d16a628033b1788a0b22f8dde2b. This is a source crosswalk and independent algebraic result, not an asserted compilation of the Lean project or a global shtuka construction.

## Readout of the source
w318227 commutes iterated polynomial maps with field embeddings; w751280 preserves the named prime evaluation kernel. w581610 and w178878 propagate valuation integrality through polynomials and generated algebras; w020238 moves integrality backwards along iterated finite maps. w623455 preserves strict valuation closeness under a linear form; w605306 extends valuation rings preserving the strict inequality.

w144403 is the *local uniform multiplicity cap* across a principal open neighbourhood of a prime D. It assumes every local inverse branch D' over D has Loc(l,D',e)≤Λ. Choose a form separating the geometric fibre at D; w884967 gives its specialized monic norm polynomial with those exponents. Apply w644965 to get a polynomial ρ outside D on whose principal open all scalar root multiplicities stay ≤Λ. The valuation embedding/reduction argument puts every close point in the same scalar root class; positivity of branch multiplicities bounds the number of physical close points. In contrast w050030 uses the ordinary discriminant criterion for the special separable case, and w083658 begins the discriminant open at level one. The root-cap problem in wild characteristic benefits from Hasse rather than only ordinary derivatives.

## New explicit universal coefficient bank
Let A be a commutative ring, P(X)=X^D+Σ_(i<D)a_iX^i monic, D≥1, and 1≤Λ≤D. Define the Hasse derivatives H_j=Σ_(i≥j) binom(i,j)a_iX^(i−j) (a_D=1), and
    Q(T,X)=Σ_(j=1)^Λ T^(j−1)H_j(X).
Let
    C(T)=Res_X(P(X),Q(T,X)) with the second degree padded to D−1.
The usual monic resultant root-product formula remains valid after any field specialization, even when the second degree drops. Write C(T)=Σ c_iT^i, a finite bank of at most D(Λ−1)+1 scalar polynomial coefficients in A.

**Exact theorem:** at a field specialization the maximum geometric root multiplicity of P is ≤Λ iff at least one c_i is nonzero. Indeed over an algebraic closure C(T)=∏_r Q(T,r)^e_r. This polynomial in T is nonzero iff each root r has some H_j(r)≠0 for j≤Λ. But expanding P(r+U) directly shows its first nonzero Hasse derivative is exactly order e_r, in every characteristic. Thus the desired parameter locus is the union of the principal opens c_i≠0. No evaluation of T over the base field is required, so even a tiny finite field poses no obstacle. In particular at a fixed prime where the root cap holds, any nonzero coefficient yields a single ρ outside that prime with the required uniform root cap on its whole principal open. This gives a concrete independent choice for the scalar step in w144403.

**Degree budget:** the padded Sylvester determinant has D−1 rows from coefficients of P and D rows from Q. Every entry is linear in the a_i (or constant). Thus each c_i has total degree ≤2D−1 in a_i, and degree ≤(2D−1)M in the base variables when all norm coefficients a_i have degree≤M. The T degree is ≤D(Λ−1). For Λ=1 this reduces to the usual discriminant/resultant (H_1=P'); for higher Λ a single ordinary derivative cannot carry the same condition in characteristic p. If field evaluation rather than coefficients is wanted, any D(Λ−1)+1 distinct field scalars suffice by interpolation. This is an exact finite read, not merely a generic-separability assertion.

Together with the preceding [wild multiplicity coordinate jet theorem](https://github.com/eliottcassidy2000/absolute-shtuka/commit/1279d02b568ef73b0fa9182866408888f4cce309), this isolates two separate tasks: detecting a multiplicity upper bound requires one nonvanishing coefficient of a global resultant; reconstructing branch coordinates requires the actual Hasse grade p^ν_p(e). Neither substitutes for the other's named data.

## Exact finite modular replay
For split polynomials with two roots 0,r in F_p, p=2,3,5,7, multiplicities a,b=1..6, all r≠0, and every 1≤Λ≤a+b, verify the resultant root-product test. 3,276 exact coefficient checks.
```js
let checks=0;
for(let p of [2,3,5,7]){let mod=x=>((x%p)+p)%p;
 let mul=(a,b)=>{let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);return c};
 let bin=(n,k)=>{let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a};
 for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)for(let r=1;r<p;r++){let f=[1];for(let i=0;i<a;i++)f=mul(f,[0,1]);for(let i=0;i<b;i++)f=mul(f,[-r,1]);let d=a+b;
 for(let L=1;L<=d;L++){let q=z=>Array.from({length:L},(_,j)=>{let v=0;for(let i=j+1;i<=d;i++)v=mod(v+f[i]*bin(i,j+1)*(z**(i-j-1)%p));return v});let v=[1];for(let i=0;i<a;i++)v=mul(v,q(0));for(let i=0;i<b;i++)v=mul(v,q(r));if(v.some(Boolean)!==(Math.max(a,b)<=L))throw Error("coeff");checks++}
 }}
if(checks!==3276)throw Error("count")
```

Archive connections: [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [primitive direction versus changes in support](https://github.com/eliottcassidy2000/math/commit/4f75802785a8edda442a52c928661392060061b2). The first source theorem already provides an open cap; this strengthens the independent algebraic side with an explicit finite coefficient bank and degree budget, not a claim that the original hidden shtuka definition is complete. Next original cursor L3601.
