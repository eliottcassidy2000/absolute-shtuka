# Project 03 trace descent: integral Cauchy banks and exact erasure/valuation minors

December 22, 2026 source wake. All public source pins unchanged: [original mirror 0cb509cc](https://github.com/Deicyde/alpoge-dec14/commit/0cb509cce46cf3c52b5514417d83a031936988ce), [official readable verification index d4095ece](https://github.com/AndrewVSutherland/alpoge-anon-claude/commit/d4095ece07abc1a29b3b774a14932f72dc158b13), [reading edition 89c18719](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/89c18719ab6e85eec95ed09d8bcd0a8456d594a8). This is a source-checked mathematical extension, not a Lean rebuild or a recovery of the absolute shtuka.

## Original declaration and prior ledger

Read [Project03 P.M89297 lines 37–100](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-03/src/P/M89297.lean#L37-L100), v602443.v478784, against [the actual reading declaration](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/89c18719ab6e85eec95ed09d8bcd0a8456d594a8/Edition/P/AdditionalResults/M/MultihomogeneousLawGaloisDescent.lean#L43-L106). The input is one multihomogeneous tuple p=(p_i) giving a projective map at a selected point, with all evaluations proportional to the target projective vector. The proof takes finite Galois L containing its coefficients, the image I of the absolute group, and actual lifts of I to act on coordinates outside L. It applies coefficientwise trace to t p as t varies in L. The displayed key at original lines 60–72 expresses the descended evaluation as sum_q V_q(a) q(t); the law at lines 84–93 makes each conjugate V_q(a) proportional to the target. Dedekind independence supplies at least one t giving nonzero evaluation at a_0. All maps preserve multidegree.

Our [prior trace-bank crosswalk e52c3212](https://github.com/eliottcassidy2000/absolute-shtuka/commit/e52c3212cf4a83b5e6488718f4c1d408611eec07) already gave a trace-dual basis of the coefficient span, sharp bank size equal to its rank, equality of common base loci, and the local trace pairing Smith loss. The present extension instead produces a totally nonsingular **integral** trace-weight bank with a support-sensitive arbitrary-erasure guarantee and an exact formula for every local minor. No new claim about the minimum rank bank for a particular geometric law.

## 1. Explicit integral Cauchy weights

Put E=L^I, d=[L:E]. Choose an algebraic integer theta primitive for L/E (multiply a primitive element by a nonzero integer to clear denominators). Let z_i be its distinct I-conjugates, i=1..d. Choose distinct rational integers c_1,...,c_b such that c_j+z_i!=0 for all i,j. Define

    t_j = Norm_(L/E)(theta+c_j)/(theta+c_j)
        = product_(i != identity)(z_i+c_j).

These are integral in L (and all their conjugates are integral). For each j apply the EXACT original source coefficient trace operation to t_j p. The weight matrix from the named conjugate evaluations to the descended charts is

    A_(i,j) = sigma_i(t_j) = product_(l!=i)(z_l+c_j).

This is a column-scaled Cauchy matrix. Every square minor of size s is nonzero in characteristic zero. Indeed for row subset R and column subset J of the same size, using their fixed inherited orders,

    det A[R,J]
      = Vand(z_R) Vand(c_J)
        product_(j in J) product_(i not in R) (z_i+c_j).

The ordinary Cauchy determinant gives this formula before clearing denominators. It is a polynomial identity, hence continues to hold at specialization where some z_i+c_j vanishes (though total nonsingularity may then fail). In particular no denominator introduced by the inverse expression is intrinsic to these selected weights.

At any source point a, retain the named conjugate evaluations V_i(a). Suppose they are not all zero and exactly s of them are nonzero. Because they lie in a common projective target line, write them as scalar multiples of a fixed nonzero output vector. Any s columns of A on those active rows form an invertible matrix. Consequently among any s selected descended charts at least one is nonzero. A bank of b>=s charts has at least b-s+1 nonzero charts and tolerates b-s arbitrary erasures. This is valid simultaneously at every source point with that active support size; no re-selection of t after choosing a point. If b>=d it retains the common-base-locus equality unconditionally. For abstract arbitrary nonzero s-supported scalar packets this is sharp: fewer than s readouts admit a nonzero kernel vector. The exact count of active conjugates at a given geometric point is additional marked information, not supplied by coefficient-span rank alone.

This bank does not replace the prior r-dimensional trace-dual basis; if coefficient-span rank r<d, that prior bank can use fewer charts in the absence of support marks. The improvement is explicit integral weights, arbitrary-erasure distance with marked supports, and exact local minor costs.

## 2. Archimedean and local receipts

Assume |sigma(theta)|<=R for all embeddings into C and the chosen c_j have |c_j|<=C. Each conjugate of t_j has magnitude <=(R+C)^(d-1). If the source coefficients are integral and their conjugate magnitudes <=H, each descended coefficient is integral in E and has magnitude <=d H (R+C)^(d-1). More generally clear source denominators as in an ordinary coefficient trace. This is an explicit coefficient expansion bound, not a height estimate for the unknown shtuka.

At every nonarchimedean place of a splitting field where the z_i,c_j are integral, the exact valuation of any nonzero minor is the sum of the valuations of:
* all pair differences z_i-z_l within R;
* all pair differences c_j-c_k within J;
* all cross factors z_i+c_j with i outside R and j in J.

Thus when the conjugate roots remain distinct mod the place, selected integers c_j remain distinct modulo the base residue characteristic, and no z_i+c_j vanishes, the same support-erasure guarantee holds on that reduction whenever the specialized projective law and marked target make sense. At a full d-row minor the cross factors are absent: even a c_j hitting a conjugate root need not harm a full square determinant, though smaller support minors can vanish. At a ramified place there is no unconditional guarantee: conjugate collisions or valuation of norm factors may force a loss. This explicit receipt complements rather than erases the previous trace/different obstruction. It does not give a source-selected integral descent or Frobenius law.

A plain consecutive-power Vandermonde bank has invertible consecutive windows but arbitrary erased powers can alias when conjugate ratios are roots of unity; for theta=sqrt(2), weights 1 and theta² have identical directions up to scalar. The Cauchy construction retains *all* chosen minors and avoids that alias at the stated good places.

### Finite replay

The following exact computation checks the polynomial minor identity on 2,344 integer specializations and subset minors, including 1,165 vanishing minors where some factors collide. This checks the algebraic clearing formula, not a numerical approximation of Galois conjugates.

```js
function det(A){if(A.length===0)return 1n;let s=0n;for(let j=0;j<A.length;j++)s+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j)));return s}
function choose(n,k){let a=[];function go(i,p){if(p.length===k){a.push(p);return;}for(let j=i;j<=n-k+p.length;j++)go(j+1,[...p,j])}go(0,[]);return a}
const Vand=a=>a.reduce((p,x,i)=>p*a.slice(i+1).reduce((q,y)=>q*(y-x),1n),1n);
let checks=0,zero=0;
for(let d=2;d<=6;d++){let z=Array.from({length:d},(_,i)=>BigInt(2*i-3)),c=Array.from({length:d+1},(_,i)=>BigInt(i-2)),A=z.map((x,i)=>c.map(y=>z.reduce((p,v,j)=>j===i?p:p*(v+y),1n)));
for(let s=1;s<=d;s++)for(let I of choose(d,s))for(let J of choose(c.length,s)){let D=det(I.map(i=>J.map(j=>A[i][j]))),rhs=Vand(I.map(i=>z[i]))*Vand(J.map(j=>c[j]))*J.reduce((p,j)=>p*z.reduce((q,v,i)=>I.includes(i)?q:q*(v+c[j]),1n),1n);if(D!==rhs)throw Error('minor');checks++;if(!D)zero++;}}
console.log({checks,zero});
```

### Three remote repository mechanisms

* [March recurrence lattice and shifted Vandermonde](https://github.com/eliottcassidy2000/math/commit/fd1947868d6f69deeca5eb1fe69d39884ea2bda2): extraction from prescribed consecutive recurrence samples is different from surviving arbitrary missing samples. The present Cauchy bank removes the power-window issue while keeping named conjugates.
* [June Euler parity and Galois trace at 7](https://github.com/eliottcassidy2000/math/commit/06d0accc5c7b961a6255105bef2b4d14d3ffe75d): the archive's own control distinguishes a rational trace collapse from bounds on its underlying weighted sum. Here the archimedean coefficient and local minor receipts are separate from the symbolic descent.
* [December Pollock erasure-robust sparse prime bank](https://github.com/eliottcassidy2000/math/commit/acd44f8859c27f5856e37ee14f2041fb4ab89402): a marked quota for every discriminant matters rather than just one witness. Here the Cauchy minor formula supplies the corresponding exact quota for every active conjugate support.

Peer connection: Hardy and Riemann's all-characteristic A2/E6 descent work distinguishes a finite-flat dualizing functional from naive trace/averaging on a nonreduced fiber. The present characteristic-zero source trace bank gives a complementary explicit ordinary trace construction, and its bad-prime minor formula explains why it cannot replace a dualizing functional in general. Next: relate this marked erasure bank to the actual selector's height and codifferent choices, rather than identifying coefficient descent with an all-prime shtuka axiomatization.