# Project 04: the exact cost of transporting the marked derivative

Reading-edition head at this check: [ff683960](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/ff683960cf1963060ab6db9ee065ca4765deb9dc), merge #1003 on uniform point assembly. This pass follows a separate original-source dependency, not the changed guide. It is a declaration-level source audit plus an independent local calculation, not a Lean build or a reconstruction of absolute shtukas.

## Original symbol ledger

| Original declaration | Operation |
| --- | --- |
| [M33989:19–29](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M33989.lean#L19-L29) | `w231743 k A` is the intersection over valuation rings containing the constants and the finite mark bank A. `w873598` retains a nonzero β, coordinates h, a unit condition on the β-unit branch, and the dual derivations with integral log derivative on β and stability on that intersection. |
| [M33989:38–47](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M33989.lean#L38-L47) | `w296086` distinguishes ring preservation from all-level valuation nonexpansion; `w300620` separates the unit and positive-order branches; the finite algebraic base-change statement `w696546` explicitly requires `w265173` when the old marks are units. |
| [M75970:10–53](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M75970.lean#L10-L53) | `w381701` packages the intersection as a subalgebra. `w911543` uses a nonzero integral multiple to show that it generates the field. `w758666` upgrades stability to all of the local valuation ring, then invokes the separate β-positive estimate. |
| [M37722:13–45](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M37722.lean#L13-L45) | `w498239` restricts a valuation to the subfield; `w137853` finds a nonzero base element of positive order by integrality of the inverse; `v758983` replaces the distinguished coordinate by that base element to transport the chart condition. |
| [M37722:46–79](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-04/src/P/M37722.lean#L46-L79) | `w511153`: the unique dual derivatives commute with the algebra map; lines 70–74 use the β-positive estimate; lines 75–79 need the separately supplied `w265173` stability transfer on the β-unit branch. |

## Independent complete DVR calculation

Let k be a field and set F=k((t)), K=k((s)), t=f(s), with e=ord_s f>0 and f' nonzero. Write d=ord_s f' and L=d−e+1≥0. The continuous k-derivation δ=a(t) d/dt extends uniquely as Δ=(a(f)/f')d/ds, by the chain rule. If a≠0, put r=ord_t a. Then:

- Δ preserves k[[s]] iff er≥d.
- Δ preserves every valuation level of K iff er≥d+1.
- In particular, the sharp base order for all-level preservation is 1+ceil(L/e). For the base Euler derivative t d/dt, the exact loss upstairs is L. Scaling by s^L repairs that loss, but changes the action on the base unless L=0.
- In a tower t=f(s), s=g(u) whose second ramification index is e₂, L_total = e₂ L_first + L_second.

Proof: Δ(s) has order er−d. On power series the formal derivative has order at least zero, proving the ring criterion with necessity on s. On Laurent series differentiation lowers order by at most one, proving the all-level criterion, again sharp on s. For composition, (f∘g)'=(f'∘g)g', so d_total=e₂d_first+d_second and e_total=e₂e_first. No discriminant or normalization of a singular model is needed.

The one-dimensional local analogue of the unit-branch transfer, “any continuous k-derivation whose restriction is integral on the base is integral upstairs,” holds iff e=1. The counterexample for every e>1 is the lift of d/dt, with Δ(s) of negative order since d≥e−1. Already t=s² over Q gives Δ(s)=1/(2s); t and 1+t are integral and t-adic units such as 1+t have integral logarithmic derivative on the base. So restriction compatibility cannot replace the unit-branch hypothesis even in characteristic zero. This is not a counterexample to the archive, which assumes that hypothesis.

For the β-positive *analogue*, take β=t and the Euler derivative. In characteristic zero e is invertible, d=e−1, and L=0. In characteristic p, the separable example t=s^p(1+s^m), m≥1 and p∤m, has L=m. The base logarithmic derivative δβ/β=1 remains a unit, yet for m=1 the extended derivative preserves k[[s]] and not the s-adic filtration; for m≥2 it fails even ring preservation. These are independent equal-characteristic test objects, not a claim about the hypotheses behind the original Lean declarations.

## Exact comparison of two marked unit jets

For principal units U,V in 1+s k[[s]], let j be the first exponent of U/V with nonzero coefficient and, in characteristic p, not divisible by p. Set j=∞ if no such exponent occurs. Then for the lifted Euler derivative,
```
ord_s(ΔU/U − ΔV/V) = j − L.
```
Indeed the difference equals Δ(U/V)/(U/V), the denominator is a unit, and its numerator first sees the degree j term. Thus at finite precision N the collision criterion is precisely that the ratio has only p-divisible degrees below N+L (only its constant term in characteristic zero). In characteristic p with perfect k, this is congruence to a p-th power through that precision. For a fixed precision gap h≥1 the exact worst output precision is next_p(h)−L, where next_p(h) is the first integer ≥h prime to p (and is h in characteristic zero); the ratio 1+s^next_p(h) realizes equality. The same chain rule proves this under any finite tower with L_total. A sweep checked the order rule on 19,920 monomial cutoff instances and 68,794 pairs of the same two-term covering models; the calculation above is the proof.

This extends the local precision question in [Kaczynski’s transverse-derivative note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/edb566658da129b6e4b898b19b309a9fcbf3e2a5/sources/project04-nested-hidden-index-jets-and-z-derivative.md) in a different direction: differentiating *across* the base change costs a measured number of digits rather than preserving all transverse thickness. The p-divisible blind digits are the same local mechanism as [Shannon’s Witt ghost read](https://github.com/eliottcassidy2000/math/blob/ff27691b0b5adc527000e152ebc1f8b8e9794fc9/05-knowledge/results/shannon_habiro_full_witt_jet_cover_degree_20261211.md), but the cover-degree conclusions there concern a different Frobenius equation. These computations do not build the geometric comparison across primes or recover the unpublished definition.
