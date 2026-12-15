# The digit occupancy of one selected Project 11 lift fibre

This answers the fixed-layout question in the [mixed-radix inverse audit](https://github.com/eliottcassidy2000/math/blob/dfd62bd36697995eebb0f8c22fad41f9ccc74eda/research/witt_digit_field_tower_inverse_mixed_radix_degree_20261215.md). It concerns integer lifts and the torus normalization they feed, not the geometric label grid inside the auxiliary estimate.

## Original Lean checkpoints

- [M67108:69–81](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M67108.lean#L69-L81) quantifies over all lifts y' compatible modulo p^n after p,W,ζ,σ,X have been chosen. The density term uses the original y, not the lift. There is no further height condition in the y' binder.
- [M56765:125–145](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M56765.lean#L125-L145) passes the same data to the comparison; the length can be constructed from the supplied lift. This step does not assert closure of an arbitrary linear combination of rule reads.
- [M20350:17–23,32–52](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M20350.lean#L17-L52) uses p not dividing q to produce a compatible lift coefficient by coefficient and then applies the universal hypothesis.
- [M69435:94–140](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M69435.lean#L94-L140), or the [readable version](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/Edition/P/ExplicitBounds/T/TorusRescalingEvaluation.lean), normalizes the homogenizer by the Teichmüller of its head, then divides using a truncated principal-unit inverse.

## Exact occupancy, not a height bound

For each integer coordinate, q^e z'≡y mod p^n means one full p^n congruence class because q is a unit. For any depth N≥n, each such class contributes precisely p^(N−n) residues; under integer Witt evaluation each prefix below n is fixed, and every further *base-field* digit occurs with all choices in the distinct slots independent. For r separate integer coordinates this is p^(r(N−n)) lifts modulo p^N. This is not a bound on how many internal extension-field grid addresses X can use.

The statement survives the actual unit normalization. Write h for the homogenizer, and a_i for the other selected numerators after division by their q-powers. Their congruences are independent, h is a unit, and the head c of h is fixed. Accordingly the Teichmüller scalar [c] is a fixed unit in W_N(F_p). Put h_0=h/[c] and r_i=a_i/h^(w_i) since the common Teichmüller factors cancel in the ratio. The map (h,a_i)↦(h_0,r_i) bijects the compatible residues at depth N onto the product of the corresponding fixed congruence classes: recover h=[c]h_0 and a_i=r_i h^(w_i). Thus the conditional domain of the normalized tail T=h_0−1 is one affine ball T_0+p^n Z_p. No extension-field direction can occur merely by changing these integer representatives. A layout could still produce other extension-field data, but that needs a different source argument.

## Sharp pointwise degree on that one ball

For the ordinary inverse at target depth N, let A=1+T_0 be a unit. On the ball choose nodes T_j=T_0+p^n j, j≥0. The exact Newton coefficient of (1+T)^−1 is (-1)^j / ∏_(i≤j)(A+p^n i), a unit. The Newton term has minimum valuation n·j+v_p(j!) on the ball, attained at T_j. Successive interpolation or the finite difference at the first j+1 nodes gives the sharp cutoff
```
max { j≥0 : n·j+v_p(j!)<N }.
```
At N=n the normalized inverse is already a constant function on the selected fibre. The first two nonconstant lanes appear exactly at N=n+1 and N=2n+v_p(2!)+1. For a higher inverse exponent the same calculation inserts v_p of the complete homogeneous symmetric polynomial in the inverse node units, as in the [extension-degree audit](abc-torus-inverse-integer-versus-geometric-degree.md).

**Ordering caveat:** this is a function of one fixed congruence class, after the numerator data and the selected prime are known. The formal inverse inside the polynomial identity was not chosen separately for each such fibre. Substituting one constant into that earlier formal argument would incorrectly swap the order of choices. Nor does the calculation decide whether the comparison length itself is insensitive to lift changes, since M56765 supplies the length from the lift.

## Crosswalk

The [conditional receiver families in Banthia’s Collatz proof](https://github.com/anotb/collatz-density-local/blob/11411b546e6fe269463730e0ff381ae435297b89/Level/Count/Selection/SelectApply.lean#L26-L41) retain a common family but admit only a dense subset of the fine digits. The integer-lift binder here instead has every continuation digit once the prefix is fixed. The [Witt/Sierpiński translation](https://github.com/eliottcassidy2000/translations/blob/4b11fa1baf5634f6a1ddf3ee62ac821738af3cb5/absolute-shtuka/witt-digit-cutoff-and-sierpinski-phase-certificates.md) keeps the prime mark through a coarsening rather than merely preserving unmarked existence. The relevant next question is not occupancy of the integer fibre (which is exact), but which marked **internal** reads of X the rule language permits on that fixed layout.
