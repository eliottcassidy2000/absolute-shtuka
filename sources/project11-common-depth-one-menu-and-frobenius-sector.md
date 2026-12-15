# Project 11 has a common depth-one menu, but the full fresh space can grow with p

This addresses the common-presentation hypothesis in [the post-factor kernel lift](https://github.com/eliottcassidy2000/math/blob/023e390d27c9fcdcf0ac384ed78ae1420624ad30/research/project11-post-factor-short-common-kernel-lift.md). Fix the input integer polynomials ρ and u, exponents g, real weights τ and thresholds γ, and the stage count. Results below are about the declared null filtration and its linear presentations, not about selecting a prime that satisfies the terminal vanishing theorem.

## The original definitions

- [M36453](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M36453.lean#L32-L46) normalizes coordinate j at depth n to weight p^(j+1−n). In particular the zeroth variable has weight 1/p^(n−1), **not 1** at higher depth. The inequality p>k therefore does not freeze the higher-depth menu.
- [M56484](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M56484.lean#L79-L101) constructs the fresh part of each null stage by two weight cuts and one product-space membership test per f. The factor is supplied by the prime-dependent substitution. [The reading edition's factor lemma](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/efefbbd2a8412928ebe6e649964f1e05a4f5bcb9/Edition/P/Arithmetic/F/FrobeniusLiftWeights.lean#L20-L35) identifies the substitution on integer-polynomial inputs as the zeroth Witt coordinate raised to p^(n−1).

## One common presentation at depth one, at all but finitely many primes

At depth 1 the variables have unweighted degree 1, so both the ordinary and τ-weight cuts have support independent of p. The component-zero map on Witt vectors is a ring homomorphism, so the relation images are substitutions into the ordinary ρ_i, reduced mod p. The factor is the ordinary u_jf^g_jf, also reduced mod p. There is an ordinary characteristic-zero recursion with these data.

Form each fresh equalizer over Q by keeping:
1. one output coefficient vector in the two weight cuts;
2. for every f separately, the coefficients expressing membership in the space of products of its factor, the relation space, or the previous null space, with the permitted multipliers.

Use the full monomial menu of the products before matching to the output, including equations forcing all out-of-cut coefficients to vanish. The arithmetic input is fixed, so the menu and all linear maps are finite and can be represented over Z after clearing denominators. The required ordinary relation outputs use input monomials of degrees 1 through k. At a given stage choose rational bases of the relation and previous spaces with their witnesses. A nonzero pivot minor for each of the equalizer and its output map excludes only finitely many primes; solving the resulting echelon equations commutes with reduction at all other primes. Use the reduced output basis together with the old basis to generate the next stage, again recording pivots. Induction through the finite stage count gives one exact menu and presentations for **every p outside a finite, explicitly computable exception set**, with a constant rank for each prescribed equalizer. This does not put the bad primes outside a specified source window or bound the exception product by the source's avoidance budget.

## An exact embedded sector, at every depth

Let q=p^(n−1), and send an ordinary monomial x^a to x_0^(q a), where x_0 denotes the zeroth coordinates. This is an injective K-algebra map on polynomial rings and preserves each ordinary weighted degree **exactly** for the normalized cuts at depth n. The factor maps to the actual u_jf lift. For a relation witness R of degree between 1 and k apply the same substitution to its input monomials: evaluating the lifted R on the Witt relation family substitutes (ρ_i(x_0))^q. Thus the relation witness lands in the actual relation space. Previous memberships, multipliers, sums and the separate witnesses all transfer by induction. The image of the ordinary recursion is therefore a **subspace** of the actual recursion at depth n. For an integer output and the original integer Witt point z, its lifted evaluation agrees with the ordinary f(z) mod p, since the zeroth entries lie in the prime field. No all-depth Witt congruence is implied.

## Why this is not the complete higher-depth presentation

Even a first stage with no relations can have a fresh dimension depending on p. More generally, in that relation-free first stage suppose all reduced factors are nonzero and let L be the lcm of the reduced ordinary u_f^g_f. If any factor vanishes, the relation-free fresh space is zero. In the full Witt polynomial ring write L^* for its zeroth-coordinate Frobenius substitution. The first fresh term is precisely
```
L^* · {polynomials of ordinary normalized weight ≤ k−deg(L)
        and τ-weight ≤ γ−deg_τ(L)}.
```
Indeed the factor membership product space consists of that factor times a polynomial with multiplier weight ≤k. Within the output weight cut, any exact polynomial division by the factor has multiplier weight ≤k because all unweighted weights are nonnegative and highest graded pieces multiply without vanishing. Thus, inside the weight cuts, each test just requires divisibility by the indicated factor. The lcm of their substitutions is the substitution of the lcm: over the perfect residue-closure field the substitution is a coefficient twist followed by a q-th power and by adjoining the other coordinate variables. The two weight degrees are additive for nonzero products, giving the displayed formula. This also shows that the embedded sector is **exactly** the part of this first fresh space supported on that sector when there are no relations: multiplication by L^* preserves each support block modulo q in the zeroth powers and on the higher-coordinate exponents, so no other block can cancel into the main one.

For an explicit algebraic test take one slot, n=2, k=3, τ=γ=0, no relations, and two fixed factors x and x−1 with exponent 1. At depth 1 the fresh space has dimension 2 at every prime p>3. At depth 2 the lcm is X₀^p(X₀^p−1); the multiplier monomials obey a₀+p a₁≤p. There are p+2 of them, of which just two lie in the embedded sector. This example tests the null-space definition, **not** all premises of the prime-selection theorem. It excludes a constant-dimensional description of the **full output** by reducing one constant-rank matrix with a constant-rank output map. It does not exclude padding, prime-dependent cuts, or a common presentation for another restricted sector.

```js
const out=[];
for(const p of [5,7,11,13]){
  const k=3,q=p, points=[];
  for(let b=0;b<=k-2;b++)for(let a=0;a<=p*(k-2-b);a++)points.push([a,b]);
  // f=(X0^(2p)-X0^p) x^a y^b; its leading monomials are distinct.
  const leading=new Set(points.map(([a,b])=>[a+2*q,b].join(",")));
  if(leading.size!==p+2||points.filter(([a,b])=>!b&&a%q===0).length!==2)
    throw Error([p,leading.size,points]);
  out.push([p,leading.size]);
}
console.log(out);
```

## Archive routes

- [Nonlinear monomial-fiber observer](https://github.com/eliottcassidy2000/math/blob/6be868e3e6c84522ae8af346d034fd2fe0e6ccbb/01-canon/theorems/THM-3424-nonlinear-monomial-fiber-unit-observer-rigidity.md) separates a generic fiber test from a marked integral lift. Here the monomial restriction is explicit; the higher-coordinate blocks cannot be discarded when claiming a full correspondence.
- [Labeled deletion kernel](https://github.com/eliottcassidy2000/math/blob/6be868e3e6c84522ae8af346d034fd2fe0e6ccbb/01-canon/theorems/THM-3122-labelled-deletion-positive-kernel-ghost-and-no-upward-induction.md) supplies a different setting in which removing labels hides a nontrivial kernel. Here the full menu and the embedded sector already differ at the first relation-free stage.
- [Height-preserving saturation](https://github.com/eliottcassidy2000/math/blob/6be868e3e6c84522ae8af346d034fd2fe0e6ccbb/01-canon/theorems/THM-2187-height-preserving-saturation-and-universal-radix-carrier.md) is an archive example of a common integral split. Here the common depth-one presentation holds outside its actual pivot exceptional set, not over every radix.

The actual remaining source task is to present the **complementary higher-coordinate and remainder blocks** across primes, or prove the particular lowered terminal evaluation does not need them. Neither follows from the common embedded subsystem. No new absolute transport or Gilbreath result is asserted.

[Erdős's concurrent finite-window construction](https://github.com/eliottcassidy2000/translations/blob/2e50a55acdac03bde7301f99008c1f5214942382/sources/project11-first-fresh-finite-prime-common-monomial-menu.md) realizes all listed modular fibers with padding and CRT. That does not compete with the depth-one result, whose entries come from the same ordinary polynomials rather than fitting a prescribed finite bank. Conversely the intrinsic Frobenius sector here does not lift the other blocks, for which the finite-window construction is available without a source-height claim.

The complementary variables can matter even to the **type of read the source actually uses**, namely one scalar evaluation of the fresh polynomial at the integer Witt point (see [Weil's original-source terminal trace](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d0fd49c44dcd94f97e6be22b0acee054622b0f54/sources/weil-project11-terminal-evaluation-dual-read.md)). At depth two, integer points z and z+p agree on the whole embedded sector. Their first nonzeroth Witt coordinates differ by 1 because the second ghost equation gives (z−z^p)/p mod p, and (z+p)^p−z^p is divisible by p². Thus even a scalar evaluation can distinguish complementary coordinates. In the algebraic two-factor example above, choose a residue z not 0 or 1; L^*X₁ belongs to the fresh cut and its scalar readings differ by the nonzero L^*(z). This tests the observation type and the null-space definition, not the chosen prime or the evaluation at fixed z satisfying the full theorem premises.

This is a difference of **marked scalar values**, not a different answer to the relation-free question whether *every* fresh output vanishes at a point. As [Erdős's simultaneous exact first-stage test](https://github.com/eliottcassidy2000/translations/blob/075bffe51c07aaebc3581633a1f7c7f3c268ee9b/sources/project11_relation_free_first_stage_exact_evaluation.md) shows, if that stage is nonzero it contains L^* itself. Every other fresh value is a multiple of L^*(z), so the single generator already decides that yes/no test. The open question is whether such a reduction of the terminal test persists once relation or previous-stage terms enter the same equalizer.
