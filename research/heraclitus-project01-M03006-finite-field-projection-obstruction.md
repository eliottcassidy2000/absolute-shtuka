# M03006 projection lemma: finite-field seven-prime obstruction

Original [M03006](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M03006.lean), named [ValuationBoundedGradedSubspaces](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/4519bc8ca7e223b48dbb5d26e9d5467464bdf840/Edition/P/AdditionalResults/V/ValuationBoundedGradedSubspaces.lean), original w718647 = exists_homogeneous_independent_tuple, dependency of [M85859 section model](https://github.com/eliottcassidy2000/absolute-shtuka/commit/882f9691970c50b5c8cd63ad51ba3e0d7ec65d3d). Both source passages were inspected at 10:16 UTC; no Lean build rerun.

The source chooses a nonvanishing center c of a homogeneous relation P: c_0P(c)≠0. Replace t by the n−1 linear combinations c_0t_i−c_it_0; if any valuation makes t_0 strictly larger than all differences, scaling by c_0/t_0 produces a reduction c annihilated by P, contradiction. Thus projection preserves the maximum over every valuation over k. Recurse until homogeneous independence. Infinite k supplies the center; we exhibit why it cannot simply be dropped.

Work over k=F₂, Ω=F₂(t). Use seven monic irreducible polynomials, in binary coefficient-mask notation (constant term lowest bit), 2,3,7,11,13,19,25. They have degrees 1,1,2,3,3,4,4. CRT assigns the vector of residues of a=(a_0,a_1,a_2) modulo each successive prime to the three binary digits of i+1 for i=0,...,6. Explicit hexadecimal coefficient masks are (3c5ed,398c0,33b04). Every nonzero vector of F₂³ occurs, and the three coordinates are F₂-linearly independent (the three coordinate vectors occur).

Let V be their span. Any homogeneous-independent tuple in V has at most two coordinates, since three or more would give two algebraically independent projective ratios in a transcendence-degree-one field. In particular any such candidate is La for a matrix L over F₂ with at most two rows. Its kernel contains a nonzero vector c. At the actual prime whose residue vector equals c, at least one a_i is a unit, while every coordinate of La vanishes in the residue field. In multiplicative convention max|La|<max|a|=1. Hence no homogeneous-independent tuple preserves or dominates the valuation maxima, despite finite projective ratio-field degree (at least one ratio is nonconstant, so F₂(t) is finite over its rational subfield). This is a counterexample to a finite-field extension of the lemma, not to its infinite-field or characteristic-zero hypotheses.

The same finite obstruction can be realized over any finite field by assigning all rational projective points to distinct closed points of the parameter line via CRT. For an individual reduction with a chosen relation P of degree d, field extension to cardinality Q>d suffices to find c=(1,c_1,...,c_{n−1}) with P(c) nonzero: P(1,...) is a nonzero polynomial of degree ≤d in each variable, and induction on variables ensures a nonzero evaluation. The source proof then works in that extension-field chart. This is a sufficient per-step bound, not a full constant-field extension theorem.

Exact replay of the F₂ construction:
```js
const fs=[2,3,7,11,13,19,25],deg=x=>31-Math.clz32(x),mul=(a,b)=>{let z=0;for(;b;b>>=1,a<<=1)if(b&1)z^=a;return z},mod=(a,b)=>{while(a&&deg(a)>=deg(b))a^=b<<(deg(a)-deg(b));return a};let a=[0,0,0];
for(let i=0;i<7;i++){for(let d=2;d<(1<<(Math.floor(deg(fs[i])/2)+1));d++)if(deg(d)>0&&mod(fs[i],d)===0)throw Error("reducible");let P=fs.filter((_,j)=>i!==j).reduce(mul,1),u=1;while(mod(mul(u,P),fs[i])!==1)u++;let e=mul(u,P);for(let j=0;j<3;j++)if((i+1)>>j&1)a[j]^=e;}
if(a.join()!=="247277,235712,211716")throw Error("CRT");
const parity=x=>((x&1)^((x>>1)&1)^((x>>2)&1));
for(let r=0;r<8;r++)for(let s=0;s<8;s++){let c=1;while(parity(r&c)||parity(s&c))c++;if(c>7||a.some((v,j)=>mod(v,fs[c-1])!==((c>>j)&1)))throw Error("kernel");}
```
All 64 two-row matrices fail a named prime. The genuine reduction footprint, not its total size, is decisive. Next: whether place-dependent projection families can glue without introducing new leg defects; no global shtuka descent from this local obstruction.
