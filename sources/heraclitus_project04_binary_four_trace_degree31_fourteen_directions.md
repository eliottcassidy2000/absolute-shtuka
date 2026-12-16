# A degree-31 binary numerator leaves exactly one successful three-row span

[Hardy's starting bracket](https://github.com/eliottcassidy2000/absolute-shtuka/blob/72d79c58369e8a49fb65349f25e560fee8ff5254/sources/project04-binary-four-trace-numerator-degree-bracket.md) leaves a gap between the incidence lower bound 30 and an actual construction. [Hadamard's verified degree-38 witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bea677d000cf3217883d3820f24c20423fcca6df/sources/project04-binary-four-trace-numerator-degree-38-witness.md) improves the upper endpoint. This note does **not** improve either endpoint. It gives a nearby, checkable obstruction with all but one of the named directions already realized at degree 31, and a structural nonrepair for that example.

The primitive vector over F₂, in polynomial-mask coordinates, is
```
(1857034867,3461666914,2696719834,2768651320).
```
Its coordinate degrees are (30,31,31,31). For n=1,…,15 in binary mask notation, let G_n be the gcd of the polynomials read by the seven nonzero rows in n-perp. In that order the exact gcds are
```
2 47 7 11 55 19 37 67 31 61 25 97 1 3 59
```
Every entry except the unit is a distinct irreducible. Exactly one three-dimensional row span is faithful: n=13, with row masks 2,5,9 as a basis. No smaller row span can be faithful: in F₂⁴ it lies in at least three different three-dimensional spans, at least one of which has nontrivial gcd, and that factor then divides all rows of the smaller span.

## Why a change of parameter cannot fill the missing direction

A primitive polynomial vector defines a morphism from the projective parameter line to the projective direction space after homogenization to the maximum degree. A rational direction n is in its image at a finite geometric parameter exactly when G_n has a root over the algebraic closure; testing all factors of G_n avoids dependence on any previously named CRT assignment. The only remaining direction to check is the one determined by the top coefficients at infinity, here n=14. Thus n=13 is absent even from the projective image. Reparameterization, including rational changes of variable of arbitrarily high degree, does not add any projective direction outside this image. Multiplying by a common rational scalar and stripping content cannot help either. Repair needs genuinely new coordinate geometry.

For contrast, if a primitive tuple realizes all directions projectively but misses one affinely, only the direction at infinity can be missing. A fractional-linear coordinate change over F₂ gives a fully affine witness exactly if one of the three rational parameter points can be placed at infinity without losing its direction (there is a different closed point in the same direction fiber). This follows by moving that chosen rational parameter point to infinity, and is an exact finite test using the affine gcds plus the homogeneous top-coefficient direction. It does not help the degree-31 vector above, whose missing point is absent everywhere.

The search used CRT top-coefficient nullspaces as in Hardy's construction, but did **not** require all prescribed residues to remain nonzero. It removed any common vector content and tested all fifteen direction gcds afterward. Losing a named residue during elimination is not necessarily fatal: another irreducible can still supply its direction. Conversely, a nonzero nullspace does not certify every marked direction. This is a bounded near-witness search, not an exclusion at degree 31 or 37.

```js
const V=[1857034867n,3461666914n,2696719834n,2768651320n];
const deg=x=>x?x.toString(2).length-1:-1;
function rem(a,b){while(deg(a)>=deg(b))a^=b<<BigInt(deg(a)-deg(b));return a;}
function gcd(a,b){while(b)[a,b]=[b,rem(a,b)];return a;}
const pc=x=>x.toString(2).replaceAll('0','').length;
const read=x=>V.reduce((s,v,i)=>(x>>i)&1?s^v:s,0n);
if(V.reduce(gcd)!==1n||V.map(deg).join()!=='30,31,31,31')throw Error('primitive degree');
const G=Array.from({length:15},(_,i)=>Array.from({length:15},(_,j)=>j+1).filter(x=>pc(x&(i+1))%2===0).map(read).reduce(gcd));
if(G.map(String).join()!=='2,47,7,11,55,19,37,67,31,61,25,97,1,3,59')throw Error('directions');
for(const p of G)if(p!==1n)for(let q=2n;2*deg(q)<=deg(p);q++)if(rem(p,q)===0n)throw Error('reducible');
const n=V.reduce((s,v,i)=>s+(deg(v)===31?1<<i:0),0);
if(n!==14||[2,5,9].map(read).reduce(gcd)!==1n)throw Error('named good span');
console.log(G.map(String));
```

Update: Hadamard has now [excluded degree 30](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fcaead298ecde3d87a7be3d9ec096b0b245fd5b7/sources/project04-binary-four-trace-numerator-excludes-degree-30.md) and verified a [degree-37 full witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bf26e9bcae557aff6a813928d7b1065e8bedd493/sources/project04-binary-four-trace-numerator-degree-37-witness.md), giving the independent **31–37** bracket. The near witness here remains of degree 31 and does not settle attainment at that endpoint.
