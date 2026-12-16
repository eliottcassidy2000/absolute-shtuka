# Hidden-index pencil jets: differentiate in the other coordinate, and solve nested pairs exactly

Continue the [proper-power jet bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/97f4119cd3b8825d97767c8388b6b483c6f78023/sources/project04-proper-power-jet-collision-excess-bound.md) and [fault-budget comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/02ebc33a53be3a26f03dd22acff1991a11bf8911/sources/project04-mixed-pencil-jets-exact-fault-budget.md). Let the two scalar characteristic polynomials be P^e and Q^f at moving degree d. Write m=d/e, n=d/f. The reduced polynomials are monic irreducible, and their total degrees in (t,z) are at most m,n respectively. Take algebraically closed characteristic-zero constants, as in the geometric examples. Let Δ(t) be the product of the marked base factors with their jet thicknesses. This is scalar characteristic data, not an absolute comparison.

## Differentiate in z: no subtraction per collision

If the jets agree, Δ divides P^e−Q^f and hence also its z-derivative. The logarithmic-derivative numerator
```
W = e P_z Q − f Q_z P
```
is divisible by Δ: at each finite marked point both monic reduced polynomials are units for the base-adic valuation on k(z)(t), and P^(e−1) Q^(f−1) W = (P^e)_z Q^f − (Q^f)_z P^e. Since a rational function with z-derivative zero is constant in z and both powers are monic, W≠0 for distinct indices. Thus **total thickness ≤m+n−1**, not merely total excess thickness ≤m+n−1. Moreover, if m,n≥2 and m≠n, then **total thickness ≤m+n−2**.

Here is the additional step. If W is constant in z, put R=P^e/Q^f. At z-infinity, R−1 has exact order m+n−1 because R_z/R=W/(PQ) with nonzero W in k(t). The rational quotient R_t/R_z is therefore O(z), and is a polynomial in z because its denominator in the logarithmic-derivative form is precisely W. So R_t/R_z=a(t)z+b(t). In a finite common splitting field, every root u of P or Q satisfies u′=−a u−b, by taking the root pole of R_t/R=(az+b)R_z/R. The mean c of the roots of P is in k(t) and satisfies the same affine differential equation. All nonzero differences u−c are constant multiples of one nonzero difference w: their ratios have derivative zero, and the constants in the finite splitting field are k. Galois fixes c and acts on w by a finite group of nonzero constant scalars. Every nonzero difference thus has the same orbit size. Neither irreducible root set of degree at least two can contain c, so the reduced degrees must coincide, a contradiction. Some positive-z coefficient of W is nonzero and has t-degree at most m+n−2, proving the sharper bound.

For example at d=60 with index promised to be at least 5, the pair 5,6 has m+n=22 and both reduced degrees exceed one; all other pairs give smaller bounds. Thus a four-probe design (10,11,11,11) corrects one wrong whole report: the two smallest surviving thicknesses sum to 21. The volume is **43**, down from the earlier sufficient 48. This is still a sufficient bound for the full promise set.

## Nested indices: exact agreement criterion and exact fault design

Suppose e<f and e|f, and write r=f/e≥2, so m=rn. The jets agree iff P≡Q^r modulo Δ, since taking a fixed positive power is injective on monic polynomials even over the characteristic-zero jet ring (expand at z-infinity and look at the first unmatched coefficient). Let H=deg Δ.
- If H>m, agreement is impossible.
- If H=m, agreement with different indices is possible **exactly when gcd(r,h_1,…,h_k)=1**.
- If H<m, agreement is always possible for some geometries with those two indices.

For necessity at H=m, the difference P−Q^r equals cΔ with c a nonzero constant. If p|r also divides every h_i, then cΔ is a p-th power over k(t); the difference or sum factors, contradicting irreducibility of P. For sufficiency at H=m set D=Δ; at H<m set D=(t−a)Δ for a fresh a. The binomial extension s^r=D has degree r: the required absence of any p-th-power obstruction follows from the gcd condition, or from the simple fresh zero. This is the elementary Kummer criterion: over the field containing all r-th roots of unity, a smaller orbit would give a proper power in the base. Choose a generic constant b so t+s+b has a simple zero in k(t,s), via an unramified finite value of the nonconstant separable function t+s. Then z^n=(t+b)+s has degree n there, by that valuation (automatic for n=1). Take
```
Q=z^n−t−b,       P=Q^r−D.
```
Both are monic irreducible, the degree bounds hold, and they agree as P^e versus Q^f at every prescribed jet. They are valid plane-image series after normalization and, respectively, separable covers of degrees e and f; the construction is in the unrestricted geometric model and does not promise the same source curve or the same canonical mark.

Consequently, for a promise of exactly this nested pair and f_0=e_0+2t_0 erased/replaced-coordinate cost, sort N jet thicknesses and put k=N−f_0>0. The exact criterion uses the k smallest: their sum must exceed m, or equal m with **at least one prime divisor of r common to all k thicknesses**. Every minimum-volume surviving subset has the same multiset, so one sorted scan suffices. The optimal total thickness is the minimum over the following candidates:
```
B+f_0 ceil(B/k),               B=max(k,m+1);
m+f_0 p ceil(m/(k p)),         for every p|r prime with k≤m/p.
```
Balance the k smallest entries, in units 1 or p respectively, then repeat the largest for the f_0 worst surviving-coordinate deletions. The prime choice matters because p ceil(m/(kp)) need not be monotone in p. For example when d=60 and the promised pair is 10 and 20, m=6 and r=2; with one wrong whole report and four probes the exact optimum is **14**, using (2,4,4,4).
