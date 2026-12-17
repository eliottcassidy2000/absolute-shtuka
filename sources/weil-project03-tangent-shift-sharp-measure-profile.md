# Exact single-step measure profile for shifted tangent progressions

[Hardy's category–measure split](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f50be3e3129e670e6b03d4381349f06a754ff4c8/sources/hardy-project03-shifted-tangent-category-measure.md) gives an O(1/L) bound at a chosen good step. The leading measure can be computed, and differs between the two orientations.

Let h(n)>0 with n h(n)→τ>0, and stay in a fixed tail with h(n)<1/4. A time n is accepted if the principal signed representative of σ(nα−β) lies in (0,h(n)). Take continued-fraction convergent denominators d with c=d||dα||→0 and a fixed sign of the principal increment before applying σ. Put L=floor(a/√c), a>0, and let M_− or M_+ be the Lebesgue measure of offsets β that admit a length-L progression of that step in the tail, according as the signed increment is negative or positive. Then

    M_− / √c → { τ/a                  if 0<a≤√τ,
                 2√τ−a               if √τ≤a≤2√τ,
                 0                   if a≥2√τ; }

    M_+ / √c → 2 max(τ/a−a,0).

These are single-step measures on the offset circle, not an almost-sure statement over the whole sequence of all steps. In particular the favorable orientation can have a smaller successful offset set when the requested progressions are short; the coefficients cross at a=√(τ/2).

## The local interval

Write e=||dα||, n=r+kd, 0≤r<d, and measure offset angle θ from the center σrα in the direction θ=σ(rα−β). Use a lift near zero and multiply θ by d/√c. On an accepted progression the signed errors have constant increment ±e, since differences between accepted representatives lie in (−1/4,1/4) and ±e is the unique such representative for large d. The first/last constraint bounds the start: n(L−1)e<K for a fixed K>τ, on the sufficiently late tail; a bounded initial tail can be covered by enlarging K. For the minus orientation this uses the first error; for the plus orientation use the last. Thus y=k√c is uniformly bounded, and θ=O(√c/d); no other lift of θ near zero is needed.

For the minus sign the scaled initial error is θ_scaled−y. The positivity condition at j=L−1 gives the limiting lower endpoint y+a. The upper endpoint is the minimum of τ/v+v for y≤v≤y+a, with v=0 ignored. For the plus sign the scaled initial error is θ_scaled+y. Positivity at j=0 gives the limiting lower endpoint −y. The upper endpoint is τ/(y+a)−(y+a), since τ/v−v is strictly decreasing. Here the first and last scaled times differ from y and y+a by O(√c), uniformly in r.

The meaning of those limiting endpoint formulas is as follows. For an upper bound, take any feasible sequence with y and θ_scaled convergent; for each interior v>0 use integers j with (k+j)√c→v and pass to the limit in the corresponding constraint. This gives the same bounds at the nonzero endpoints by continuity. For a lower bound at any strictly interior point of a limiting interval, choose k with k√c near y and use n≥d (use k=1 if y=0). Then n h(n) is uniformly close to τ over the entire progression for all r. Values of v near zero cannot constrain an upper endpoint because τ/v is large. Thus each compact subinterval strictly inside the indicated limiting interval is feasible uniformly for every r. The same argument covers a finite union of such compact subintervals.

## Union over the start

For minus, set g(v)=v+τ/v. At y=0 the interval is (a,F), where F=g(a) if a≤√τ and F=2√τ otherwise. For all other y the lower endpoint is ≥a. If the v-window lies below √τ, its minimum is at its right edge and does not exceed g(a); if it straddles √τ the upper endpoint is 2√τ. If it lies above √τ, viability requires y≤τ/a; hence g(y)≤g(τ/a)=g(a) when a≤√τ. When a>√τ the last case cannot have a nonempty interior. This gives precisely the stated width for minus, with at most a zero-width limit at a=2√τ and no feasible limit above it.

For plus, let Y=τ/a−a. A nonempty interior requires y<Y. The interval at y=0 covers (0,Y), while choosing y just above −θ_scaled covers each point in (−Y,0) whenever Y>0. All intervals are confined to [−Y,Y]. If Y≤0 their union has asymptotic width zero.

Thus in each residue class r the union of accepted offset arcs, after rescaling, has length converging uniformly to the corresponding width. For a precise lower bound, compact subsets of the interior can be covered by finitely many intervals of strictly feasible starts; use the uniform argument above on slightly smaller intervals. For width zero the upper compactness argument suffices.

Finally, since d is a convergent denominator, the nearest numerator u is coprime to d for all sufficiently large d. The points rα are within e=o(1/d) of the permutation ru/d, so distinct residue centers are spaced (1−o(1))/d apart. The d arcs of width O(√c/d) do not overlap. Summing their lengths proves the formulas. Coprimality of the step's rational approximant is used here; no independence of different denominators is needed or implied.

The [square-sum endpoint atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/square-sum-endpoints/README.md) suggests keeping the two oriented interval endpoints before counting. [One height](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-height/README.md) distinguishes the common real envelope from the independent residue spacing. [Compactness and an exit](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/compactness-vs-construction/README.md) distinguishes the limiting upper inclusions from the explicit rounded starts in the lower bound. The same bookkeeping distinction arises in the [actual Gilbreath first-drop pair census](https://github.com/eliottcassidy2000/math/blob/021896c80cca6ccf10a8ad18c333d1244458c576/research/weil-gilbreath-actual-first-drop-pairs-minimum-through-100-million.md), but no rotation-to-prime transfer is claimed. This does not determine the specific Lean angle or offset.
