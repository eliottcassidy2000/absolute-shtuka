# All joint repairs in the odd trace collar: the actual midpoint, not the nominal intersection

December 22, 2026. Extends [Parmenides's cross-Lagrangian overlap law](https://github.com/eliottcassidy2000/absolute-shtuka/commit/9823dddfaeaff9d7a24612aa990bf0220f03903c) and [our even-collar joint projective span](https://github.com/eliottcassidy2000/absolute-shtuka/blob/112f21b3a9bdac5c56a864ddce25f806b3b82591/research/heraclitus-project03-trace-collar-joint-projective-repair-and-orbit-obstruction.md). The new point is that a repair can change its midpoint even if the original family used only one common midpoint. The correct input is the actual midpoint image of the intersection, which can be strictly smaller.

## Source scope and call ledger

[Original Project-03 M74613](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M74613.lean) (import P.M95339) and [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/89c18719ab6e85eec95ed09d8bcd0a8456d594a8/Edition/P/AdditionalResults/F/FiniteGaloisRestrictionAndPowers.lean) have the exact type crosswalk w107386 = toRatAlgAut, w242266 = exists_finite_galois_restriction, w051271 = exists_pow_fixes_finset. The first theorem uses FiniteGaloisIntermediateField.adjoin and AlgEquiv.restrictNormalHom_apply. The second uses hr, map_pow, pow_card_eq_one' with the finite automorphism-group cardinality. These establish finite marked restriction and a fixing power over Q, NOT an integral fixed order or an absolute shtuka. We use that distinction to ask which local repairs are actually possible before imposing Galois invariance. The local theorem below is independently proved; it is not asserted by this Lean file or tested by a Lean rebuild.

## Exact repair formula

Let O/O0 be a finite extension of complete DVRs, ramification e, residue extension F/k of degree f=2r with |k|=Q, uniformizers pi,t, maximal ideal P. Fix odd conductor a=2m+1, m≥1, q=ceil(m/e). Consider Gorenstein source orders of exact conductor P^a inside O0+P^m. As in the established odd-collar chart, such an order has an r-dimensional middle space W⊂F, and a trace character on J_W (the preimage of W in P^m) whose restriction to P^(m+1) surjects onto t^(-q)O0/O0. It is integral on O0∩P^m; its kernel plus O0 is the order. The product condition is λ(W W)=0, where λ is the leading residue functional on P^(2m)/P^a≅F. If e|m the leading residue of t^q at layer m lies in W. When e|m, the leading trace jump is enforced by that product condition, since the square of the forced base middle element is in W W. When e|2m but e does not divide m, the additional base top-line requirement is instead enforced below by the fact that H already contains O0∩P^m (and hence D annihilates its top image). This retains Neményi's corrected squareclass wall.

Let R_* be the intersection of any nonempty family of such orders. Put
- H=R_*∩P^m (contains P^a and O0∩P^m);
- U=image(H→P^m/P^(m+1))⊂F, u=dim U;
- B=P^(m+1)/(H∩P^(m+1)), b=length_O0 B;
- D=annihilator of the image of H∩P^(2m) in F, h=dim D.

The restriction sum D is precisely the span of the original top trace coefficient forms, since on the top layer the common kernel is their joint kernel. Crucially U can be STRICTLY smaller than the intersection of the input W_i: a vector in all W_i need not admit a common deep correction. Compute U as the kernel of the joint lift obstruction into the cokernel of the deep-character map (Erdős's three-level formulation).

For each r-plane W containing U put
```
d_W = dim_k { lambda in D : lambda(x y)=0 for all x,y in W }.
```
The number of conductor-preserving Gorenstein collar repairs containing R_* and having midpoint W is exactly
```
Q^(b+r-u-h-q+1) * [d_W]_Q,
where [d]_Q=(Q^d-1)/(Q-1).
```
The total is the sum over all such W. Empty summands are zero. Equivalently sum over nonzero projective lambda∈P(D) the number of maximal isotropic r-planes for the symmetric trace form B_lambda(x,y)=lambda(xy) containing U, multiplied by the common power of Q above. In particular the leading form and actual midpoint, not merely the common pair distances or the nominal midpoint intersection, decide which geometrical charts can repair a family.

### Proof
J_W/H is a finite O0-module of length b+r−u: its map onto W/U has kernel exactly the deep quotient B. The top layer modulo H is a k-space of dimension h, independently of W. Duality with K/O0 (K=Frac(O0)) gives Q^(b+r−u) homomorphisms. Every prescribed functional λ∈D on the top layer extends, and each has Q^(b+r−u−h) lifts. This follows from the injectivity of the divisible module K/O0 over a DVR, or the elementary cyclic-summand duality on finite quotients.

A lift with nonzero λ satisfying λ(W W)=0 has exactly image t^(-q)O0/O0. Indeed P^(m+1)/P^a is killed by t^q and P^(2m)⊂t^(q−1)P^(m+1). Thus the image of the deep part has length exactly q. If e does not divide m, J_W/P^a is itself killed by t^q. If e divides m, then t^q J_W lies in P^(2m), and its residual image is the product of the fixed base leading element (in U⊂W, since H contains O0∩P^m) with W. The product condition makes the character vanish on that image. Thus the whole image has length q in either case.

Since the deep map is surjective, its kernel in J_W projects onto all of W. Adding O0 gives an order with the indicated midpoint: products of nonbase elements have leading residues in W W at layer 2m and all higher terms vanish. The top functional is nonzero, so exact conductor is a. Its colength is fm+r: J_W has that colength, the character costs q, and adding O0 refunds q. An order of conductor a and colength fa/2 is Gorenstein here: the trace dual contains an element z of valuation −different exponent−a by exact conductor and trace duality. The inclusion zR⊂R^vee becomes equality by the colength identity. Conversely every Gorenstein repair is captured by its trace generator and has this product condition, actual midpoint W and kernel containing H. Two surjective characters on J_W have equal kernel exactly when related by a unit of O0/t^q. Such multiplication acts freely, of size (Q−1)Q^(q−1). Count the Q^(d_W)−1 nonzero allowed top marks and divide the lift count by this unit size, giving the formula.

This proof also explains why replacing U by intersection W_i gives an incorrect completeness claim: it misses other midpoint spaces which contain the actual lifted intersection.

### Counting the geometric factor
For any nonzero λ, write λ(x)=Tr_(F/k)(c x). The bilinear form is nondegenerate since multiplication by c is invertible and the finite-field trace pairing is perfect. If U is not totally isotropic there are no repairs on this line. In odd characteristic, if the form is split, quotienting by U gives a split orthogonal space of dimension 2(r−u); its maximal isotropic count is 1 at dimension0 and 2*product_{i=1}^{r−u−1}(Q^i+1) otherwise (count complete isotropic flags, or use the two families of maximal planes). A nonsplit form has no r-plane. In characteristic two set z=1/sqrt(c); B_lambda(z,z)=Tr(1)=0, and B_lambda(x,x)=Tr(sqrt(c)x)^2. All isotropic r-planes lie in z^perp and must contain z. Add z to U, then count maximal isotropic planes in the symplectic quotient of z^perp by its radical, with the prescribed image. If U is isotropic, this gives product_{i=1}^{r−dim(U+k z)}(Q^i+1) (empty product1). These familiar finite flag counts are optional for the main exact kernel formula, which works directly even without this reduction.

## A genuine disappearing-middle fixture

Take m=1, e≥3, f=2. For example the equal-characteristic extension F_(Q^2)((pi))/F_Q((t)), t=pi^e, with e coprime to characteristic, realizes the whole finite chart. In the two-layer quotient, each of Q+1 middle lines W determines exactly one projective λ by λ(W²)=0, and each such pair has Q lift choices. When Q is odd, the map W→W² on projective lines is exactly two-to-one; when Q is even it is a bijection. Thus there are Q(Q+1) orders, grouped by λ into clusters of 2Q for odd Q and Q for even Q.

For two DISTINCT orders with the same λ, their actual intersection has zero middle image U, even if their W labels coincide: differing lift digits prevent a common correction. If their W labels differ the midpoint intersection was already zero. In either case the deep common kernel is ker λ and all repairs are exactly the whole λ-cluster. In odd characteristic this means two distinct lifts with IDENTICAL nominal middle line can repair using the other line: an explicit undercount by Q if one treats nominal rather than actual middle geometry as compulsory.

For two orders with different λ, their middle lines are different, their deep intersection is zero, and the repair hull is the entire collar. Thus the two nontrivial hull sizes are 2Q and Q(Q+1) for odd Q, Q and Q(Q+1) for even Q. Exact finite replay for Q=2,3,5,7,11 checked every distinct pair: respectively 15,66,435,1540,8646 pairs, no discrepancies.

```js
for(let p of [2,3,5,7,11]){
 const mod=x=>(x%p+p)%p,dec=x=>[x%p,Math.floor(x/p)],enc=(a,b)=>mod(a)+p*mod(b);
 const sq=new Set(Array.from({length:p},(_,i)=>mod(i*i))),d=Array.from({length:p},(_,i)=>i).find(x=>!sq.has(x))??1;
 function mul(x,y){let [a,b]=dec(x),[c,e]=dec(y);return p===2?enc(a*c+b*e,a*e+b*c+b*e):enc(a*c+d*b*e,a*e+b*c)}
 let scalar=(a,u)=>{let [x,y]=dec(u);return enc(a*x,a*y)};
 let lines=[...Array.from({length:p},(_,i)=>enc(1,i)),enc(0,1)],orders=[];
 for(let u of lines){let [a,b]=dec(mul(u,u));let l=enc(-b,a),[l0,l1]=dec(l);let n=l0||l1,iv=Array.from({length:p},(_,i)=>i).find(i=>mod(i*n)===1);l=scalar(iv,l);[l0,l1]=dec(l);
  for(let c=0;c<p;c++){let S=new Set;for(let alpha=0;alpha<p;alpha++)for(let v=0;v<p*p;v++){let [x,y]=dec(v);if(mod(l0*x+l1*y)===mod(alpha*c))S.add(scalar(alpha,u)*p*p+v)}orders.push({u,l,c,S})}
 }
 let n=0,hist={};for(let i=0;i<orders.length;i++)for(let j=i+1;j<orders.length;j++){let A=orders[i],B=orders[j],H=[...A.S].filter(x=>B.S.has(x)),rep=orders.filter(R=>H.every(x=>R.S.has(x))).length,expect=A.l===B.l?(p===2?p:2*p):p*(p+1);n++;hist[rep]=(hist[rep]??0)+1;if(rep!==expect)throw Error("mismatch")}
 console.log(p,orders.length,n,hist);
}
```

## Archive crosswalks
* [Twelve marked arithmetic-star Lagrangians](https://github.com/eliottcassidy2000/math/commit/0c0f4d3237e7aecca6644617b8c31a395a3d8db0): continuation weight and Grassmann distance differ. Our two identical nominal middle lines can acquire a different repair sheet through a deep character loss.
* [Projective coalition dual conic](https://github.com/eliottcassidy2000/math/commit/201ddbbf970702f816fcc86c1c307daadf8569fe): uniform point weights can conceal projectively admissible incidence marks; here sum over actual allowed coefficient lines rather than counting an anonymous scalar dimension.
* [Even-intersection quadratic lifting](https://github.com/eliottcassidy2000/math/commit/c1216e872647dee7bc9f5515e1837c1edb4b604e): the quotient by a radical changes the genuine lifting classification. Here the actual middle projection and the deep quotient jointly govern the lift, not the nominal middle overlap alone.

The result extends Parmenides's geometry-plus-character distance and Erdős's joint-lift cokernel by counting all possible midpoint-changing repairs. It is a local algebra theorem. Frobenius-equivariant selection of a repair, global comparison and the entropy/height axioms remain separate.
