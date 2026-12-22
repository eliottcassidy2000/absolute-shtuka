# Field multiplication quadratic pencil: all-degree exact zero-free linear corrections

22 December 2026. Extend the F8 anisotropic explanation in [Erdős's six-dimensional three-polar wedge certificate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5848a633893024d4791ae769153702d2587941fd/research/erdos-project03-three-polar-six-dimensional-exact-wedge-lift.md). This proves a closed theorem for the literal extension-field multiplication pencil in every dimension, not for every polar pencil.

## Result

Let F=F_(2^d), q=2^d, and let L,M:F->F be F2-linear. Then

 x y + L(x)+M(y)=0 iff (x,y)=(0,0)

exactly when L(x)=a x² and M(y)=b y², with Tr_F/F2(ab)=1. In particular there are EXACTLY q(q-1)/2 zero-free corrections, and every nonzero output fiber has q+1 points. At d=1,2,3,4 this gives 1,6,28,120. The d=3 count28 is the previous globally minimum positive count, attained by this actual field carrier. At larger d the theorem gives an upper bound on the minimum positive count across arbitrary pencils, not a universal lower bound or an existence theorem for all pencils.

For any finite field of odd characteristic and F_p-linear corrections to xy, no such zero-free correction exists; characteristic two is genuinely essential.

## Proof

First L and M must be bijective by setting y or x equal to zero. Fix x≠0. The map y -> M(y)+xy must be singular, else it hits L(x) and supplies a forbidden solution. Therefore M(y)/y, y≠0, hits every nonzero x, and is necessarily a bijection F*->F*. Similarly L(x)/x permutes F*. For arbitrary odd p, each ratio is constant on the p-1 nonzero F_p multiples of its argument, so it cannot cover all F*; this proves the odd-characteristic claim.

Now classify any F2-linear map M whose ratio permutes F*. Write its unique linearized expansion M(Y)=sum_(i=0)^(d-1) m_i Y^(2^i). For d>=2 form the d×d Dickson matrix D with entries D_(r,s)=m_(s-r mod d)^(2^r). For a scalar X, adding X times the identity *map* adds diag(X,X²,...,X^(2^(d-1))) to D. Over F this matrix represents the F2-linear map M(y)+Xy up to a Moore change of basis: for an F2 basis beta_j, W_(r,j)=beta_j^(2^r) is invertible (nonzero additive polynomial of degree <=2^(d-1) cannot vanish on all q elements), and D W=W[M]. This proves the required equivalence of determinants for each X without assuming a classification of translation hyperovals.

The determinant polynomial

 P(X)=det(D+diag(X,X²,...,X^(2^(d-1))))

is monic of degree q-1, and vanishes at every X≠0. Thus P=X^(q-1)+1. In the determinant expansion, the coefficient for X^(sum_(r in S)2^r) is exactly the complementary principal minor det D[S^c,S^c]. Distinct subsets have distinct binary sums. It follows that every proper nonempty principal minor of D vanishes and det D=1.

**Graph lemma:** a matrix with zero every proper nonempty principal minor and nonzero determinant has a directed Hamiltonian cycle as its entire nonzero support. Indeed its support has a directed cycle (nonzero determinant implies a cycle cover), and a shortest cycle is induced: any additional arc between its vertices would close a shorter directed cycle, including a loop. Its principal submatrix has exactly the cycle's arcs, hence nonzero determinant. So the shortest cycle uses all d labels, and no further arc can exist. For a Dickson matrix, support is circulant by coefficient indices. Therefore exactly one coefficient m_i is nonzero and gcd(i,d)=1 (the support shift has one length-d cycle). This also recovers the usual additive translation-hyperoval monomial rigidity by a direct determinant/graph proof; we do not claim priority for that known classification.

Apply this to M(y)=b y^(2^i) and L(x)=a x^(2^j), i,j in 1..d-1, coprime to d, a,b≠0. Write h=d-i. Under the trace pairing M* sends z to b^(2^h) z^(2^h). For any nonzero z set x=b^(2^h) z^(2^h-1). Then M*+xI kills z, so the image of M+xI lies in the hyperplane Tr(z·y)=0. Its kernel has dimension one by the ratio permutation, hence its image equals that hyperplane. Avoidance of a solution is therefore equivalent to

 Tr(a b^(2^(h+j)) z^(1+(2^h-1)2^j))=1 for all z≠0.

Sum this identity over z∈F*: the right side is1 (q-1 odd), while the left is zero unless exponent exponent E=1+(2^h-1)2^j is 0 modulo q-1. Reduce the exponent to 1+2^(h+j mod d)-2^j, whose absolute value is <q-1. Equality requires j=1 and h+j mod d=0, so h=d-1 and i=1. The trace condition then becomes exactly Tr(ab)=1. Conversely Trace(ab)=1 implies every hyperplane condition and therefore the desired zero-free map. The d=1 case directly has only L=M=identity and satisfies the same formula.

For every nonzero a there are q/2 choices of b with Trace(ab)=1, giving q(q-1)/2. The resulting polynomial is a binary quadratic norm form over F; it is homogeneous of degree2 over F. Multiplying both variables by the unique square root of c sends the fiber at1 to the fiber at c. All nonzero fibers have equal size, and since their total size is q²-1, each has q+1 points. No numerical interpolation is involved.

## Exact replay

```js
function mul(a,b,d,poly){let x=0;while(b){if(b&1)x^=a;b>>=1;a<<=1;if(a>>d)a^=poly}return x}
function pow(a,n,d,p){let r=1;while(n){if(n&1)r=mul(r,a,d,p);a=mul(a,a,d,p);n>>=1}return r}
function test(d,p){let q=1<<d, maps=[];for(let bits=0;bits<q**d;bits++){let columns=[],z=bits;for(let i=0;i<d;i++){columns.push(z%q);z=Math.floor(z/q)}let M=Array(q).fill(0);for(let x=1;x<q;x++){let b=x&-x,i=31-Math.clz32(b);M[x]=M[x^b]^columns[i]}let R=new Set(),ok=true;for(let x=1;x<q;x++){let u=mul(M[x],pow(x,q-2,d,p),d,p);if(!u||R.has(u)){ok=false;break}R.add(u)}if(ok)maps.push(M)}
let pairs=0,types={},fiber=true;for(let L of maps)for(let M of maps){let counts=Array(q).fill(0);for(let x=0;x<q;x++)for(let y=0;y<q;y++)counts[mul(x,y,d,p)^L[x]^M[y]]++;if(counts[0]===1){pairs++;if(counts.slice(1).some(v=>v!==q+1))fiber=false;let j=Array.from({length:d},(_,i)=>i).find(i=>L.every((v,x)=>v===mul(L[1],pow(x,2**i,d,p),d,p)));let k=Array.from({length:d},(_,i)=>i).find(i=>M.every((v,x)=>v===mul(M[1],pow(x,2**i,d,p),d,p)));let t=j+","+k;types[t]=(types[t]||0)+1}}
return {d,q,ratioMaps:maps.length,pairs,types,fiber}}

console.log([[1,3],[2,7],[3,11],[4,19]].map(([d,p])=>test(d,p)));
```

All F2-linear maps enumerated through d4. Ratio-permutation maps number 1,3,14,30, as predicted by (q-1)φ(d) for d>=2. Ordered correction pairs 1,6,28,120; every nonzero fiber q+1, and only the Frobenius-square pair occurs.

## Three archive routes

* [July anisotropic determinant gate / Heegner residual](https://github.com/eliottcassidy2000/math/commit/3b6eb8d92d41a23cbd9703c136d32d69515411d7): a binary quadratic norm's discriminant dictates whether a residual form is anisotropic. Here the actual characteristic-two trace condition is irreducibility of t²+t+ab; no class-number implication is imported.
* [March quaternion/octonion Cayley–Dickson tournament experiment](https://github.com/eliottcassidy2000/math/commit/4e018b2f6f1d5e30aff7e2da22c1b890a26eb11e): the eight-coordinate extension-field carrier should be identified by its multiplication, not just by 8 or64. This theorem uses associative commutative finite-field multiplication, not octonions.
* [July finite Raabe multiplication formula](https://github.com/eliottcassidy2000/math/commit/83529610815b6d7b66d813d3216d19a6d665f387): a finite root-of-unity sum removes every nonconstant mode at once. Here summing the trace equation over F* forces the unique surviving Frobenius exponent.

A candidate for the wider all-polar theorem: the principal-minor directed-cycle lemma exposes one exact situation where all first-order corrections are forced by support, not merely counted. Other field or semifield multiplication pencils and arbitrary polar spaces require separate treatment.
