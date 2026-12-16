# Wild strides: the same sparse prefix read in the original t-coordinate

The [sparse q-coordinate law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9280e400f6009270b0e7718f800ba1495df8493a/sources/mordell-prefix-sparse-hasse-jets-and-denominator-contact-ledger.md) used a tame inverse substitution to pass to the actual shift variable. For a stride h divisible by p such an inverse does not exist. The original t-coordinate still has a sparse marked clock, with an exact offset in depth. This complements the [nonunit carry/borrow tail](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d907848bc8befd86b6057cf1fe03f8a29da4d474/sources/mordell-nonunit-hasse-tail-digit-carry-automaton.md).

Use P_j(t)=c+sum_(l=1)^j t^(hl), t=b+u, modulo (p^k,u^(D+1)), with b p-integral. Write w=v_p(h) and E=p^w. The notation refers to the original Hasse coefficients in u, not to a change of variable when p divides h.

## Collapsed unit: exact sparse reads at the dilated depths

Suppose b is a unit and b^h≡1 mod p. Put f=floor(log_p(1+floor(D/E))). Except for the ordinary dyadic scalar case (p=2, h odd, D=0), **the period is p^(k+f)**, and the sparse orders
```
E*(p^s−1),  s=0,...,f
```
give exactly the full equality relation. In particular a logarithmic number of raw t-coordinates suffices even when the value-coordinate substitution is ramified. At p=3, h=9, D=80, k=4, b=4, orders 0,18,72 suffice, with period 729. Feeding the raw depth 80 into the unscaled formula would give 6,561.

Proof. Put z=(b+u)^h and d=j−i. The prefix difference is z^(i+1) S_d(z), with S_d(z)=1+...+z^(d−1). Up to multiplication by a power-series unit it suffices to study S_(p^r)(z), r=v_p(d); the prime-to-p cofactor has constant term a unit. Factor
```
S_(p^r)(z)= product_(i=0)^(r−1) F_i(u),
F_i=S_p((b+u)^(hp^i)).
```
Modulo p, the initial degree of F_i is L_i=E p^i(p−1), since S_p(Y)≡(Y−1)^(p−1). Its constant term has valuation one: for odd p this is the geometric-sum valuation near 1; for p=2 and h even it follows because an odd square is 1 mod 8, and for p=2 and h odd it holds at least for every i≥1.

For s≥1 and s≤r, the lowest degree at which the product has valuation ≤r−s is exactly sum_(i<s) L_i=E(p^s−1). A contribution with at most s−1 of the mod-p leading blocks takes at least r−s+1 factors divisible by p. Any term with s mod-p blocks must reach the sum of the s smallest leading degrees, and the subset of those s earliest blocks is unique. At that degree their leading coefficients and all remaining constants have total valuation exactly r−s (even in the dyadic exception at F_0, because F_0 is among the chosen blocks). Thus there is no cancellation at the test degree; multiplication by the earlier unit does not change it because all lower-degree coefficients have valuation >r−s. At s=0 the direct constant term has valuation r in the nonsingular case, and the only case with odd h at p=2 where this is needed in the sparse test with positive depth and s=min(r,f)=0 is r=0. Pick s=min(r,f). If r<f, its probe is a unit; if r≥f, the chosen probe has valuation r−f and every coefficient through D has valuation ≥r−f, using the same leading-degree bound at f+1 if r>f. Hence equality holds exactly when r≥k+f. The omitted scalar case is the existing LTE formula. For any fixed w the sparse locations are individually necessary for a universal claim mod p: specialize h=p^w and b=1, use d=p^s, and take h(i+1) a sufficiently large power of p. The difference mod (p,u^(D+1)) is exactly u^(E(p^s−1)).

## Other charts

If b and b^h−1 are units, z−1 is invertible, so the period is the order of z. Split (b+u)^h=b^h(1+u/b)^h. At D≥1 the order is
```
lcm(ord_(p^k)(b^h), p^max(0,k+floor(log_p D)−w)).
```
At D=0 use only the constant order. The binomial valuation law gives the original nilpotent unit order, and taking its hth power divides that order by its gcd with h. The constant and nilpotent constraints are independent. If b is a nonunit, the geometric sum in the prefix difference is a unit and the cutoff for stride h is exactly floor(T_1/h), where T_1 is the last nonzero power index of b+u. In the carry-algorithm example at depth one billion, p=3, valuation one, precision 24, the stride-nine tail begins at 111,111,113.

## Two actual ramified-DVR tests at a marked branch

Let pi be a uniformizer in a finite extension of Q_p, e=v_pi(p), and now reduce modulo (pi^k,u^(D+1)).

* **Exact collapse b^h=1:** switch to the relative coordinate u/b, scaling each read by a unit, not changing its order. The comparison is a polynomial with integer coefficients in that relative coordinate. The above collapsed formula and sparse orders therefore hold with k replaced by ceil(k/e); integer coefficients have pi-valuation divisible by e. The same replacement in the nilpotent term works at noncollapsed units whose geometric denominator is a unit; the constant order remains the actual order of b^h modulo pi^k. At a nonunit the previous stride rule holds with carry budget v_pi(b)·l+e·carries<k.
* **Genuine p-power torsion b^h=q≠1:** suppose q has order p^s and set a=v_pi(q−1). At raw depth one and precision k>(p^(s−1)−1)a, the period is
```
p^max(s, ceil((k+a)/e)−w).
```
Indeed for r=v_p(d)<s the scalar valuation v_pi(S_d(q))=(p^r−1)a, since a primitive p^(s−r)-root has distance p^r a from 1. This uses the cyclotomic norm of 1 minus a primitive root, or the product over its conjugates, each at the same valuation. Thus equality at the stipulated precision forces p^s|d. Then S_d(q)=0 and the coefficient of u in S_d((b+u)^h) has valuation e(r+w)−a from S_d'(q)=d q^(d−1)/(q−1). The unit prefactor never changes it. For example at p=3, b=ζ_3, h=1, and k=2, depth-one period is 9 in Q_3(ζ_3). For b=1 in the same ring it is just 3. Reducing both multipliers to 1 in the residue field does not make their integral clocks the same.

This proof is local. The raw t-coordinate is the marked coordinate appearing in the polynomial-shift comparison; the theorem does not supply an adelic lattice or turn the valuation precision into a global Mordell height.

## Replay and archive transfers

Direct modular expansion checked all 3,672 unit chart choices with primes 2,3,5,7, k=1,2,3, units drawn from 1,2,3,4,−1, strides 1,2,3,4,p,p²,2p,3p,2p² (retaining duplicate trials), and depths 1,2,3,4,5,8,11,20. On the collapsed chart the replay checks the sparse read itself; each reported period marches through distinct words and then returns to zero. The symbolic argument gives equality at all shifted indices, not only at the initial word.

[Ramification cluster precision](https://github.com/eliottcassidy2000/math/commit/7b8787b0eae60110eb4879d02ce655249e1165bd) motivates retaining the first surviving order, rather than declaring the reduced multiplier the whole object. [Guarded Fibonacci and ternary addresses](https://github.com/eliottcassidy2000/math/commit/e902889af448c3e84dd6b3887a47cc4b0d78702b) suggest keeping the sparse slot markers through a noninvertible stride. [The 343-site square-sum endpoint clock](https://github.com/eliottcassidy2000/math/commit/5c7c02f80604e60d0145f623c6cc757cc2cddd8a) motivates keeping distinct cycle and tail laws on one carrier.
