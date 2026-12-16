# Project 04: short jointly faithful trace frames with prescribed local reductions

Fix d≥3 and s nonzero polar vectors over arbitrary residue extensions of Q, in the marked d-dimensional trace-dual frame. At each of finitely many prime powers, prescribe d−1 labeled projective rows whose reductions modulo the prime have rank d−1. Put M equal to the product of the prime powers. There are d−1 independent primitive integer trace rows inducing the prescribed local projective rows and jointly seeing every pole, with max coordinate height

    O_d(M² + M^(1+1/(d−1)) (s+1)^(1/[d(d−1)])).

In particular for each fixed full-rank local frame the exponent of s is sharp, 1/[d(d−1)], just as in the [unmarked theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c8f46b046338d26eeed3c0f3245e98af0abe129f/sources/project04-joint-trace-codimension-one-sharp-height-all-degrees.md). The dependence on M above is an upper bound, not asserted sharp. This strengthens the [single marked trace](https://github.com/eliottcassidy2000/absolute-shtuka/blob/94a11f8e1461393aa123ff21eb9bce768db8a665/sources/project04-one-trace-primitive-height-with-local-marks.md) in a different regime: each pole needs one supporting row, not all rows.

## Many short-basis hyperplanes in one normal residue class

Choose representatives of all local projective rows. Their signed maximal minors define a unimodular normal a₀ modulo each prime power, and hence by CRT modulo M. The prescribed rows span its exact kernel modulo M: there is a unit maximal minor locally. Search normal vectors a in [1,R]^d with a≡a₀ mod M and R=MN. There are exactly N^d candidates. A rational span of d−1 rows misses a polar vector only if that vector lies in the unique normal line after scalar extension. One mark forbids at most one rational line, even over an extension.

Take U=εR^(1/(d−1)) with ε a small dimension-dependent constant, and assume R≥C_d M^(d−1) so U≥M. Discard a if it has a primitive nonzero integral perpendicular u of height ≤U. Necessarily a₀·u≡0 mod M. Counting a congruence in a box by eliminating one coordinate at a time, the number of such u of height ≤X is O_d(X^d/M + X^(d−1)). Indeed, for g_i=gcd(M,(a₀)_1,…,(a₀)_i), each coordinate in reverse order is constrained to one class modulo g_(i−1)/g_i, if any. Multiplying the interval counts gives that bound because g_d=1. Dyadic summation gives sum 1/||u||∞=O_d(U^(d−1)/M + U^(d−2)); d≥3 avoids the borderline exponent.

For fixed primitive u, write a as its residue representative plus M times a box variable. Its perpendicularity is one affine equation, with at most O_d(N^(d−1)/||u||∞+N^(d−2)) solutions by the [hyperplane-grid count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f6a4fe7d29f73aec785ed4a3d8718697317aab1b/sources/project04-joint-trace-height-sharp-fixed-polar-marks.md). The argument holds in an affine slice because the congruence may be inhomogeneous. After dividing the total discarded bound by N^d we get at most a dimension-dependent constant times

    U^(d−1)/R + M U^(d−2)/R + M U^d/R² + M² U^(d−1)/R².

The latter three terms are bounded by fixed multiples of the first since M≤U and U²≤R. The first is ε^(d−1), so most candidates survive.

There are still Ω_d(N^d) distinct rational lines. For a primitive direction b on an occupied line, a=gb and g is a unit mod M; b is unimodular mod M. Thus g belongs to one residue class mod M, and has at most 1+N/||b||∞ possible values. Lines of height ≤ηN account for O_d(η^(d−1)N^d) candidates by summing this bound (take positive primitive directions because a is positive). Other lines have bounded multiplicity. Choose small η and then N≫_d(s+1)^(1/d) to leave a line not forbidden by the poles. This count does not assume primitive vectors are uniformly distributed in a growing arithmetic progression.

## Lift the actual rows

For the chosen line let b be primitive. Its perpendicular integer lattice L has covolume ||b||₂≤√d R and first Euclidean minimum >U. Indeed any short nonprimitive perpendicular would give a shorter primitive one. Minkowski's second theorem gives λ_(d−1)(L)≪_d R/U^(d−2)≪_d R^(1/(d−1)), and the standard successive-minima basis lemma gives an integral basis within a dimension-only factor of that bound. These are the same short-lattice ingredients underlying the [Bárány–Harcos–Pach–Tardos hyperplane count](https://arxiv.org/abs/math/0102030); here the excluded perpendiculars and forms have a prescribed normal residue.

L reduces onto ker(b mod M), since b is primitive over Z: subtract an appropriate multiple of M times an integer vector dotting to 1 with b. Also a=gb with g a unit mod M, so this is the prescribed kernel. In the short basis, lift the coefficients of each named row using representatives 0,…,M−1. The resulting rows already have rank d−1 over Q (their coefficient matrix is invertible mod every marked prime), and height O_d(M R^(1/(d−1))). Divide each row by its gcd; the gcd is a unit at the marked primes, so its projective marks survive. Taking R comparable to M^(d−1)+M(s+1)^(1/d) proves the displayed bound. The unmarked lower examples apply to every restricted frame as well: the primitive cross-product of d−1 height-H rows has height O_d(H^(d−1)), so the list of all those short normal directions, realized as distinct simple polar residues, defeats every frame of that height. This gives the sharp s exponent for fixed M. For d=2 the explicit perpendicular row to a primitive normal directly gives O(M(s+1)^(1/2)) with prescribed projective reduction.

The [older two-apex commutation obstruction](https://github.com/eliottcassidy2000/math/blob/7cb8d69ce4226363cc47721ad8a2cc74cefcdfc6/05-knowledge/results/session191_tournament_growth_20261104/two_apex/END_COMMUTATION.md) is an analogy for why rows individually satisfying their local marks are insufficient: the common kernel, rather than separate successful lifts, is the structure that survives the joint test. No assertion here covers moving numerator factors or bounds the ambient frame itself.

## Small exact audit

The following verifies 576 kernel-basis and labeled-lift instances in dimension three. The height bound is the counting proof above.

```js
const eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a), eg=(a,b)=>{if(!b)return [1,0];const [x,y]=eg(b,a%b);return [y,x-Math.floor(a/b)*y];};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const cross=([u,v,w],[x,y,z])=>[v*z-w*y,w*x-u*z,u*y-v*x];
let checks=0;
for(let M=2;M<=12;M++) for(let b=0;b<M;b++)for(let c=0;c<M;c++){
 const mod=x=>(x%M+M)%M, R=[[1,0,b],[0,1,c]], a0=cross(...R).map(mod);
 const a=a0.map((u,i)=>u+M*(i+1)), g=gcd(a[0],a[1]);if(gcd(g,a[2])!==1)continue;
 const [x,y]=eg(a[0],a[1]);if(a[0]*x+a[1]*y!==g)throw Error("bezout");
 const B=[[a[1]/g,-a[0]/g,0],[-a[2]*x,-a[2]*y,g]];
 if(![a,a.map(x=>-x)].some(v=>eq(v,cross(...B))))throw Error("kernel basis");
 const L=R.map(r=>{for(let u=0;u<M;u++)for(let v=0;v<M;v++){const q=B[0].map((w,i)=>u*w+v*B[1][i]);if(eq(r,q.map(mod)))return q;}throw Error("missing lift");});
 if(L.some(q=>dot(q,a))||cross(...L).every(x=>x===0))throw Error("not a full frame");
 checks++;
}
console.log(checks);
```
