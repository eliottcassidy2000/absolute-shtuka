# Clustered rational tubes: exact simultaneous lower demands by root rounding

The [distinct-address multiplication theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/082a795911401637de60d0d20afa66625b539fcd/sources/project04-multiplication-multijet-exact-branch-loss.md) leaves multiple centers in the same residue class untreated. For **rational integral centers in one complete DVR** there is an exact lower-demand criterion, including clustered centers. It also gives simultaneous lower demands on arbitrary matrices. This does not address exact-value equality in clusters or closed points of higher degree.

Let v be normalized by v(π)=1; let a_1,…,a_s lie in O, with depths t_i positive integers. For a primitive polynomial Q (generic Gauss valuation zero) its tube rise at i is v_G(Q(a_i+π^t_i X)). Define the integer matrix

    K_ij = min(t_i, v(a_i−a_j)), with v(0)=infinity.

Then prescribed nonnegative lower demands h_i can be met by a primitive polynomial of degree at most D **if and only if** there are nonnegative integers n_j with sum n_j≤D and K n≥h. This uses the same marked centers throughout. If the branch uniformizer has index e over the base, use depths e t_i in this normalization.

## Why algebraic roots cannot save degree

Factor Q over the valued algebraic closure (the complete DVR gives a unique extension of its valuation). Gauss multiplicativity gives each root α's contribution to normalized tube rise as

    min(t_i,v(a_i−α)) − min(0,v(α)).

If v(α)<0 this is zero for all integral centers. Otherwise choose a_j maximizing v(a_j−α) over the named centers. The ultrametric inequality gives

    v(a_i−a_j) ≥ min(v(a_i−α),v(a_j−α)) = v(a_i−α)

for every i. Thus replacing α by a_j weakly increases all tube rises simultaneously. Apply this separately to all integral roots, counted with multiplicity. The replacements are actual original integral centers, so questions of descent or fractional root valuations disappear. Conversely the product of (T−a_j)^n_j is monic and attains the vector K n exactly. It need not attain the requested lower-bound vector h with equality.

For two distinct centers at distance depth s=v(a_1−a_2) and t_i>s, a fixed total root count N works exactly when

    max(0,ceil((h_1−sN)/(t_1−s))) + max(0,ceil((h_2−sN)/(t_2−s))) ≤ N.

Indeed put n_i roots at its own center: the i-th rise is sN+(t_i−s)n_i. If t_i≤s the i-th requirement is simply h_i≤t_i N. In particular at t_1=t_2=3 and s=2, demands (5,5) cost two roots, one at each center; treating the tubes as disjoint would charge four.

## Simultaneous Smith-minor lower demands

For a full-rank polynomial matrix with entry degree ≤D, run the same covering condition independently with budget jD for each j-minor rise vector. Necessity follows by choosing a generic Gauss-minimizing j-minor, dividing its content out, and applying root rounding to that polynomial. Conversely form one monic polynomial per size j with the required product of rational roots and pad to degree jD using arbitrary monic factors over O; this cannot decrease any rise. Place those polynomials as successive leading determinants via the [Hessenberg construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/85c3778cf7019a04e87d382079c6ce98f0680b3c/sources/project04-sharp-smith-specialization-budget-hessenberg-realization.md). The same row/column uniformizer weights, taken larger than every demanded rise, make each leading minor the unique generic minimum and guarantee that no other minor falls below the requested tube values.

The reusable piece is the ultrametric comparison, not a matching of independent residue reports: a root is assigned to one closest named center, but its degree is paid only once while its effect propagates to all shared ancestors. This is local Smith specialization, not global comparison or descent.
