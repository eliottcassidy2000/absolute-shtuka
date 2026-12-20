# Project 11 reading note: the integral target plateau is a monic-division theorem

This generalizes the [five-read dyadic example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2b7b92cbf144eb4c3c35bd37e0f3078d39c4a908/research/heraclitus-project11-witt-integral-target-precision-plateau.md). The special 24–40 flat interval does not depend on those particular powers of 2. It is the exact consequence of splitting the polynomial into a base-jet-visible remainder and one invisible monic multiple.

**Source ledger.** The [reading edition at f437404](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) remains a navigation aid; its public main has not changed in this check, and no open upstream PR was returned. In the [original pinned Project 11 lines 224–282](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M44118.lean#L224-L282), `w308340` commutes `D p K I` with base mapping using `w772152` and `w383494`; `w047974` gets a named translated coefficient by evaluating `D`; `w461848` then shows that `D` commutes with the translation `v159054`, using `w258541`, `w073250` and evaluation transport `w649195`. Those are checked source dependencies, not a new standalone build. The comparison below models retaining a translated coefficient on an integral test chart. The source does not state the DVR precision theorem, designate these anchor sets, or furnish the missing global object.

## Exact mixed depths on a safe evaluation region

Let O be a DVR, π a uniformizer and v its normalized valuation. Take distinct integral base anchors aᵢ of multiplicities mᵢ. Put rᵢ=maxⱼ≠ᵢ v(aᵢ−aⱼ), taking rᵢ=0 for a lone anchor. A point z is **safe** here if v(z−aᵢ)≥rᵢ for every i. Let y (target) and c (last observation) be distinct safe points outside the base anchors. Put Q(X)=∏ᵢ(X−aᵢ)^mᵢ, s=deg Q, and V_y=v(Q(y)), V_c=v(Q(c)), with V_y≤V_c.

For integral polynomials of degree at most s, the observations are all mᵢ base Hasse coefficients at each anchor modulo π^k, and just P(c) modulo π^ℓ. The exact number of guaranteed target digits, whenever ℓ≤k, is

```
e = min(k, V_y + max(0, ℓ−V_c)).
```

For ℓ=k it is k up to V_y, then V_y until V_c, then k−(V_c−V_y). At ℓ>k the same rule with ℓ replaced by k is always a lower bound. It is **still exact when V_y<V_c and k≥V_y**; in that regime an arbitrarily precise final reading cannot improve beyond the equal-depth plateau rule.

**Integral evaluation of the remainder.** For base index i let `B_i(X)=∏_{j≠i}((X−a_j)/(a_i−a_j))^m_j`. At a safe z, B_i(z) is integral. The polynomial `B_i(a_i+π^rᵢ T)` has integral coefficients with constant term 1, so its formal inverse has integral coefficients. The cardinal weight for Hasse read j at i is B_i(z)·(z−a_i)^j times the reciprocal series truncated at degree mᵢ−1−j and evaluated at z−a_i. In the scaled coordinate (z−a_i)/π^rᵢ the truncated inverse is integral. Thus every base interpolation weight at y or c is integral, regardless of multiplicities or coalescent binomial units.

**Proof and sharpness.** Apply the hypotheses to a difference of two candidate polynomials. Monic division gives P=R+uQ with R integral of degree <s and u integral. All base readings are those of R. Thus v(R(y)),v(R(c))≥k. Observing P(c) at depth ℓ gives v(u)≥max(0,min(k,ℓ)−V_c). This proves the lower bound. For ℓ≤k, the constant π^k and the monic witness π^max(0,ℓ−V_c)Q both satisfy the read conditions, attaining the two entries of the minimum. For ℓ>k, k≥V_y and V_y<V_c, take π^max(0,k−V_c)(Q−Q(c)). Its last reading is exactly zero and its target valuation is the claimed number by the strict valuation inequality. The regime conditions genuinely matter: on ℤ₂, with one base anchor 0 of multiplicity one, c=64 and y=8, k=1 and ℓ=9, the exact target guarantee is 3, not 1. Indeed P(y)=P(c)−56u for the linear coefficient u, and the integer polynomial X−64 attains valuation 3.

For a chain of powers with base anchors all shallower than the target except one deeper anchor, and c deeper still, both target points automatically lie in the safe region. In the earlier dyadic degree-four fixture the invisible monic quartic has V_y=24 and V_c=40, recovering its complete staircase with no explicit inverse-weight algebra. Safe configurations need not be geometric progressions, and the proof applies at any prime.

**Checks.** An independent coefficient-lattice pivot replay matched 2,732 cases (2,730 distinct) across p=2,3,5,7 and one through three base anchors of multiplicities up to three, including 1,901 runs with ℓ<k and 732 with ℓ>k in the exact regime. It also recovered the out-of-regime counterexample above. This proves a local precision statement, not a construction of absolute shtukas.
