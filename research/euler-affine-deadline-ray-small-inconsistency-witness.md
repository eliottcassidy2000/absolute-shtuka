# One rank-sized row basis plus one row witnesses all affine deadline failures

The [deadline-ray basis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/571671557eb775676d2bb36e7037cf137d84f4d1/research/hadamard-pullback-one-basis-for-deadline-ray.md) preserves the homogeneous kernel at every common precision increase. For an **affine** report vector, one extra named row is enough to witness every inconsistency along the same ray. The $r+1$ bound is sharp for coefficient rank $r$.

Normalize row $i$ by its given base deadline $h_i$, putting $a'_i=\pi^{-h_i}a_i$ and $b'_i=\pi^{-h_i}b_i$. For each common increase $t$ the system asks $a'_i x-b'_i\in\pi^tO$. Pick an actual set $J$ of $r$ normalized rows that is an $O$-basis of their row lattice. For every remaining row there are unique coefficients $c_{ij}\in O$ with $a'_i=\sum_{j\in J}c_{ij}a'_j$. Its affine defect is
$$
\delta_i=b'_i-\sum_{j\in J}c_{ij}b'_j .
$$
If $x$ satisfies the basis reports at precision $t$, then it satisfies row $i$ exactly when $v(\delta_i)\ge t$, independently of which basis solution $x$ was chosen. Indeed the difference of their errors is the fixed $\delta_i$, and the coefficients $c_{ij}$ are integral. Therefore keep just one extra row with the smallest $v(\delta_i)$ (or none if all defects vanish). The retained rows have exactly the same solution set, empty or not, at **every** common increase $t$. When there is no extra row, or when $r=0$, the same conventions apply.

Sharpness: take the $r$ coordinate rows prescribing $x_i=0$ and one further row prescribing $\sum_i x_i=1$, already at depth one. The full set is inconsistent, but any proper subfamily is solvable: if the sum is retained, put the whole 1 on a missing coordinate. Hence a worst-case inconsistency can first appear at arity $r+1$. In the homogeneous setting the extra row instead carries no obstruction. This is an ordinary local affine congruence statement; it does not concern global gluing.
