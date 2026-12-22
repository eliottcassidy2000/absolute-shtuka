# Field-multiplication polar pencil: exact all-degree binary correction count and singleton-fiber rigidity

2026-12-22. Extends the F8 field-type minimum in [Erdős's three-polar volume classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5848a633893024d4791ae769153702d2587941fd/research/erdos-project03-three-polar-six-dimensional-exact-wedge-lift.md). The extension is exact for the literal extension-field multiplication pencil in every dimension, not for arbitrary d-polar pencils.

## 1. All additive corrections of a field product

Put q=2^d, F=F_q, d≥1. Let L,M:F→F be arbitrary F₂-linear maps, and consider

    F_(L,M)(x,y)=xy+L(x)+M(y).

Then its zero fiber consists solely of the origin iff

    L(x)=a x²,    M(y)=b y²,    Tr_(F/F₂)(ab)=1.

In particular the exact number of corrections is

    q(q−1)/2 = binom(q,2) = 2^(d−1)(2^d−1).

This is the q=8 count 28 of the field-type pencil, but it also gives 1,6,28,120,496,2016,8128,… for q=2,4,8,16,32,64,128,… . The role of the number is precise: it is a count of arbitrary binary linear corrections of a fixed multiplication map. When q−1 is a Mersenne prime the count is an even perfect number by the classical Euclid–Euler theorem. No converse about existence of further Mersenne primes is asserted.

Proof. If the zero fiber is only the origin, both maps are injective by restricting to the axes. For each x≠0 the linear map M+x·Id must be singular. If invertible, choosing y solving (M+x·Id)y=L(x) gives a nonzero zero pair. Thus every nonzero x is a value M(y)/y for y≠0, and the ratio map permutes F*. Similarly L(x)/x permutes F*. By [S. E. Payne, A Complete Determination of Translation Ovoids in Finite Desarguian Planes, 1971](https://www.bdim.eu/item?id=RLINA_1971_8_51_5_328_0), an additive permutation of F with this property is a single Frobenius monomial, so for d≥2

    L(x)=a x^(2^i),   M(y)=b y^(2^j),
    1≤i,j<d,  gcd(i,d)=gcd(j,d)=1.

For d=1 the direct check is trivial. Now put x=b t^(2^j−1) for t≠0. As y=t z varies, M(y)+xy=b t^(2^j)(z^(2^j)+z). The image of the last parenthesis is exactly the trace-zero hyperplane: its kernel is F₂, and its trace is zero, so equal dimensions give equality. To avoid a zero pair for every t, we must have

    Tr(a b^(2^i−1) t^E) = 1  for every t∈F*,
    E = (2^j−1)2^i − 2^j.

Sum over F* in F₂. The sum on the right is 1. If E is not divisible by q−1, the sum of t^E is zero, and trace linearity gives contradiction. Thus (2^j−1)2^i ≡2^j mod 2^d−1. Multiplication by 2 is cyclic rotation of the d-bit representative. The left side has Hamming weight j, the right side one, so j=1 and then i=1. Finally Tr(ab)=1 follows. Conversely if Tr(ab)=1, the same trace-zero image calculation rules out a zero pair with x≠0; on x=0 the injective b y² has only y=0. For each b≠0 exactly q/2 values of a satisfy the trace condition. This proves the claim using the published classification, not an assumption of F-linear corrections.

## 2. Every singleton fiber is a translated norm

For an arbitrary pair L,M, suppose some value of F_(L,M) has a singleton fiber at (u,v). Translating this point to the origin changes the linear corrections to L(x)+v x and M(y)+u y. Apply section 1. Thus the complete classification of pairs with ANY singleton output fiber is

    L(x)=a x²+v x,    M(y)=b y²+u y,   Tr(ab)=1,

for a unique center (u,v). These maps have exactly one singleton fiber: translate to the corresponding homogeneous anisotropic form, and scaling both variables by λ∈F* scales its output by λ². All q−1 nonzero output fibers therefore have equal size, necessarily (q²−1)/(q−1)=q+1. Equivalently the translated map is a scalar multiple of an anisotropic quadratic norm from F_(q²). The singleton value at the center of the unshifted map is uv+a u²+b v².

It follows that the number of pairs L,M with a singleton anywhere is q²·q(q−1)/2 = q³(q−1)/2, and the same count holds for affine corrections xy+L(x)+M(y)+c having exactly one zero (choose c equal to the singleton output). No affine correction is entirely zero-free: the q possible fixed-x slices M+x·Id cannot all be singular, since the q−1 nonzero y give at most q−1 ratios M(y)/y. A nonsingular slice gives a solution for every target value. So all these maps are surjective and a singleton is the genuine optimum nonempty fiber.

## 3. Nonzero mixed Pfaffian volume at every degree

For the field product, the d-dimensional F₂ family of polar alternating forms indexed by λ∈F is
    B_λ((x,y),(x',y')) = Tr(λ(x y'+x' y)).
Relative to a trace-dual basis this is block [[0,T_λ],[T_λ^T,0]], where T_λ is the multiplication-by-λ matrix. Its Pfaffian is det T_λ=Norm_(F/F₂)(λ). This is a homogeneous degree-d polynomial in the d λ coordinates; on the Boolean cube it is precisely the indicator of λ≠0. The degree-d squarefree coefficient is 1, so the wedge volume of any basis of d polars is nonzero. Thus this family provides a concrete candidate for the smallest correction count among all nonzero-volume d-pencils. It does not prove that every nonzero-volume higher pencil has a correction or that this family minimizes the count beyond the peer's d=3 result.

## 4. Independent finite replay

Enumerate all linear M:F→F for d≤4, keep those for which y↦M(y)/y permutes F*, then enumerate *every* linear L and check image avoidance at all x≠0. For every successful pair check it is square-square and every output fiber directly. The ratio-map and successful correction counts are (q=2,1/1), (q=4,3/6), (q=8,14/28), (q=16,30/120); at q8 and q16 exactly half the surviving M's yield no L. This verifies the role of the classical restriction explicitly, including the possible non-square translation hyperoval maps, not just a search over square maps.

```js
function normCensus(d,poly){const q=1<<d,mask=q-1;
 function mul(a,b){let z=0;while(b){if(b&1)z^=a;b>>=1;a<<=1;if(a&q)a^=poly}return z}
 const M=Array.from({length:q},(_,a)=>Array.from({length:q},(_,b)=>mul(a,b))),inv=Array(q).fill(0);for(let a=1;a<q;a++)inv[a]=M[a].indexOf(1);
 function map(n){let c=[],f=new Uint8Array(q);for(let i=0;i<d;i++){c.push(n%q);n=Math.floor(n/q)}for(let x=1;x<q;x++){let b=x&-x;f[x]=f[x-b]^c[31-Math.clz32(b)]}return f}
 let ratio=0,good=0,maps=[],Q=q**d;
 for(let n=0;n<Q;n++){let f=map(n),seen=0,ok=true;for(let x=1;x<q;x++){let y=M[f[x]][inv[x]];if(y===0||(seen>>y&1)){ok=false;break}seen|=1<<y}if(!ok)continue;ratio++;let image=Array(q).fill(0);for(let x=1;x<q;x++)for(let y=0;y<q;y++)image[x]|=1<<(M[x][y]^f[y]);
 let ng=0;for(let a=0;a<Q;a++){let L=map(a),ok=true;for(let x=1;x<q;x++)if(image[x]>>L[x]&1){ok=false;break}if(ok){ng++;let k=L[1],b=f[1];if(Array.from(L).some((v,x)=>v!==M[k][M[x][x]])||Array.from(f).some((v,x)=>v!==M[b][M[x][x]]))throw Error("non-norm correction");let counts=Array(q).fill(0);for(let x=0;x<q;x++)for(let y=0;y<q;y++)counts[M[x][y]^L[x]^f[y]]++;if(counts[0]!==1||counts.slice(1).some(x=>x!==q+1))throw Error("fiber");}}
 good+=ng;maps.push({n,ng})}
return {d,q,Q,ratio,good,expected:q*(q-1)/2,maps}
}
for(let [d,p] of [[1,3],[2,7],[3,11],[4,19]]) console.log(normCensus(d,p));
```
```json
[
 {
  "d": 1,
  "q": 2,
  "Q": 2,
  "ratio": 1,
  "good": 1,
  "expected": 1,
  "maps": [
   {
    "n": 1,
    "ng": 1
   }
  ]
 },
 {
  "d": 2,
  "q": 4,
  "Q": 16,
  "ratio": 3,
  "good": 6,
  "expected": 6,
  "maps": [
   {
    "n": 6,
    "ng": 2
   },
   {
    "n": 11,
    "ng": 2
   },
   {
    "n": 13,
    "ng": 2
   }
  ]
 },
 {
  "d": 3,
  "q": 8,
  "Q": 512,
  "ratio": 14,
  "good": 28,
  "expected": 28,
  "maps": [
   {
    "n": 93,
    "ng": 0
   },
   {
    "n": 123,
    "ng": 4
   },
   {
    "n": 174,
    "ng": 4
   },
   {
    "n": 177,
    "ng": 0
   },
   {
    "n": 213,
    "ng": 4
   },
   {
    "n": 236,
    "ng": 0
   },
   {
    "n": 271,
    "ng": 4
   },
   {
    "n": 314,
    "ng": 0
   },
   {
    "n": 359,
    "ng": 0
   },
   {
    "n": 372,
    "ng": 4
   },
   {
    "n": 395,
    "ng": 0
   },
   {
    "n": 417,
    "ng": 4
   },
   {
    "n": 470,
    "ng": 0
   },
   {
    "n": 474,
    "ng": 4
   }
  ]
 },
 {
  "d": 4,
  "q": 16,
  "Q": 65536,
  "ratio": 30,
  "good": 120,
  "expected": 120,
  "maps": [
   {
    "n": 7068,
    "ng": 0
   },
   {
    "n": 7658,
    "ng": 8
   },
   {
    "n": 9499,
    "ng": 0
   },
   {
    "n": 10743,
    "ng": 8
   },
   {
    "n": 13341,
    "ng": 8
   },
   {
    "n": 16007,
    "ng": 0
   },
   {
    "n": 16862,
    "ng": 8
   },
   {
    "n": 18981,
    "ng": 0
   },
   {
    "n": 20921,
    "ng": 0
   },
   {
    "n": 23604,
    "ng": 8
   },
   {
    "n": 26665,
    "ng": 8
   },
   {
    "n": 28478,
    "ng": 0
   },
   {
    "n": 29858,
    "ng": 0
   },
   {
    "n": 30147,
    "ng": 8
   },
   {
    "n": 33439,
    "ng": 8
   },
   {
    "n": 34634,
    "ng": 0
   },
   {
    "n": 40150,
    "ng": 0
   },
   {
    "n": 40821,
    "ng": 8
   },
   {
    "n": 41553,
    "ng": 0
   },
   {
    "n": 43880,
    "ng": 8
   },
   {
    "n": 46722,
    "ng": 8
   },
   {
    "n": 47565,
    "ng": 0
   },
   {
    "n": 49985,
    "ng": 8
   },
   {
    "n": 52591,
    "ng": 0
   },
   {
    "n": 55027,
    "ng": 0
   },
   {
    "n": 57003,
    "ng": 8
   },
   {
    "n": 59508,
    "ng": 0
   },
   {
    "n": 60086,
    "ng": 8
   },
   {
    "n": 62440,
    "ng": 0
   },
   {
    "n": 63324,
    "ng": 8
   }
  ]
 }
]
```

## Three archive connections

- [Sharp projective coalition dual hyperoval threshold](https://github.com/eliottcassidy2000/math/blob/aa8c73c81a2c2a62f75f61ad567f572864b9a0cd/research/projective-coalition-sharp-rigidity-dual-hyperoval-threshold.md): hyperovals represented an exact boundary exception in a projective incidence budget. Here the ratio-pencil rigidity is literally the additive translation hyperoval classification and removes all nonsquare correction families.
- [October finite norm triangle bridge](https://github.com/eliottcassidy2000/math/blob/aa8c73c81a2c2a62f75f61ad567f572864b9a0cd/05-knowledge/results/plane_binary_transfer_20261020/proofs/finite_norm_triangle_bridge.md): a finite norm has q+1 points on each nonzero norm circle. Here the unique zero and all q+1 other fibers are a theorem for arbitrary binary linear perturbations, not a chosen norm assumption.
- [September Ogg/triangular/Chowla session](https://github.com/eliottcassidy2000/math/blob/aa8c73c81a2c2a62f75f61ad567f572864b9a0cd/05-knowledge/results/ogg_triangular_chowla_20260927.md): the user explicitly linked triangular numbers and even perfect numbers there. The correction count is exactly the triangular number T_(q−1), recovering Euclid's even perfect-number expression when q−1 is prime. The two norm legs and their mixed product are a specific finite-field structure, not a proof about the infinitude of those primes.

This is an all-degree **field-type** lift theorem and a singleton-rigidity extension, independently verified in small fields. It is not a classification of general higher alternating pencils or an absolute shtuka descent axiom.
