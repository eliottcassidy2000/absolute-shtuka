# Exact two-coordinate Witt corner storage over F5 at every depth

18 December 2026. This completes the prime-field dimension question at 5, not just attainment of geometric optimality. It uses [the geometric syzygy bound](https://github.com/eliottcassidy2000/math/blob/779cd0f1f50f55588a6a4d7b43c513cf5b22ee0d/research/witt-two-coordinate-corner-sharp-syzygy-bound.md), [the complete-intersection proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b42f9e348f7e1c1a29cb77c823c567723aa294af/sources/witt-corner-exact-first-prime-step-complete-intersection.md), [Hardy's criterion for geometric descent](https://github.com/eliottcassidy2000/absolute-shtuka/blob/35c32ff4be0d36d500313b5f417dc4a4c6c76f14/sources/hardy-witt-corner-f5-exact-prime-field-descent.md), [Hadamard's partial odd family](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e3105d90fcf2987de86e0adf519cf147c0f6855d/sources/witt-odd-depth-prime-field-corner-galois-gap.md), and [Neményi's no-saving congruence](https://github.com/eliottcassidy2000/abstract-structures/blob/d055e36a125e7bfbdb4d516fc09811b6fe96ef00/abstract-concepts/witt-corner-prime-field-no-compression-frobenius-residue.md). The new closure is eleven explicit quadratic relations covering **every** coprime nonidentity residue modulo 840, with the general periodic-depth reduction.

## The answer

For N=5^h, h>=2, let C(N) be the least K-dimension of a quotient of K[x,y]/(x^N,y^N), K=F5, retaining x^(N-5)y^(N-5). Then

    C(N) = (N-4)^2 - delta(h),
    delta(h) =
      9 if gcd(h,840)>1,
      0 if h=1 mod 840,
      4 otherwise.

Among the 840 residue classes there are 648 with saving 9, 191 with saving 4, and one with no saving. There is no intermediate saving of 1 at this prime. In particular perturbing the ground field or depth can change the optimal storage even when the named corner shape is unchanged. Over the algebraic closure the saving is always 9.

## General periodic descent reduction

For prime p and N=p^h, h>=2, put e=2p-2, M=lcm(1,...,e). The perfect pairing of the box represents a read as multiplication by a polynomial g then extraction of its top coefficient. Retaining the corner says the coefficient x^(p-1)y^(p-1) of g is nonzero. The initial homogeneous part of g has degree <=e and its multiplication rank is a lower bound for multiplication by g, by filtration. If its degree j<e, a leading monomial gives rank >=N(N-j)>=N(N-e+1)>(N-p+1)^2 (since N>(p-1)^2). The monomial-box witness has the latter dimension. Therefore the optimum occurs with g homogeneous of degree e.

For homogeneous g the quotient by (x^N,y^N):g is graded Artinian Gorenstein, because the pairing with the coefficient functional has zero radical on the quotient, and its socle is in degree 2(N-1)-e. In two variables its annihilator is a complete intersection: the top Koszul homology is the one-dimensional socle, the zero-th homology is K, and the Euler characteristic gives two minimal generators (the first Koszul homology). Their degrees a<=b satisfy a+b=2N-e, and length=ab. The least possible a is N-e+t, where t is the least degree of a pair of homogeneous A,B admitting a nonzero relation g divides A x^N+B y^N. Here 1<=t<=p-1 for the optimal witness: t=0 gives a pure Nth power, whose degree-e divisor cannot have the middle coefficient by Lucas; the monomial witness gives t=p-1. The formula is

    min dimension = (N-p+1)^2 - (p-1-t_min(h))^2.

For every normalized g, each geometric root has multiplicity <p: a factor L^p implies g is a sum of terms divisible by x^p or y^p, impossible for the middle mark. In either affine chart Frobenius kills the nilpotent part of K[z]/g(z) on its first application. The residual fields have degrees <=e. Thus the class of z^(p^h) in the chart quotient, for h>=1, is periodic with period dividing M. The homogeneous relation condition is exactly the two affine divisibility tests, so for each g,t it too is periodic with M. Consequently t_min is periodic with M, a **finite exact depth compiler** for fixed p, not just an eventual estimate for the dimensions. One can use the smaller period lcm of the individual irreducible root degrees of each candidate g.

For h=1 mod M, z^(p^h)=z^p on both charts. Hence any homogeneous relation of t<=p-2 would force g to divide A x^p+B y^p in ordinary homogeneous polynomials. This is nonzero: deg A,B<p prevents cancellation between the two blocks. If t<p-2 its degree is <e; if t=p-2 it would be a scalar multiple of g, but it has zero middle coefficient. Both impossible. Thus t_min=p-1, as independently obtained by Neményi.

## Why the three cases at p=5 are exact

For gcd(h,840)>1 at least one of 2,3,5,7 divides h. The following degree-seven dehomogenized polynomials g have nonzero coefficient of z^4 and satisfy z^(5^r)=z modulo g for the indicated r. Homogenize to degree eight (one extra root at infinity). They divide the homogenization of z^N-z to degree N+1, so t=1 at all multiples of r.

| r | coefficients of g, ascending |
|---:|---|
| 2 | 0,3,0,0,1,0,0,1 |
| 3 | 2,1,0,0,1,0,0,1 |
| 5 | 4,1,0,0,1,0,0,1 |
| 7 | 4,0,0,0,1,0,0,1 |

If gcd(h,840)=1, t=1 is impossible: a relation with proportional linear A,B gives a pure power or a power with one exceptional linear factor, both having zero middle coefficient. With independent A,B the projective equation is Frob^h(P)=phi(P), a Möbius map over F5; all roots simple. Every root has degree <=8. Choose b with bh=1 mod840; then every root satisfies Frob(P)=phi^b(P), which has at most six roots, not the required eight. Thus t>=2. The identity class has t=4 by the preceding argument. For **every other** coprime class, the following eleven witnesses give t=2.

### Exact finite witness bank

Every row records a polynomial g(z) with central coefficient g_4 nonzero, degree 8 minus inf. Homogenize it to degree eight. A,B are dehomogenizations of degree-two forms. The row verifies
z^(5^(r+P)) congruent z^(5^r) mod g for r>=1
and A(z) z^(5^r)+B(z)=0 mod g at r=h0. More strongly the replay checks the period after the first Frobenius, so every positive h congruent to h0 modulo P works. For inf=1 the displayed A has degree <=1, so the missing infinity factor also divides the homogeneous relation; inf=0 requires no extra condition. Exponents 5^h never need to be materialized.

| P | h0 | inf | g (ascending) | A | B |
|---:|---:|---:|---|---|---|
| 7 | 2 | 0 | 3,4,2,1,4,0,0,1,1 | 3,2,1 | 1,0,3 |
| 7 | 5 | 1 | 3,1,1,0,2,2,2,1 | 1,0 | 3,2,2 |
| 5 | 4 | 0 | 0,0,3,4,3,0,2,0,1 | 3,0,1 | 0,0,4 |
| 8 | 5 | 0 | 4,2,0,1,3,3,1,2,1 | 1,3,1 | 1,2,0 |
| 7 | 4 | 1 | 3,0,2,1,1,4,2,1 | 2,1 | 3,0,1 |
| 12 | 7 | 1 | 4,3,1,3,4,3,0,1 | 1,1 | 3,3,1 |
| 10 | 3 | 1 | 4,3,1,3,4,1,0,1 | 1,0 | 1,0,1 |
| 6 | 5 | 0 | 1,2,2,0,1,0,2,3,1 | 3,2,1 | 2,1,1 |
| 7 | 6 | 0 | 1,1,0,3,2,1,2,4,1 | 0,1,1 | 1,2,0 |
| 7 | 3 | 0 | 1,1,3,1,3,0,4,0,1 | 2,0,1 | 1,3,0 |
| 5 | 2 | 1 | 2,3,4,0,1,4,1,1 | 4,1 | 4,3,2 |

The eleven congruence classes cover exactly the 191 units modulo 840 other than 1, after restricting to units. This is a checked finite covering certificate, not a statistical search claim. The random search selected these witnesses, but the following certificate is fully deterministic and verifies their identities and coverage. We do not assert minimum witness count.

```js
const bank=[
 {
  "P": 7,
  "h": 2,
  "inf": 0,
  "g": [
   3,
   4,
   2,
   1,
   4,
   0,
   0,
   1,
   1
  ],
  "A": [
   3,
   2,
   1
  ],
  "B": [
   1,
   0,
   3
  ]
 },
 {
  "P": 7,
  "h": 5,
  "inf": 1,
  "g": [
   3,
   1,
   1,
   0,
   2,
   2,
   2,
   1
  ],
  "A": [
   1,
   0
  ],
  "B": [
   3,
   2,
   2
  ]
 },
 {
  "P": 5,
  "h": 4,
  "inf": 0,
  "g": [
   0,
   0,
   3,
   4,
   3,
   0,
   2,
   0,
   1
  ],
  "A": [
   3,
   0,
   1
  ],
  "B": [
   0,
   0,
   4
  ]
 },
 {
  "P": 8,
  "h": 5,
  "inf": 0,
  "g": [
   4,
   2,
   0,
   1,
   3,
   3,
   1,
   2,
   1
  ],
  "A": [
   1,
   3,
   1
  ],
  "B": [
   1,
   2,
   0
  ]
 },
 {
  "P": 7,
  "h": 4,
  "inf": 1,
  "g": [
   3,
   0,
   2,
   1,
   1,
   4,
   2,
   1
  ],
  "A": [
   2,
   1
  ],
  "B": [
   3,
   0,
   1
  ]
 },
 {
  "P": 12,
  "h": 7,
  "inf": 1,
  "g": [
   4,
   3,
   1,
   3,
   4,
   3,
   0,
   1
  ],
  "A": [
   1,
   1
  ],
  "B": [
   3,
   3,
   1
  ]
 },
 {
  "P": 10,
  "h": 3,
  "inf": 1,
  "g": [
   4,
   3,
   1,
   3,
   4,
   1,
   0,
   1
  ],
  "A": [
   1,
   0
  ],
  "B": [
   1,
   0,
   1
  ]
 },
 {
  "P": 6,
  "h": 5,
  "inf": 0,
  "g": [
   1,
   2,
   2,
   0,
   1,
   0,
   2,
   3,
   1
  ],
  "A": [
   3,
   2,
   1
  ],
  "B": [
   2,
   1,
   1
  ]
 },
 {
  "P": 7,
  "h": 6,
  "inf": 0,
  "g": [
   1,
   1,
   0,
   3,
   2,
   1,
   2,
   4,
   1
  ],
  "A": [
   0,
   1,
   1
  ],
  "B": [
   1,
   2,
   0
  ]
 },
 {
  "P": 7,
  "h": 3,
  "inf": 0,
  "g": [
   1,
   1,
   3,
   1,
   3,
   0,
   4,
   0,
   1
  ],
  "A": [
   2,
   0,
   1
  ],
  "B": [
   1,
   3,
   0
  ]
 },
 {
  "P": 5,
  "h": 2,
  "inf": 1,
  "g": [
   2,
   3,
   4,
   0,
   1,
   4,
   1,
   1
  ],
  "A": [
   4,
   1
  ],
  "B": [
   4,
   3,
   2
  ]
 }
];
const p=5,M=840;
function rem(a,g){let n=g.length-1;a=[...a];for(let i=a.length-1;i>=n;i--)if(a[i]){let q=a[i];for(let j=0;j<n;j++)a[i-n+j]=(a[i-n+j]-q*g[j]+25)%5}return Array.from({length:n},(_,i)=>a[i]||0)}
function mul(a,b,g){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=(c[i+j]+a[i]*b[j])%5;return rem(c,g)}
function frob(a,g){let b=Array((a.length-1)*5+1).fill(0);for(let j=0;j<a.length;j++)b[j*5]=a[j];return rem(b,g)}
const eq=(a,b)=>String(a)===String(b);
for(const w of bank){
 if(!w.g[4]||w.g.length!==9-w.inf||w.A.length>3-w.inf||w.B.length>3)throw Error("mark");
 let x=rem([0,1],w.g),u=frob(x,w.g),v=u;
 for(let j=0;j<w.P;j++)v=frob(v,w.g);
 if(!eq(u,v))throw Error("period");
 v=x;for(let j=0;j<w.h;j++)v=frob(v,w.g);
 if(mul(w.A,v,w.g).some((a,j)=>(a+(w.B[j]||0))%5))throw Error("relation");
}
const gcd=(a,b)=>b?gcd(b,a%b):a;
let counts=[0,0,0];
for(let h=0;h<M;h++){
 if(gcd(h,M)>1){counts[0]++;continue}
 let covered=bank.some(w=>h%w.P===w.h%w.P);
 if(covered!== (h!==1))throw Error("cover");
 counts[covered?1:2]++;
}
if(String(counts)!=="648,191,1")throw Error("counts");
for(const [r,g] of [[2,[0,3,0,0,1,0,0,1]],[3,[2,1,0,0,1,0,0,1]],[5,[4,1,0,0,1,0,0,1]],[7,[4,0,0,0,1,0,0,1]]]){
 let x=rem([0,1],g),v=x;for(let i=0;i<r;i++)v=frob(v,g);if(!g[4]||!eq(v,x))throw Error("linear");
}
console.log(counts);
```

The three cases follow by substituting t=1,2,4 into the formula. At p=5, h=2 the rank is 21^2-9=432. At h=11 the saving is four, as in Hadamard's example. At h=841 the saving is zero, as in Neményi's example. All remaining depths are classified now.

## Archive translations

- [THM-3096 radial factorial moments](https://github.com/eliottcassidy2000/math/commit/d1c9a0622031f53e01019745f13c19d6888209ab): the physical-support resultant makes a homogeneous complete intersection conditional on its nonzero value. Ours is a binary Artinian Gorenstein colon ideal, with two degrees fixed by the socle; do not transfer the radial resultant claim.
- [March (5,6)->(7,8) sum/product recurrence](https://github.com/eliottcassidy2000/math/commit/5990281e061bc4a4ec3966bec0294455db61d56f): two roots are summarized by sum and product. Here a+b fixed while ab determines dimension; the minimal syzygy determines the imbalance, not a heuristic numerical similarity.
- [Small N=4 VOA singular-support census](https://github.com/eliottcassidy2000/math/blob/bfabba66c8cb5d43c2741370985de5245307d173/04-computation/voa_singular_support/out/n4_c-9_D9.txt#L14): at c=-9 and grade 13/2, the computed quotient dimension and arc Hilbert-series coefficient both equal 432. This is an independent quotient-dimension occurrence; it does not assert a Witt/VOA isomorphism.

Scope: this counts minimal corner-faithful multiplicative quotients at a finite local probe. No absolute arithmetic comparison, fixed coefficient table, actual Lean witness, or global descent follows merely from this rank classification.
