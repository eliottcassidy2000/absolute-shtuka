# Exact character-face losses with degree-r marks

Refines the [Boolean singleton formula](https://github.com/eliottcassidy2000/absolute-shtuka/commit/c4798fb1a273cef94ac0325319c387c5dfdcb7ce) and complements the [independent-axis realization](https://github.com/eliottcassidy2000/math/commit/9347fb1a4330f1effaaecf7e550f20889ad05a22). Mark a face T by the 0–1 coordinates u_A(T) for all nonempty faces A of size at most r, rather than only vertices. In the same-prime p character model the exact coefficient ideal at a nonempty face S is

    p^ceil(|S|/[r(p−1)]) Z.

The maximal Frobenius face order pays one digit. Thus the least mark degree that realizes it is ceil(M/(p−1)), where M is the largest face size (trivial empty complex handled separately).

**Divisibility.** For a linear form with coefficients a_A on the enlarged coordinate space, work in Z[C_p]. The group-ring function z^ell(v_T) is the product of 1+(z^a_A−1)u_A(T). The u_S coefficient is a sum of products whose supports A have union S. Each such product uses at least ceil(|S|/r) augmentation factors. Since I^p⊆pI, the constant group-ring coefficient, multiplied by p in the nontrivial rational character generator, is divisible by p^ceil(ceil(|S|/r)/(p−1)), which equals the displayed ideal.

**Attainment.** If |S|≤r(p−1), partition S into at most p−1 disjoint blocks of size ≤r. Their feature bits on a marked face are literal binary coordinates. On the full cube of that many coordinates p times the product of those bits is already a rational virtual character by the singleton first-digit theorem. Pull it back by projection to the feature coordinates; the product becomes u_S. For a larger S, partition it into ceil(|S|/[r(p−1)]) sets of size at most r(p−1), and multiply these virtual characters. This constructs every claimed coefficient at exact precision independently.

At p=3, singleton marks first miss a digit on a triangle, while degree-two marks carry all faces up through a tetrahedron. On that tetrahedron the complete degree-two bank uses ten coordinates, not one independent axis per fifteen nonempty faces. Ten is the cost of this construction, not a lower bound among all mark systems. This is an explicit change of scalar marks, not a projective Lean lift or a global shtuka.
