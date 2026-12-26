# Nonzero-residue 3-adic quotient inverse trees: at least two good branches and a bounded bad reset

Extends [the explicit derivative-denominator inverse ledger](https://github.com/eliottcassidy2000/absolute-shtuka/commit/316c0ec647eb2961944675650d044bd40cf858c9) and [Heraclitus' embedded-point tree](https://github.com/eliottcassidy2000/each-problem/commit/c22f4dd54fe30520730af3985b2943c1692d6967). Here H denotes the same explicit two-variable Alpoge quotient, not an original M26042 polarizable endomorphism.

Over the 3-adic residue field let an integral target have first coordinate V≠0. Put C=T−V²+V³. Call a residue target good if C≠0, bad if C=0. Every good target admits exactly three distinct integral inverse points (over the algebraic closure), and every bad target admits exactly one integral inverse point. The latter holds even if the characteristic-zero cubic has repeated roots: its unique simple residual root lifts, while the other roots are on the nonintegral/missing branch (z unit and l nonunit or zero). All integral inverse points again have nonzero first residue coordinate. Thus this part of the integral tree never visits the more delicate zero-residue stratum.

### Good parents have at most one bad child
With w=2−t, the residue inverse equations are
  V=w v,   C=w²(2−w).
Here w≠0 on every integral branch because V≠0. The child's bad condition is t−v²+v³=0. Multiply by w³ and use the target equation:
  w³(2−w)−V²w+V³ = w(C−V²)+V³=0.
Since V≠0 this linear equation has at most one w. In particular every good parent has **at least two good children**, and if C=V² no child is bad. More explicitly if C≠V² the only candidate is w=−V³/(C−V²), and it is bad exactly when w²(2−w)=C.

### Bad parents reset within at most two integral edges
For a bad residue (V,V²−V³), the only simple residual root in the z-cubic is z=V+2, with l=2. Thus its unique integral child is exactly the residue (−V,0). The next C is −V²(1+V), which is nonzero unless V=−1. If V=−1, the child is (1,0), still bad, and its child is (−1,0), with C≠0. This proves the reset is at most two edges. It is a statement about the actual integral branch, not a probabilistic assumption on marks.

### Uniform integral branching lower bound
Starting at a good target let F_m be the infimum number of actual integral depth-m inverse points across integral lifts with such a residue. Since the other two branches of a bad child never contribute integral points at that step, but its one branch resets after at most two edges, we get
  F_0=1, F_1=3, F_2≥7,
  F_m ≥ 2 F_(m−1)+F_(m−3) for m≥3.
If a good node has three good children the same bound follows since F_m is nondecreasing (every actual integral node in this stratum has at least one integral child). Thus F_m≥c lambda^m where lambda>2 is the positive root of lambda³−2lambda²−1=0 (lambda≈2.20557), with c a positive absolute constant from the three initial values. A bad root changes only the first one or two steps. In particular no wholly integral subtree from nonzero first residue degenerates into a single infinite branch.

The lower bound is not asserted sharp: algebraic residue constraints may prevent the worst allowed traffic pattern from recurring. No equality with the generic full ternary tree is asserted either. The original embedded P tree has V=0,T≠0 and is a different stable stratum with exactly 3 branches forever. The present branch/reset dictionary captures the exact denominators lost by the contracted divisor, and suggests a concrete next global graph question: which ordered sequences of visits to the bad curve can be realized by actual residue itineraries?

Archive lenses: [local dilatation content](https://github.com/eliottcassidy2000/each-problem/commit/e59722fb15e9fb90105d0c8571065454ca6672eb), [physical Collatz carry automaton](https://github.com/eliottcassidy2000/math/commit/185e2e4670875037ae6c7706fa76b572df90dd25), [first-exit value-group stabilization](https://github.com/eliottcassidy2000/absolute-shtuka/commit/f464fc2f7e7cb8a076b235136ea6032aa7afa114). These share named state transitions but do not identify a nonproper quotient with an absolute shtuka.
