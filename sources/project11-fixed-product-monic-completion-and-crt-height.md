# Project 11: monic completion instead of a scalar penalty

[Hadamard's trace ideal](https://github.com/eliottcassidy2000/absolute-shtuka/blob/88d99e6ad949f528147d9f6f12bb1a14e2e62bba/sources/project11-colliding-product-trace-ideal-exact-shift-toll.md) fixes a whole product and charges a scalar for entering the short overlap. Here keep its integral factors fixed but allow one monic **completion factor**. Its leading coefficient remains one in the original global frame. This gives an exact minimum-degree rule, a coefficient-height bound in that frame, and a two-level classification for colliding split products.

Let G∈Z[t] be monic of degree m. At prime p write s=k−1, where k≥1 is the short Witt shift depth. A monic F=GH of degree D enters the homogeneous short overlap at depth k if and only if F'=0 modulo p^s. Indeed the binary derivative coefficients generate (D,jc_j), equivalently the coefficient ideal of F'. This uses monicity and the same binary chart; it is the formal shift identity, not pointwise evaluation over a finite set.

## Exact degree and height across primes

Put R_p=Z/p^s, A_p=R_p[t]/(G), and T=t in A_p. For s>0 and any proposed D≥m, F monic exists locally if and only if
```
 p^s | D,   T^D ∈ Σ_(j=0)^(D−1) p^max(0,s−v_p(j)) R_p T^j,
```
where v_p(0)=∞. The criterion follows by writing F=t^D+Σ b_j t^j; derivative divisibility is exactly the indicated coefficient condition, and reduction by G gives the marked affine equation. Crucially the final column is the **same** T^D in that quotient, not an independently chosen local basis vector. A diagonal Smith calculation with that marked column is an exact test. This search is finite: G^(p^s) is one monic multiple with derivative divisible by p^s.

Let d_p be the first local feasible degree, with d_p=m at depth s=0. All local feasible degrees are exactly the multiples of p^s at least d_p: multiplying by t^(p^s) preserves derivative divisibility. For any finite set of marked primes put L=∏ p^s. The globally least monic degree is therefore
```
 D_min = L ceil(max_p d_p / L).
```
For that degree choose a local monic H_p of degree D_min−m. Glue **its coefficients**, not separately factored roots or witness spaces, by CRT modulo L. Center the nonleading coefficients; then ∥H∥∞≤max(1,L/2), and ∥GH∥∞≤∥G∥₁ max(1,L/2). Each congruence in the original frame and the integral divisibility by G hold simultaneously. This is a degree-for-height trade, not a bound independent of the imposed depths. The case of an empty or zero-depth list has D_min=m.

## Split clusters: separation between residues; exact cost within a collision

Local minimum degrees add across relatively prime residue clusters. Indeed reduction of any admissible F can be split into the powers of its distinct residual irreducibles, and the monic factors lift uniquely to R_p (the usual finite Hensel factorization, by solving the Bézout equation one digit at a time). If F=F_1⋯F_r there, its derivative modulo F_i is F_i'∏_(j≠i)F_j. The product of the other factors is a unit modulo F_i. Thus F_i'=0 since it has smaller degree than the monic F_i. Apply the same unique lifting to GH to see that the corresponding factor of G divides F_i. The reverse implication is Leibniz. Extra unrelated factors cannot improve the local minimum.

Now take one nonempty split cluster, translate by an integral center, and assume all m roots of G are in p^e Z_p, e≥1. Let D₀=p^s ceil(m/p^s). If e(D₀−m+1)≥s, then the first possible degree D₀ is already feasible. Indeed reduce t^D₀ modulo G and write R_j for the coefficient of t^j in the remainder (j<m). Scaling the roots shows v_p(R_j)≥e(D₀−j): write G=t^m+Σ g_i t^i with p^{e(m−i)} |g_i and reduce recursively, preserving the weight D₀. Therefore p^s divides the entire remainder. The integral monic multiple t^D₀−R(t) has the desired derivative congruence and degree D₀. In general the second candidate D₀+p^s is always feasible by the same bound (p^s≥s). Thus exactly one of **two consecutive candidate levels** is the minimum, and only the last ceil(s/e)−1 values of m near a multiple of p^s need the marked test.

### One missing factor: no search at all

If m=D₀−1, a monic degree-D₀ completion has one root b. Let s_j=Σ a_i^j for the named G roots. In the centered chart the first moment forces b≡−s_1 mod p^s. By the integral trace ideal the only additional conditions are
```
 s_j + (−s_1)^j ≡ 0 mod p^s,   2≤j with ej<s.
```
All larger traces vanish automatically because b lies in the same p^e cluster modulo p^s. This characterizes the low-degree option including repeated roots.

Example: p=3, s=3 and G=t^25(t−3), degree 26, has D₀=27. The forced missing root is −3 mod 27. The second trace is 18 mod 27, so degree 27 is impossible; the exact minimum is **54**. Replacing the one marked root 3 by 9 makes every higher trace vanish at the required depth, and G(t)(t+9) works in degree **27**. All roots reduce to the same mod-3 point in both examples. The global degree rule retains such distinctions only when the resulting lcm grid does not round both local thresholds to the same degree.

## Source placement

The [colliding Roth-branch comparison](https://github.com/eliottcassidy2000/math/blob/2f848ee2a42f3ffd1964e0f6d47fa806a2cb6011/research/roth-colliding-witt-branches-joint-versus-product-smith.md) supplies the separation between independent vanishing and fixed-product divisibility. The [guarded Ferrers calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/01d43a795ca1eaa3658d339625b8e3702f57ae5a/sources/project11-homogeneous-guard-exact-ferrers-loss.md) supplies the marked-column discipline; the [two-grade Smith pencil](https://github.com/eliottcassidy2000/absolute-shtuka/blob/01c4202c3b7130c639d4042389980f87ee2d73ea/sources/project04-marked-pencil-exact-two-grade-smith-thickness.md) is the corresponding warning that reduction alone cannot read the cost. Here the constructed witness is monic and integral in the fixed-product sector. It is not the released weighted null-space nonvanishing assertion or a solution of the simultaneous Stepanov height inequalities.

## Two named legs can have different depths

Combine the completion with [Euler's directional shift read](https://github.com/eliottcassidy2000/absolute-shtuka/blob/50f9676cebe92034a5f8ac4785e9f486c6a0d137/sources/project11-fixed-product-directional-witt-shift-toll.md). In the original coordinates require p^{s_U}∣F_U and p^{s_V}∣F_V on coefficients, independently. Set S=max(s_U,s_V) and use R=Z/p^S in the marked quotient. The top degree must be divisible by p^{s_U}; for the coefficient of U^j V^{D-j}, the exact weight on its column is
```
p^max(0, s_U−v_p(j), s_V−v_p(D−j)).
```
The weighted-column criterion, with the same column T^D, therefore works without merging the two depths. Multiplying by U^{p^{s_U}} carries any solution up one degree step even if s_V is much larger. For existence, raising the entire fixed product to p^S works. At finitely many primes the degree grid is ∏p^{s_U}, but the coefficient CRT uses ∏p^S. Keeping only a single maximum depth would impose a fictitious increase in degree. At p=3, depths (s_U,s_V)=(1,3) and fixed factor G=U need degree 3 (use U³), not 27; reversing the named legs need not preserve this degree grid. This comparison is stated in the fixed chart; translation can mix legs of unequal precision.

### Tiny integer replay

```js
const mod = (a,m)=> (a%m+m)%m;
function rootsWork(a,b,degree,power){
 if(degree%power)return false;
 for(let j=1;j<=degree;j++)if(mod(a**BigInt(j)+b**BigInt(j),power))return false;
 return true;
}
const lin = a => Array.from({length:27},(_,b)=>BigInt(b)).filter(b=>rootsWork(a,b,27n,27n));
if(lin(3n).length!==0 || String(lin(9n))!=="18")throw Error("missing-root census");
if(27n%3n || (3n*1n)%3n)throw Error("directional leading term");
```
