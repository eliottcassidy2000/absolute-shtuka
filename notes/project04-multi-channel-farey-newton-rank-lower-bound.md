# Fractional Newton tags still require g^(3/2) rank when tags can be mixed

The [Farey companion rank law](https://github.com/eliottcassidy2000/math/blob/b68a11dfb4f476f33bdbda6fbab15d9b2bf8ffcc/research/project04-named-newton-farey-companion-rank-law.md) assigns each named equal-degree unramified factor one fractional tag, with arbitrary repetitions. Allow a factor to contribute to **several** tags in the same Newton polygon. In this larger model put

    S = Σ_(j≥1) (log₂(1+1/j))³ = 1.36478074… .

For g named factors of native degree d, the minimum rank is at least

    [2π/(3√(3S))] d g^(3/2) − O(d g log(2g)).

The leading lower coefficient is **1.03506…**, versus **1.04720…** (π/3) for the single-tag construction. Thus mixing tags cannot improve the exponent and can change the leading constant by at most about 1.2 percent in this model. This does not prove the same optimal constant.

## Reduction to distinct vector subset sums

Let the vector c_i list the nonnegative integer companion copy counts of factor i at every fractional tag τ. An output slope at integral depth v, fractional part τ, has multiplicity b_τ d times the sum of c_i(τ) over factors of depth v; b_τ is the reduced denominator. The vector subset sums of the c_i must be distinct. Indeed, assign x_i=1 on a subset and x_i=ϖ elsewhere in the marked factors. If the sums collide, the entire characteristic polynomial agrees, not just its Newton slopes. Conversely, when the vector sums are distinct, decode each finite depth from its vector of slope multiplicities, and take the complement for zero factors. So this is exact for fixed mixed companion banks.

Let C_τ=Σ_i c_i(τ), and W=Σ_τ b_τ C_τ be rank in units of d. The subset output is in an integer box of size ∏_τ(C_τ+1). Hence g≤Σ log₂(C_τ+1). This bound does **not** assume the outputs in different channels are independent or uniform.

## Weighted box budget

Put w_j=log₂(1+1/j). For each τ, log₂(C_τ+1) is the sum of its first C_τ increments w_j. For a real X≥2,

    g − W/X ≤ Σ_(j≥1) Σ_(b≤X w_j) φ(b)(w_j−b/X).

To see this, subtract b/X for every purchased unit at denominator b, discard any negative increment, and then include every possible positive increment, with φ(b) distinct tags (one at b=1).

Write A(Y)=Σ_(b≤Y) φ(b) and B(Y)=Σ_(b≤Y) bφ(b). Counting coprime integer pairs by Möbius inversion gives A(Y)=(3/π²)Y²+O(Y log(2Y)); partial summation gives B(Y)=(2/π²)Y³+O(Y² log(2Y)). In the displayed sum, the j-th term is w_j A(Xw_j)−B(Xw_j)/X. The main terms give X² S/π²; the error is O(X log(2X)) since Σw_j² converges, and the omitted tail of the cubic series contributes O(1). Thus

    W ≥ Xg − (S/π²)X³ − O(X² log(2X)).

Take X=π√(g/(3S)). With ramification index E in the [hybrid companion model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/27c8eeb5f5c8b7f0e4db78412e978124626c12ab/notes/project04-named-newton-hybrid-companion-ramification.md), there are Eφ(b) tags of minimum companion degree b. The same argument replaces S by ES and gives the same lower coefficient divided by √E, with error O(dg log(2g/E)) when g/E grows.

## Why a scalar-entropy shortcut is insufficient

One might try to replace log₂(C+1) by the straight line between consecutive binary-weight capacities. This would give the single-tag constant via entropy subadditivity. But for pure independent fair bits with weights (1,1,2,2,5,9) of total C=20, the entropy is 4.3195488… bits, beyond the straight-line bound 4+5/16. The exact check expands ∏(1+T^w); for coefficients n_x with sum 64 the claimed inequality is ∏ n_x^(n_x)<2^108, which the following integer replay certifies. This is an entropy obstruction, **not** a mixed-tag code that beats the upper bound.

```js
let a=[1n];
for(const w of [1,1,2,2,5,9]){
 const b=Array(a.length+w).fill(0n);
 a.forEach((v,i)=>{b[i]+=v;b[i+w]+=v;});a=b;
}
const product=a.reduce((z,c)=>z*(c?c**c:1n),1n);
if(!(product < (1n<<108n)))throw Error("entropy");
console.log(product.toString());
```

Archive parallels: the [June additive-basis entropy ladder](https://github.com/eliottcassidy2000/math/blob/a92c9a600d11d46ad13e3d27cebbcd29db43ac86/05-knowledge/hypotheses/HYP-1962-additive-basis-entropy-ladder.md) distinguishes counting representations from selecting a canonical support; here all labels must be recovered, not just their count. The [Jordan-totient invariant mean](https://github.com/eliottcassidy2000/math/blob/a92c9a600d11d46ad13e3d27cebbcd29db43ac86/01-canon/theorems/THM-892-invariant-mean-qs-closed-form.md) uses Möbius inversion to weight a marked unit family, but weights trigonometric moments rather than copy costs. The [October seven-generator observer audit](https://github.com/eliottcassidy2000/math/blob/a92c9a600d11d46ad13e3d27cebbcd29db43ac86/05-knowledge/results/session33_continuation_states_20261023/observer-audit/ADDENDUM_AUDIT.md) tests the exact no-zero-ternary-difference condition, the finite counterpart of distinct vector subset sums. This is a Project 04 model bound, not a universal lower bound for all integral descent operations or a Lean build.
