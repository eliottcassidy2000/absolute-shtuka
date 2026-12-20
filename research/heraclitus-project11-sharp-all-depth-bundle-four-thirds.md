# Sharp all-depth bundle precision factor: four thirds

For any finite refining sequence of partitions of positively weighted labels, choose one label for all layers or optimize each layer independently. The layer loss is the mass outside the chosen label's class. For **any** nonnegative layer prices, the common optimum is at most **4/3** times the independent optimum. This is the sharp universal factor for path bundles with proportional edge prices across layers: [binary bundles charging every digit already approach 4/3](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7cea6c1600eef6735d51fac4f02c323cc611dfda/research/euclid-project11-binary-many-level-four-thirds-family.md). The proof gives a distribution on at most **three** terminal labels whose expected loss satisfies the factor at *every layer separately*, so one label suffices after the prices are fixed. It closes the gap left by the [three-halves certificate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3061efbf781a23047d25206fc30f416d71c6cb3d/research/heraclitus-project11-any-depth-bundle-three-halves.md). It is not a bound for all gain graphs.

## Target and the three terminal witnesses

Normalize total mass to 1. Let m be the largest class mass in the current layer. To bound loss by 4(1−m)/3, require mean retained mass at least D(m)=(4m−1)/3. Nothing is required for m≤1/4. Collect every class that is largest at a layer with m>1/4; mark the deepest winning layer of each collected class. The inclusion-minimal members are disjoint and therefore number at most three. Choose a terminal label from each. Every collected class contains some chosen label. The minimal classes are disjoint not only from one another: a collected class C not containing a particular representative is disjoint from its minimal class, since the opposite inclusion would contradict minimality. If that representative's marked winning layer is later than the layer of C, its *current* class has mass at least its terminal mass, greater than 1/4. If its marked layer is earlier, its terminal mass is at least the current m, by monotonicity of maximum class mass. These two accounting rules apply even if two other representatives still share a current class.

## One or two witnesses

With one witness all marked maxima are attained. With two, classes containing both need no check. At a layer where only the first representative wins, write a=m for its mass and b for the second representative's current mass; give the second representative probability x. The constraint is x(a−b)≤(1−a)/3. In the opposite type the symmetric constraint caps 1−x. Ignore zero denominators, and define R₁ and R₂ to be the maxima of the two risk quotients (winning mass minus other mass, divided by 1 minus winning mass). A layer with winning mass 1 cannot be a one-witness layer because the other witness has positive mass. If either risk is zero, choose the representative that incurs none.

Otherwise take layers attaining both risks; suppose the later one's winning mass is z. The earlier losing representative is the later winner, whose mass is then at least z. The earlier winning mass is at most 1−z. Thus the earlier risk is at most (1−2z)/z and the later one at most z/(1−z); positive risks imply 0<z<1/2. Therefore
```
1/R₁ + 1/R₂ ≥ z/(1−2z) + (1−z)/z ≥ 3,
```
the last difference being (1−3z)²/[z(1−2z)]. This is exactly the feasibility condition for x≤1/(3R₁), 1−x≤1/(3R₂).

## Three witnesses

First try probability 1/3 on each. The only layers where this could miss D(m) have a winning class containing **two** representatives and m>5/8:

* If a winning class contains just one representative and m≤1/3, its own contribution m/3 suffices. For m>1/3, two other earlier witnesses would require disjoint masses totaling at least 3m>1. If both are later, both supply more than 1/4, and m≤1/2. The average exceeds (m+1/2)/3≥D(m). If exactly one is earlier, disjoint mass gives 2m+1/4<1, so m<3/8, and the one later witness supplies enough: (m+1/4)/3≥D(m).
* If it contains two representatives and the outsider is earlier or at this layer, disjoint mass gives m≤1/2, so 2m/3 suffices. If the outsider is later it supplies more than 1/4, and (2m+1/4)/3≥D(m) whenever m≤5/8.
* If it contains three, the average is m.

If there is such an offending layer, call the pair A₁,A₂ and the outsider B. All offending classes are nested (mass >1/2) and must contain the same pair. Every collected winner containing only B comes strictly later than **every** offending layer: otherwise the earlier B-only class has mass at least the offending mass and is disjoint from the later pair class. Let b₀ be the largest winning mass among B-only layers; it exists from B's minimal class, so b₀>1/4. At each offending layer B's current mass is ≥b₀.

Try probabilities x to B and (1−x)/2 to each A, where x=min(1/3,b₀/[3(1−2b₀)]). This is well defined since an offending class forces b₀<3/8. At an offending layer with outsider class mass b, the needed condition is x(m−b)≤(1−m)/3. It follows from m≤1−b and b≥b₀ (if b≥1/2 the case is impossible). Reducing x below 1/3 cannot hurt any other winning class containing both A's.

It remains to check winners containing not both A's. If x=1/3, all were already checked. Otherwise b₀<1/3:
* A B-only winner of mass m≤b₀ is served by xm alone, because x≥(4b₀−1)/(3b₀); the difference has numerator (1−3b₀)². The demand per mass is increasing in m.
* No winning class can contain B and just one A. Before any fixed offending layer it would have to contain both A's by refinement; after that layer B lies in a distinct branch from both.
* An A-only winner is strictly after a fixed offending layer (the A's were then together). If m≤1/3 its own probability ≥1/3 suffices. Otherwise B's terminal winning layer is later, since its winning mass is ≤b₀<1/3. If the other A is also later, both other current classes have mass >1/4 and m≤1/2; the A-only winner has probability at least 1/3 and the three contributions still give at least (m+1/2)/3. If the other A is earlier or at the same layer, disjoint mass gives m<3/8. The winning A and B alone give at least ((1−x)/2)m+x/4≥m/2≥D(m).

This proves the desired layer inequalities. Sum with the layer prices; one of the at most three labels costs no more than the common weighted average.

## Checks and scope

The two- and three-witness probability constructions passed a direct layer-by-layer check over 35,000 positively weighted binary trees of depths 1 through 7, including all branches of the proof. The exact algebraic inequalities above prove the result for arbitrary branching, not just binary trees. For path bundles, collapse each path to its gain and cheapest edge as in the [theta proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cfe394840357c20aebdd04220c3465ec507f1179/research/lagrange-project11-theta-sharp-eight-sevenths-premium.md); proportional prices make that same edge cheapest at every layer. Arbitrary edge-specific schedules or interacting graph blocks are not covered. This is an optimization theorem for the selector model, not integral descent.
