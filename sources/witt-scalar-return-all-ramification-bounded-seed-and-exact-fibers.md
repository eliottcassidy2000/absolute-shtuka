# A fixed shallow seed prices every scalar-return digit at arbitrary ramification

The [higher-order cyclotomic resolution](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b508e359a418d07015ee444a3ff6a273b86c2631/sources/witt-higher-order-scalar-return-cyclotomic-resolution.md) uses nearest roots to obtain sharp closed forms in the first ramification band. Here is an exact finite reduction and count for **every** ramified base and every return order, whether or not the rank's correcting roots lie in the field. The finite residue search depth is independent of the matrix rank and independent of the requested high precision.

Let L/F be a finite unramified extension of degree h with common uniformizer π, absolute ramification e=v_π(p), and base residue size q. Write U_j=1+π^j O (in the indicated field), put
```
J = floor(e/(p−1))+1,  t = v_π(n),
```
and take λ∈O_F^× with λ^n=1. The scalar problem is to count u modulo π^k such that u^n=1 and Norm(u)=λ modulo π^k. (For an SL projective clock this is exactly the scalar-return obstruction, not a count of frames.)

Make a seed list of the residue units η modulo U_J whose norm agrees with λ modulo U_J. For each representative set v(η)=v_π(η^n−1), allowing infinity. At k≥J keep exactly the seeds with
```
v(η) ≥ min(k,J+t).
```
Each surviving seed contributes exactly
```
q^((h−1) min(k−J,t))
```
corrections. The condition and the count do not depend on the choice of representative. For k<J, ordinary reductions of the original unit and norm tests in the ring modulo π^k suffice; one must not discard low seeds simply because they have no lift satisfying the stronger norm condition at J.

## Proof

On U_J the logarithm and exponential give mutually inverse filtration-preserving maps with π^J O because J>e/(p−1). Thus raising to n is a bijection from U_J onto U_(J+t), and U_r is torsion-free for r≥J. Norm is onto at every principal-unit depth in an unramified extension, by lifting the surjective residue trace in the successive layers.

Inside a seed write u=ηw, w∈U_J. If k≤J+t, varying w cannot affect u^n modulo π^k, so the root test is just v(η)≥k. The norm congruence prescribes one fiber of the onto map U_J(L)/U_k(L)→U_J(F)/U_k(F). Its cardinality is q^((h−1)(k−J)).

If k>J+t, a correction is possible only if η^n∈U_(J+t), and then a unique w_0∈U_J satisfies w_0^n=η^(−n) exactly. The unit N(ηw_0)/λ lies in U_J(F), because the seed norm is correct modulo U_J, and its nth power is 1. Torsion-freeness gives N(ηw_0)=λ exactly. All remaining choices modulo π^k are obtained by multiplying w_0 by U_(k−t)(L)/U_k(L), with the norm prescribed to be 1. This is an onto norm fiber of cardinality q^((h−1)t). In both cases replacing η in its U_J coset changes η^n only by U_(J+t).

Thus **either there is an exact correcting root, or the last good digit is at most floor(e/(p−1))+v_π(n)**. More precisely, if the list has no seed with v≥J+t, the maximum seed valuation is the last good precision insofar as it is at least J; otherwise the failure is in the shallow search. If exact roots exist, their count is the number of seeds with v≥J+t, with exactly one root per such seed. High-digit approximate counts stabilize even when the field is missing some correcting torsion. The calculation is a finite seed method, not an assertion that its worst-case residue search is polynomial in ramification. No nearest-root assumption and no reconstruction of a global shtuka is required.
