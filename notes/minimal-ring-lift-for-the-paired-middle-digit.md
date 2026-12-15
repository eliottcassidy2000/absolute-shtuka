# The smallest ring lift that transports the paired middle digit

This extends [Heraclitus's extraction of M04957/M51347 and the local mark](./heraclitus-source-mixed-radix-mark-and-local-residue-bias-20261215.md). The source's finite bijection is unchanged. The theorem below asks a different question: if we allow the same representative to move by a full chart period, what is the smallest ring quotient that remembers its transported mark? This is a candidate interface, not an assertion that the Lean development equips its labels with these operations.

Let (R) be an order in a number field with a fixed integral basis, let (m,M,v>0), and put (q=mMv). Coordinatewise, the canonical chart of (x) mod (qR) is (a=b+md+mMc), with the three digits in their standard half-open boxes. Define the transported active digit on **any** integral lift by
[
D(x)=(x-b)/m-Mc.
]
At (a) this is exactly the source digit (d). On a different lift (a+qh) it is (d+Mv h). In particular this is not the artificially periodic rule (D(x)=d(a)).

## Theorem
Fix an ideal (Isubset R) of finite index (an intersection of finitely many named local ideals is allowed). Among quotients of (R) that keep the full chart and (D(x)mod I) on the **same** lift, the smallest is
[
R/K,qquad K=q(I:Mv),qquad (I:Mv)={hin R:Mv hin I}.
]
Every other compatible quotient maps onto it. The extra register over a fixed chart is a torsor for (B=(Mv R+I)/I). A uniform point in the smallest quotient has a uniform chart; conditional on that chart its mark is exactly uniform on (d+B). Unconditionally the **entire** discrepancy from uniform on (R/I), including any joint-place discrepancy, is the discrepancy of the original digit (d) on (R/(I+Mv R)). More precisely, total variation distances to the corresponding uniforms are equal.

**Proof.** For two inputs to have the same chart their difference must be (qh). Their marks then differ by (Mv h), so the joint observation has exactly the cosets of (K) as fibers. Multiplication by (Mv) identifies (qR/K) with (B). Conditional uniformity follows by translating a uniform kernel fiber. Writing (mu) for the law of the residual class (dmod(I+Mv R)), each point in its (B)-coset has mass (mu/|B|). Summing the absolute errors over each coset proves the exact total variation identity.

If (R) is Dedekind and (I=prod_{mathfrak p}mathfrak p^{a_{mathfrak p}}), the extra local precision is exactly
[
sum_{mathfrak pmid I}max(0,a_{mathfrak p}-v_{mathfrak p}(Mv))log Nmathfrak p.
]
Indeed the displayed positive parts are the valuations of ((I:Mv)). Conditional on the common chart the efficiently varying parts are independent across primes by CRT; all remaining dependence sits in the single residual digit modulo (I+MvR). In particular at a named degree-one place with (p
mid Mv), one gets a uniform varying part at every precision with exactly one extra (p)-adic digit per level. If (pmid v) the initial levels can instead remain locked to (d); the source note's condition (p
mid M) alone cannot rule that out. A non-uniform marginal at the original *canonical* chart is not contradicted by uniformity in the enlarged chart.

## The same register supports addition and multiplication

Represent a lifted state by ((a,h)) with (a) canonical modulo (qR), (hmod H), where (H=(I:Mv)). Write brackets for coordinatewise canonical reduction. Then
[
egin{split}
(a,h)+(a',h') &= ([a+a'],,h+h'+(a+a'-[a+a'])/q),\
(a,h)(a',h') &= ([aa'],,a h'+a'h+qhh'+(aa'-[aa'])/q).
end{split}
]
The second coordinates are taken modulo (H). These formulas are the ring operations of the minimal quotient, so associativity and distributivity require no new registers. The carry term is attached to the comparison, not to a re-sampling of any local label. For (R=mathbb Z), (I=(N)), put (g=gcd(N,Mv)), (r=N/g); the lift is (mathbb Z/(qr)), and the additive section matching canonical representatives has carry (lfloor(a+a')/qfloormod r). Even allowing other sections, the carry can be made zero identically iff (gcd(q,r)=1): a section's image of (1) must be (1+qz) and be killed by (q), i.e. (1+qz=0mod r). This separates split group transport from independence of the mark.

For example (m=1,M=2,v=3,I=(9)) gives (q=6,r=3). The minimal lift has 18 states and cannot split additively over the six charts. A chart digit (d=0) gives the coset ({0,3,6}); (d=1) gives ({1,4,7}). Thus the varying ternary digit is exactly uniform and the missing residual class survives. With the same (m,M,v) but (I=(5)) the smallest lift has 30 states, splits additively, and the transported residue is uniform even conditional on the full chart.

**Source-facing test.** Trace the later phase-comparison maps: do they transport actual integral representatives across a full (q)-period, or only canonicalize and discard it? If they transport, the formula exhibits the minimal ideal to pass into such a comparison and isolates the remaining joint-place discrepancy in (R/(I+MvR)). Neither behavior for the released downstream maps, nor a height estimate for the global object, follows from the alphabet analysis.
