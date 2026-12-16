# Project 03: one lower Ackermann index at all three closing inputs

The reading edition's [#1000](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/pull/1000), pinned at [047631f8](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/047631f8f9d7279aa479579e60ac30e918137ed5), explains the archive's closing indices (7,11,12). Those are sufficient, not forced by the closing theorem. The *same three lift hypotheses* follow with indices **(6,10,11)** and shift **+3** in place of +5. This is an independent arithmetic proof using the actual archive interfaces; no Lean recompile or change to the archive is claimed.

## Symbol ledger and exact downstream claim

All archive links pin e4d4ff2f. Write A_m(b)=ack m b in the Mathlib convention, T_h(x)=expTower h x, and D(g)=T₅(10⁸(g+1)³). Definitions: [M26075, w719260](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M26075.lean#L8-L10), [M51621, w642877](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M51621.lean#L31), [M51105, w126701 and v383889](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M51105.lean#L9-L15). The jump is J(G)(b)=G^[G^[99](b)](b). The predicate Lift_k(G,F) is Good(G) and J^[k](G)(b)≤F(b) for all b. Here J^[k] iterates on functions, and G^[n] iterates on integers.

[Archive M03846](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M03846.lean) takes D≤A₄^[5] (w902838), propagates through jumps (w258389 and w069405), then uses w120644 to collapse fixed iterates to a larger index (w540511). Compare the [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/047631f8f9d7279aa479579e60ac30e918137ed5/Edition/P/Arithmetic/A/AckermannBoundsForIteratedGrowth.lean#L12-L124).

[Archive M92690, w026272 and w852761](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M92690.lean#L23-L51) consumes Lift₁(J D,A), Lift₅(J D,B), Lift₁(J^[6] D,C), with Good(D) and the original frames. The other theorem inputs stay unchanged. We supply A(g)=A₆(g+3), B(g)=A₁₀(g+3), C(g)=A₁₁(g+3). In particular the exact degree predicate w101778 and w174758 can take the new B; the other fields of the closing record take new A and C as named. This is not a claim about optimal closing indices or about separately assembled corollaries.

## 1. Start at index three

The shift by 3 conjugates A₃ to exponentiation: A₃(x)+3=2^(x+3), so A₃^[t](g)=T_t(g+3)−3 exactly. At g=0 we have T₃(3)=2^256>10⁸+1. At each increase in g, T₃(g+3) grows by a factor at least eight (the exponent T₂(g+3) increases by at least three), while (g+1)³ grows by a factor at most eight. Hence T₃(g+3)≥10⁸(g+1)³+1 for all g. Since increasing the integer input to T₅ by one raises its value by more than three, D(g)≤A₃^[8](g). Eight is sharp for this **base comparison**: A₃^[7](0)=T₅(T₂(3))−3=T₅(256)−3<D(0).

## 2. Pay at most four, then three, iterates per jump

Suppose G≤A_m^[s] pointwise with m≥3 and 1≤s≤8. Put B=A_(m+1). Monotone comparison and archive w120644 give
```
G^[n](b) ≤ A_m^[sn](b) ≤ B(sn+b).
```
In particular G^[99](b)≤B(x) for x=792+b. For any x≥b, we have B(x)≥b and B(x)≥13; since B(x+1)=A_m(B(x))≥8·2^B(x)−3, we get 8B(x)+b≤9B(x)≤B(x+1). Therefore
```
J(G)(b) ≤ B(s G^[99](b)+b) ≤ B(B(793+b)).
```
Now B is strictly increasing on the naturals. B²(0)≥A₄(1)=65533, so B²(b)≥793+b, yielding J(G)≤B^[4]. If m≥4, already B(0)≥A₅(0)=A₄(1)=65533, so B(b)≥793+b and J(G)≤B^[3]. The argument is uniform at b=0; it does not extrapolate a large-input comparison to the small arguments used in the geometric closing condition.

Starting at the eight-iterate index-three bound gives J(D)≤A₄^[4]. By the stronger case at each later step, J^[i](D)≤A_(3+i)^[3] for every i≥2. One final application of w120644 gives J^[i](D)(g)≤A_(4+i)(g+3). Apply at i=2,6,7 and use the existing Good-of-iterates proof in [M35996, w812168](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M35996.lean#L76-L82). These are exactly the three lift inequalities consumed by w026272. They change a resource envelope, not the construction of the arithmetic frames.

## What this reads, and what it does not

This edge locates genuine structure in the released source: nested iteration is a numerical resource comparison, while the geometric pipeline only consumes order predicates witnessed by sufficiently large functions. A changed resource envelope leaves the named curves, degree predicate and frame construction intact. In particular this edge does not build a global space, a Frobenius transport, an absolute-shtuka definition, or a new proof of the deep inputs to the closing theorem. Natural next check: transport just this arithmetic substitution into the readable Lean theorem and audit which downstream named projections require explicitly updating their numerical statements.

## Subsequent same-thread sharpening

[The exact envelope proof](https://github.com/eliottcassidy2000/abstract-structures/blob/5879638fe9216b3c1b7bac4806320e641855d13e/concepts/guarded-computation/project03-exact-ackermann-index-and-shift.md) uses the intermediate comparison J(G)(b) ≤ B(B(793+b)) above, rather than immediately paying a uniform number of iterates. It proves that +2 suffices and is necessary at b=0, and that these three levels are minimal among fixed-shift Ackermann envelopes. The +3 proof here remains a sufficient source crosswalk, not an optimality claim.
