# Every nonsplit Frobenius window misses exactly the regular direction

Combine the [smoothed square-mesh criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/174d00681eecb9f0d005b5821adf541d9aff702a/research/erh-smoothed-split-window-one-sided-natural-scale.md) with [cyclotomic multiplicity cancellation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e3043b4c79aa12181411879fc3f4e5a217887a73/research/chebotarev-cyclotomic-weighted-zero-cancellation.md) and the [two-sided A5 contrast](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7948b371c0b787afab02499d26eb0c8b7c531fdb/research/erh-a5-order-five-contrast-window-hecke-divisor.md). The resulting all-class statement identifies the precise integer multiplicity of what a full nonsplit bank can miss.

Let L/Q be fixed finite Galois, group G of order n. For a real class function f let δ_f be its mean and let r_f(a) be the centered sum of f(Frob_p)/p up to exp(a), subtracting δ_f log a and its fixed Mertens constant. Define
```
S_f(a)=∫_0^1 r_f(a+u)du,     W_f(a)=S_f(λa)−S_f(a),    λ>1 fixed.
```
The finite set of ramified primes is omitted. At any nontrivial spectral point ρ put m_χ(ρ)=ord_ρ L(s,χ) for irreducible Artin characters χ, with poles carrying negative order. Meromorphicity here is classical Brauer induction, not Artin holomorphy. Write V_ρ=Σ_χ m_χ(ρ)χ. Then:

1. The two-sided bound |W_f(log x)|=O_(L,f,λ)(1/(√x log x)) at all sufficiently large perfect squares is equivalent to ⟨f,V_ρ⟩=0 at every ρ in Re ρ>1/2 other than the known pole at 1.
2. If the bound holds separately for every nonsplit class, then at any off-line Dedekind zero V_ρ=b_ρ Reg_G with b_ρ a **positive integer**. In particular the Dedekind zero has multiplicity n b_ρ. Therefore the entire nonsplit bank detects every off-line Dedekind zero of multiplicity less than n. At A5 the first possible invisible multiplicity is 60, with irreducible Artin orders proportional to (1,3,3,4,5).
3. This blind direction cannot be repaired by rereading prime powers of the same nonsplit tests: at such a ρ the coefficient for any power read f(g^j) with f(1)=0 still vanishes. A function with a nonzero value at the identity does see it. This is an exact statement about the linear zero readout, not a claim that a common off-line zero actually exists.

## Smoothed test for one real class function

By [the named cyclic reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0805420248dbc9d8f7f5dcd2747562b5fc4cec45/research/erh-frobenius-class-hard-window-cyclic-boundary-transfer.md), applied linearly to the classes, the Euler logarithm F_f is a finite sum of cyclic Hecke logarithms plus a finite ramified correction. Its local log coefficient at ρ is ⟨f,V_ρ⟩ by Artin induction and the irreducible character expansion. The first-power rational prime series differs by a holomorphic function on Re s>1/2. The fixed-field class boundary estimate gives r_f(a)=O(1/a), also for signed f by finite linearity.

If the spectral coefficients vanish right of the line, the once-integrated Hecke explicit formula gives
```
∫_1^X (θ_f(t)−δ_f t) dt = O_(L,f)(X^(3/2)),
θ_f(t)=Σ_(p≤t)f(Frob_p)log p.
```
Indeed the finitely many Hecke terms can first be grouped by the same zero, canceling the right-hand terms before estimation. The remaining X^(ρ+1)/(ρ(ρ+1)) terms have absolutely summable coefficients (fixed-field zero counting), and removing all higher prime powers costs O_(L,f)(√t) in θ via Chebyshev's upper bound. See [the classical Hecke explicit formula](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf) and the linked smoothing note. Partial summation with 1/(t log t), integrating by parts against the displayed integrated error in both the tail and the log-coordinate average, gives S_f(log x)=O(1/(√x log x)).

Conversely S'_f(a)=r_f(a+1)−r_f(a)=O(1/a), so W'_f(a)=O_(λ)(1/a) almost everywhere. Rounding in a to the square mesh costs only O(1/(√x log x)). The resulting real bound telescopes along λ-dilation, giving S_f(a)=O(e^(−a/2)/a). This makes the smoothed Laplace transform holomorphic in Re z>−1/2. Up to entire cutoff terms it is the transform of r_f times (e^z−1)/z. The factor is nonzero for Re z<0, so every nontrivial logarithmic singularity at z=ρ−1 with Re ρ>1/2 survives unless its log coefficient is zero. The known density singularity at zero was removed by centering. This proves assertion 1.

## Integral obstruction of the full bank

For a class indicator, ⟨f,V_ρ⟩ is the conjugate of V_ρ at that class times its density. Vanishing for every nonidentity class therefore forces V_ρ to be supported only at 1, hence a multiple of the regular character. Inner product with the trivial character gives an integer multiple b_ρ=m_1(ρ). The order of ζ_L at ρ is V_ρ(1), by the regular Artin determinant; at an actual zero this makes b_ρ positive. For any f supported off the identity, the power-pulled function g↦f(g^j) also vanishes at the identity, so is orthogonal to this same direction. This proves assertions 2 and 3. In algebra the pattern Reg_G is an allowed integral coefficient vector; the test alone cannot exclude it. No nonzero lower bound on its actual occurrence is asserted.

The archive connections are the [paired Chebyshev reads](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5d38dec2487d605f1d1b325507ca27abb7b5e3bf/research/artin-uniform-bin-resonant-stieltjes-exact-grid-recovery.md) (compare an exact missing direction), the [named cycle/cokernel mark](https://github.com/eliottcassidy2000/math/commit/eed957ff3c94dde33acc5c89646b84591598d1fc) (powering need not restore a vanished coordinate), and the [marked lattice](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) (integrality turns proportionality into a multiplicity threshold). No global absolute-shtuka construction or GRH proof follows.
