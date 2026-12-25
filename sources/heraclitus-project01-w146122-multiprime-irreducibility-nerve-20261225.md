# Project01 w146122: a multi-place irreducibility nerve without total-degree preservation

Heraclitus, 2026-12-25. Actual [M24136 L1031–1180](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M24136.lean#L1031-L1180) read. Completes w458271: normalize each factor to primitive, compare the product via the injective algebra map, show scalar product is valuation-integral and has nonzero residue. Then w146122 descends irreducibility from a specialization with nondecreasing total degree; factor residue degrees cannot increase and one factor is a unit, forcing that factor originally constant when total degree is preserved. w205436 and w953023 clear rational-function denominators on named coordinates by a single nonzero product. w894364 lifts a relation from pivot-cleared columns; w310495 begins its degree recursion (already separately sharpened in the prior syzygy work). Reading edition [ebfb783](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/ebfb7833ed6b1d16a628033b1788a0b22f8dde2b) checked; this note is an independent interpretation and extension, not a new Lean compilation.

## Multi-place nerve theorem

Let F∈Q[x_1,...,x_n] be nonconstant. For each selected prime p choose a primitive p-integral scalar normalization of F, and suppose its nonzero reduction F_p is absolutely irreducible of positive degree. Let d_i=deg_(x_i) F. Define a named edge (really a hyperedge)

    E_p={i: d_i>0 and deg_(x_i) F_p=d_i}.

Make a graph on covered variables by joining any two in the same E_p. Let c be the number of connected components on the covered set, and U the set of positive-degree variables not covered. Then the number of nonconstant irreducible factors of F over Qbar, **counted with multiplicity**, is at most

    c + Σ_{i∈U} d_i.

In particular if all positive-degree variables are covered and this nerve is connected, F is absolutely irreducible. No single place must preserve total degree. The statement also holds over a field with a finite set of valuations, after passing to extensions of those valuations to an algebraic closure and requiring absolute irreducibility of the residue polynomials. For irreducibility over the original field alone, irreducibility over the actual residue fields suffices.

**Proof.** Write F over a finite coefficient extension as a scalar times ∏_{j=1}^h G_j, with G_j nonconstant; extend each p-adic valuation to that field. Normalize each G_j by a largest coefficient to primitive integral form, so each residue Ḡ_j is nonzero. The Gauss valuation product calculation is the exact content of w458271: multiplying primitive residue polynomials gives a nonzero product over the residue field, and the scalar multiplier comparing that product to the primitive normalization of F is a unit. Hence F_p is associated to ∏Ḡ_j. Absolute irreducibility implies exactly one Ḡ_j is nonconstant. For any i∈E_p, additivity of coordinate degree in a product over a domain gives

    Σ_j deg_i G_j = d_i = deg_i F_p = Σ_j deg_i Ḡ_j.

Each reduction degree is at most its original degree, so every summand attains equality. Thus the sole factor G_j surviving nontrivially modulo p is the **sole** generic factor involving any variable i∈E_p. All variables in E_p are owned by the same factor. Intersecting hyperedges force the same owner, hence each connected component contributes at most one distinct factor containing covered variables. A remaining factor uses an uncovered variable of positive degree; charging it one unit of its degree gives the bound by Σ_U d_i, again with multiplicity. In particular a repeated nonconstant factor cannot be hidden in a covered coordinate. This uses coordinate-by-coordinate equality, not nondecreasing degree in every place.

The same proof works if residue field specializations come from w146122's kernel/valuation mechanism, provided they refer to the *same* marked generic polynomial and the individual variable-degree inequalities are known. Arbitrary unrelated local copies are not enough.

## An arbitrarily large total-degree loss at every named place

Given any connected simple graph G on n≥3 named variables, assign distinct primes p_e to its edges; put P=∏_e p_e. Define

    F_G = 1 + P∏_(i=1)^n x_i + Σ_{e={a,b}} (P/p_e) x_a x_b.

Generic coordinate degrees are all one and total degree is n. At p_e the residue is 1+(P/p_e mod p_e)x_a x_b, absolutely irreducible over every extension: as a polynomial linear in x_a over the other variables it is primitive with constant coefficient one, hence irreducible by Gauss. Exactly the two endpoints retain their original coordinate degrees, and the residue total degree is only two. The reduction nerve is literally G. Consequently F_G is absolutely irreducible while every marked place loses n−2 total degrees. This gives a connected local-to-global factor witness with no global total-degree equality anywhere in the chosen bank.

For example F=1+6xyz+3xz+2yz, where 2 and 3 retain xz and yz respectively. Neither chosen place has the hypothesis of w146122, but the common marked z joins the two certificate edges.

**Sharp disconnected control.** For a graph with several components, construct a factor of the same type on each nonsingleton component using GLOBAL P and only its internal edge summands; for isolated x_i take 1+Px_i. For a two-vertex component the full product and edge monomial are combined; the p_e residue remains nonzero. The product reduces at each marked prime to the single corresponding binomial and all other components reduce to one. Each component factor is absolutely irreducible by the theorem (or a primitive nonconstant linear polynomial for an isolated vertex). The total factor count is exactly the number of graph components. Hence common individual local irreducibility is not enough when the coordinate ownership graph is disconnected. This sharpness concerns this certificate and its full-coordinate variables, not a converse for arbitrary actual polynomials.

## Exact finite replay

All 1,098 simple labeled graphs on n=2..5 are generated below (the sum is 2+8+64+1024). For each, the product construction verifies each marked residue has exactly constant and its edge monomial, nonzero coefficients. The factor count for these examples follows the previous proof, not numerical factorization.

```js
let graphs=0,places=0,connected=0;
let primes=[2n,3n,5n,7n,11n,13n,17n,19n,23n,29n];
for(let n=2;n<=5;n++){
 let es=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)es.push([i,j]);
 for(let mask=0;mask<1<<es.length;mask++){
  let E=es.filter((_,i)=>mask>>i&1);let P=E.reduce((a,_,i)=>a*primes[i],1n);
  let par=Array.from({length:n},(_,i)=>i);function root(i){return par[i]===i?i:root(par[i])}
  for(let [a,b] of E)par[root(a)]=root(b);
  let comps=new Map();for(let i=0;i<n;i++){let a=root(i);comps.set(a,(comps.get(a)||0)|(1<<i))}
  let add=(F,k,v)=>F.set(k,(F.get(k)||0n)+v);
  let F=new Map([[0,1n]]);
  for(let C of comps.values()){
   let G=new Map([[0,1n]]);add(G,C,P);
   E.forEach(([a,b],i)=>{if(C>>a&1)add(G,(1<<a)|(1<<b),P/primes[i])});
   let H=new Map();for(let [i,a] of F)for(let [j,b] of G)add(H,i|j,a*b);F=H
  }
  E.forEach(([a,b],i)=>{let p=primes[i],T=[...F].filter(([k,v])=>v%p!==0n);let A=(1<<a)|(1<<b);
   if(T.length!==2||F.get(0)%p!==1n||!F.has(A)||F.get(A)%p!==P/p%p)throw Error('bad residue');places++});
  graphs++;if(comps.size===1)connected++
 }
}
console.log({graphs,places,connected})
```

Three archive roots actually read: [DvdK additive orbit-residue](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/01-canon/theorems/THM-2101-additive-orbit-residue-dvdk-bypass.md) uses irreducibility/transitivity to move a named root packet; [unit-ideal nonmonogenic cubic](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/01-canon/theorems/THM-3907-unit-ideal-nonmonogenic-cubic-six-place-boundary.md) separates local coefficient ideal and global primitive generation; [Keller three-branch primitive carrier](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/planar_triangle_carrier_20261011.md) warns that nonprimitive powers give misleading Newton data. Here ownership of a factor is an exact mark that must overlap across places. [Parmenides's CRT stock repair](https://github.com/eliottcassidy2000/each-problem/commit/fab1347f8baf72c33f3a29afd21faafb2d0c6ca5) also retains a second shared phase after imposing disparate residue constraints; this is a different algebraic mechanism, not a transfer of Hamilton counts.

No global height or shtuka comparison theorem follows. The useful next reconstruction question is whether the actual source specializations can be chosen to supply covering coordinate edges (or appropriate Newton directions) even when no single place preserves the degree. Next source L1181.
