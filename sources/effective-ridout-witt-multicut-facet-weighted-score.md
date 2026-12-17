# Separate Witt cutoffs reduce to a facet-weighted prime score

In the [coalition formula](./effective-ridout-witt-marked-coalition-prime-phases.md) there is one joint cutoff. Instead, impose separate strict cutoffs on up to m−1 of m identical slots, each with weights 1,p,…,p^r (r≥1) and common total eP, P=p^r. Relabel so the last slot is unrestricted. Write x_j=ν_j/e for each marked cutoff. For the clipped probability simplex D in the first m−1 independent coordinates, let f=∏s_i^r with s_m=1−Σ_{i<m}s_i, let I be its full-simplex integral, and let F=∫_D f/I. Let B_j be the integral of f on the surviving face s_j=x_j, in the other independent coordinates (lattice facet measure). Put B=ΣB_j and Bx̄=ΣB_j x_j. If B>0, then
```
R_p/A_p = F + B/(2eI) · [(1−mx̄)Σ_(i=0)^r p^(−i) − p^(−r)] + O_(m,r)(e^(−2))
```
uniformly in p. In particular, the leading proportion needs the whole clipped simplex, but the prime ranking to first order uses only the zeroth and first marked face moments.

## Proof

Apply the one-slot expansion in the [two-slot note](./effective-ridout-witt-all-prime-phase-diagram.md) to each slot. In any full P-by-…-by-P block of the integer free coordinates, every slot residue is uniform, including the last one forced by the total. For the oscillating subleading terms, freeze the polynomial weight per block, where the mean-zero part cancels. Its variation costs one power of e, as do the incomplete boundary blocks. The resulting averaged correction is proportional to r fΣ1/s_i.

For the top product term, extend f by zero across s_m=0 and apply the ordinary one-dimensional endpoint sum successively in the free coordinates. Lower faces vanish, and the derivative variation of this piecewise polynomial is bounded uniformly. The strict faces contribute −ΣB_j/(2eP); intersections contribute only to the quadratic error. Finally use V_j=1−ms_j in the independent coordinates. Direct differentiation gives
```
div(fV) = r fΣ_(i=1)^m 1/s_i − m[m(r+1)−1]f .
```
The original simplex boundary has zero flux. The clipped boundary flux is Σ(1−mx_j)B_j. Dividing by the unrestricted count cancels the interior term, leaving exactly the stated first-order score. This is a local count, not an absolute-shtuka comparison theorem.
