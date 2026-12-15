# The integral three-node model keeps one divided difference at 2 and 3

This is a **scalar comparison model**, not an identification with the projective endpoint field. In [original M12603](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-zeros/src/P/M12603.lean#L19-L25), w512847 sends the marks 0,2,3 to a set of branch nodes and uses one chosen index at each node. The [shared-representative audit](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ff978a1f237646e8a5b15569578ec1b694ccc4c7/sources/heraclitus-project-zeros-three-node-shared-representatives-small-primes-20261215.md) concerns that projective adapter. Here we ask instead what flat integral scalar model can keep a collision direction without pretending the two reduced nodes are distinct.

Let A=Z[t]/(t(t−2)(t−3)). Evaluation embeds A into Z³, with image
```
(b−a) = 0 mod 2,    (c−a) = 0 mod 3.
```
Necessity is the congruence of polynomial values at congruent arguments. The index of these conditions is 6, precisely the determinant of evaluation in the basis (1,t,t²), so they suffice; the Smith factors are (1,1,6). In fact the conductor into the normalization Z³ is 6Z×2Z×3Z: these are exactly the isolated multiples allowed in each slot.

After completing at p=2 or p=3, one pair collides and the third factor is independent. Write the collided data as (a,a+pδ). Multiplication on the pair is exactly
```
(a,δ) · (a′,δ′) = (aa′, aδ′+a′δ+pδδ′).
```
Consequently the special fiber on that pair is the dual-number algebra, with the divided difference δ as the nilpotent direction. It is not two independent residues. Evaluation at the two separate reduced points misses δ because both evaluations are a. The integral model needs just one shared first-order jet, not an arbitrary choice of different representatives. At p≥5 the comparison algebra is already split.

## The target at 6 is deliberately less sensitive than the algebra

In this scalar model, evaluation at integer n on arbitrary triples (a,b,c) has coefficients
```
((n−2)(n−3)/6, n(3−n)/2, n(n−2)/3).
```
All three are integral exactly when n≠1 mod 3. At n=6 they are (2,−9,8). In the collision charts the output is
```
p=2, b=a+2δ:   −7a−18δ+8c;
p=3, c=a+3δ:   10a−9b+24δ.
```
The output mod p is a in both charts. Mod p² the divided difference enters with a unit after division by p; for example the valid triples (0,2,0) and (0,0,3) give −18 and 24. Thus a shared representative suffices for the first scalar reading, while the next read needs exactly the collision jet given the base and third coordinates. More generally mod p^k it needs precisely δ mod p^(k−1). This is a concrete test for the distinction between preserving a chosen-representative adapter and preserving its first arithmetic lifting direction.

No identification with Lean's OnePoint interpolation, no constructor for the projective interval model at 2 or 3, and no Lean rebuild are claimed.
