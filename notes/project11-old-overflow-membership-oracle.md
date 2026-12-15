# Exact membership oracle for the old split-Witt overflow

The [old-stage overflow recurrence](https://github.com/eliottcassidy2000/math/blob/c8dd38737206cf5fab49d8c3957409e3dfa6ea4f/research/project11-old-stage-overflow-exact-split-recurrence.md) retains a monomial support layer S_j. This note gives a membership oracle without listing the whole support or any of the old high-relation coefficients.

In the notation of [M36453](https://github.com/Deicyde/alpoge-dec14/blob/main/Arithmetic/project-11/src/P/M36453.lean), let w be normalized total weight and u be the tau-weight. Separate relation slots and surviving slots. Ignore j=0, when the layer is empty, and write Gamma for the maximum earlier tau cutoff. For a candidate monomial z of relation weight at least one, surviving weight >k and w(z)≤2k, it belongs to S_j iff a divisor h|z satisfies

    w(h_relation) ≥ 1,
    max(1,w(z)−k) ≤ w(h) ≤ k,
    u(h) ≤ Gamma.

This follows directly from the old high-relation term h and multiplier z/h. Both are marked, but only the cheaper admissible divisor has to be retained as a certificate.

## Exact fast rule on the ordinary lifted head

When z uses only lifted head variables all the units have weight one. Here h can be chosen of ordinary degree exactly d=max(1,deg(z)−k) by deleting surplus units while keeping one relation unit, which does not increase u. Mark the cheapest relation unit available in z, then take the cheapest d−1 remaining units from either type (subject to their multiplicities). This is optimal: exchange any marked relation unit with the cheaper one if it is not already present; then minimize over the unconstrained remainder. Thus Gamma only has to be compared with one weighted sum computed by sorting the actually occupied variables. No coefficient elimination and no enumeration of divisors is required in this sector. For the two-axis example with k=4 and z=D²X⁶, d=4. At tau=(1/4,1/4) the exact threshold is 1, attained by D²X² and also by DX³. The spill is present at cutoff 1 and absent at every smaller cutoff, independently of the coefficients of the earlier witnesses.

## Higher digits, exact without enumerating divisors

For general z group its available units by normalized weight p^(-a) and by the relation/surviving type. For each group sort its occupied variable types by u per unit (equivalently by tau), and store the prefix-cost function, allowing multiplicities. For any fixed number of units drawn from that group this prefix cost is the exact minimum by a unit exchange. Choosing that count preserves both the total and relation weights. Run a min-plus convolution over groups, with state (total chosen weight, relation chosen weight) scaled by P=p^(n−1), truncated at kP in the first coordinate. For a relation group a count adds the same mass to both coordinates; for a surviving group it adds only to the first. One may cap the second coordinate at P, since only the condition ≥P is used. Read the minimum cost over final states with relation mass P and total mass in [max(P,Pw(z)−kP), kP]. Empty minima mean rejection. Keeping one predecessor at each state recovers the exact marked divisor when it exists. This is a pseudopolynomial algorithm in the precision scale, not a bound uniform in p or Witt depth.

This merges the [fixed-arc Ferrers menu](https://github.com/eliottcassidy2000/math/blob/b7d1c737d9565898d71d03aa3401d932b86aea3e/07-reflections/lrc-fixed-n-ferrers-interval-menu-s525.md) idea of retaining multiplicities with the split relation budget. It gives an exact test of the known support layer, not the entire coefficient-valued recurrence and not the prime selector.
