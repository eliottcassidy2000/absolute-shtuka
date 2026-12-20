# Sharp two-level gluing with edge-dependent price distortion

Let G→Q be a surjection of finite abelian groups with kernel size K, with Q nontrivial. Put a G-label on each oriented edge of a finite graph. Give edge e a fine price w_e>0 and a coarse price r_e w_e, where

    0 < l ≤ r_e ≤ u < infinity.

Let A and B be the separate optimal coarse and fine costs, each using its **actual** edge prices, and let C be the optimum using a single G-potential. The sharp all-host bounds are

    C ≤ B + min(u B, [(1+1/l)/(1+1/(K u))] A),
    C/(A+B) ≤ (1+u)(1+l) / [1+l+l u+l/K].

If A+B=0 then C=0. At l=u this recovers the [proportional price law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/59f44c87c1144ed20acbb139ad08564730945fcb/research/hadamard-project11-two-level-premium-unequal-level-prices.md) with fine price scaled to 1. Without a bound on distortion there is **no universal constant**, even on a single simple cycle. Thus the equal-proportional-price cactus theorem is not pricing-invariant.

## Coupling and two complementary bounds

Start from a fine optimum. Let O be the total *coarse-price weight* of its coarse-bad edges, so its joint cost is B+O and O≤u B. Choose a coarse optimum. Give every quotient correction value one independent uniform lift in its fiber and apply these lifts at the corresponding vertices. Equal correction values leave the edge unchanged. For different correction values the fine adjustment is uniform in its fiber, so a newly coarse-clean edge is fine-clean with probability 1/K.

Let X and Y be coarse-price weights of old coarse-bad edges which are newly cleaned, or remain bad, respectively, so O=X+Y. For each newly coarse-bad edge let Z_0 and Z_1 denote total coarse-price weights according as the old fine residual was zero or nonzero. Then A=Y+Z_0+Z_1. The expected fine cost drops by at least X/(K u) on the newly clean edges, because their fine-price weight is at least X/u. It increases by at most Z_0/l on formerly fine-clean edges that become coarse-bad. Other fine costs are unchanged. Therefore some repair has total cost at most

    B + A − X/(K u) + Z_0/l
     ≤ B + (1+1/l) A − O/(K u),

using 1/(K u)≤1/l on the retained old error weight Y. Take the better of this and the original solution. Maximizing the smaller of O and (1+1/l)A−O/(K u) gives the first bound, using also O≤u B. Its ratio to A+B is largest where the two displayed caps meet: A/B=l(u+1/K)/(1+l). The ratio increases before that point and decreases afterward, giving the second bound.

## Sharp family and the failure without distortion control

Use K internally disjoint main paths whose labels sum to the K different lifts of one coarse value. Each path has fine price 1 and coarse price u on every edge. Add one outlier path of a different coarse value, with fine price w=(K u+1)/(1+l) and coarse price l w on every edge. Each path can concentrate its discrepancy on a single edge. Since 1≤w and l w≤K u, the fine optimum matches the outlier and the coarse optimum matches the main fiber. Thus B=K and A=l w. The common cost is K(1+u): matching the outlier pays this directly, whereas matching any main lift costs (1+l)w+K−1, equal to the same number. An unrepresented terminal difference cannot improve it. Taking the paths of equal length ≥2 gives a simple host, with arbitrary girth.

For unbounded distortion, there is an even smaller example. Take two internally disjoint paths with totals distinct already in Q. In one path use (coarse,fine)=(T,1) per edge, and in the other (1,T), T≥1. Separate costs are 1+1, from choosing opposite paths. Any common potential pays at least T+1 and either path total attains it. The two paths form a cycle. This is a statement about independently assigned selector prices, not integral descent or the original equal-price lattice realization.
