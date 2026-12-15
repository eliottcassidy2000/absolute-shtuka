# Project 11: the third projection forces the third pivot factor

This strengthens [the two-axis projection and explicit direct witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/311ea7c9fdd4a975fdebd4ab3b3a33aaaf57c3fb/sources/project11-prime-independent-head-pivot-and-two-forced-axis-factors.md). Its direct-witness criterion is unchanged. What was missing was moving the projection along with the Witt frame. In the **full** membership space, all three factors are forced:
```
(X Y (X+Y))^t divides h,    deg h >= 3t,
t = max(0, ceil(((r-1)D-(r+m+1)(4m+3))/r)),     r>=1.
```
The admissibility here is exactly [M41697:35–50](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M41697.lean#L35-L50), allowing a sum of products of full Witt-coordinate polynomials subject to the weight caps, not restricted to the ordinary heads. No computation of the elimination space is assumed.

## Proof

Let q=p^m. For each frame v separately, define a ring map T_v from binary Witt-coordinate polynomials to K[A,B] by evaluating at the following Witt-vector pairs: ([A],[B]), ([B],[A]), or ([A]−[B],[B]), with brackets denoting Teichmüller representatives. The third map is **not** projection to zero of the original positive-index coordinates. It is the projection after applying the Witt shear, so any carry induced by the shear is retained.

For a certificate P in w096497, use differential index I=0 in [M01690](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M01690.lean#L13-L35). Set all positive-index coordinates of the three *input* Witt vectors in that definition to zero. The result is T_v(P)(U^e V,A_0) in every frame: this follows from Teichmüller multiplicativity and the three pair definitions; subtraction in the third frame takes place after choosing the representatives. The exact test says it is divisible by U^ceil(q g_e), where g_e=(e−1)D−(e+m+1)(4m+3); a nonpositive required exponent imposes no constraint. Distinct A^i B^j have distinct images U^(ei)V^i A_0^j, so T_v(P) is divisible by A^B_0, where B_0=max(0,max_e ceil(q g_e/e)). If P belongs to the certificate space then this divisibility survives taking a product with any multiplier and any sum of such products because T_v is a ring homomorphism.

Apply this to the lifted form h in the full product space. In its three projected charts it reads h(A^q,B^q), h(B^q,A^q), or h((A−B)^q,B^q) = h(A^q−B^q,B^q), respectively, since the lift in [M58801](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M58801.lean#L14-L54) uses only head powers. Each polynomial has A-exponents divisible by q. Divisibility by A^B_0 is therefore exactly ordinary divisibility by X^t, Y^t, or (X+Y)^t in h, since ceil(B_0/q)=t. The three forms are pairwise nonassociate primes in K[X,Y], including characteristic two.

This gives a prime-independent factor to strip wherever the pivot is admissible. Only δ−3t+1 coefficient slots remain in the unknown homogeneous factor. At δ=3t the only possible pivot line is the same at all primes; if that degree is admitted at every prime, the primitive integer form [XY(X+Y)]^t can be chosen uniformly. Without minimal-degree existence the residual factor is not controlled by this argument.

## At the released row, every pivot has degree strictly greater than N

Use [M09223:22–46](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M09223.lean#L22-L46). For j≥2 write H=4j−floor(j/11)−2, m=2^H, r=600j, S=40(m+1)^2, D=(20H+50)S and N=2D+77S. Then H≥6, D≥170S, and
```
D/r < S/5,
((r+m+1)/r)(4m+3) <= (m+2)(4m+3) <= S/5.
```
For the first bound use H≤4j−2; for the second use m+2≤2(m+1) and 4m+3≤4(m+1). So t≥D−S (the weaker integral bound suffices) and 3t≥3D−3S>2D+77S=N. Thus the easy direct witness region from the earlier note never covers these released rows. In particular none of the pivots admitted at the actual row can have its lift in the certificate space itself: it needs the allowed product space. This does not conflict with the much larger upstream cap κ, prove a uniform residual factor, or show that the original auxiliary construction fails. The [separate donor-weight obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c826de33225798d206ffc0f427aaefda46344864/sources/project11-m66244-auxiliary-donor-weight-three-frame-obstruction.md) is for the earlier auxiliary P, not the pivot's degree.

Further archive parallels (not implications): [unit-distance knight density and the degree-radius ceiling](https://github.com/eliottcassidy2000/math/blob/6f015610efee968422d37f748c98fdc1fc254f8a/05-knowledge/results/unit_distance_3n_crossover_families_s4.out), [Collatz’s no-descent set and finite observers](https://github.com/eliottcassidy2000/math/blob/e2d40cebb97c2ba8c758ddd1c07b5a9ee6eab055/05-knowledge/results/collatz_directions_20260926.md), and [primitive-divisor exceptions under three different recurrences](https://github.com/eliottcassidy2000/math/blob/7e80c1b44dffe7e0264071739f5af6985a52e1ae/04-computation/experiments/collatz_mod6_20260917_zsigmondy_triad.py).
