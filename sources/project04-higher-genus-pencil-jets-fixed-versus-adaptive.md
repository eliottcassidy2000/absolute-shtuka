# Higher-genus pencil jets: fixed versus adaptive reads

Extend the [finite-field quadratic pencil bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f7d1a794394cc814d2334241b6681801450656f4/sources/project04-canonical-pencil-quadratic-fixed-bank.md) and the [genus-three prefix decoder](https://github.com/eliottcassidy2000/absolute-shtuka/blob/644bfb02faaea203a6bd599958f2f89eb97c9e11/sources/project04-genus-three-dvr-valuation-pencil-sharp-adaptive-budget.md). At genus g≥4 each pencil sees only a pair of projections, not an entire direction digit. Nevertheless depth can be purchased linearly with feedback. A fixed bank has exponential cost in depth, with exponent 2 independent of genus.

Let the canonical module V be free of rank g over a complete DVR R with residue field F_q. Use the [marked torsion functional](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0a1ac1dde4eb8ea1d7b95fcb86476fcc9cf99017/sources/project04-dvr-defect-action-reads-picard-direction.md) at thickness N=L+1. The primitive direction v is a projective functional over R/(π^N). A canonical pencil (s,t), geometrically basepoint-free on the special fiber, reports min(N, ord_π v(s), ord_π v(t)). Fix a known off-canonical reduction α of v and let H=ker α. This is a result on the full local direction/read model; no claim is needed about which directions a prescribed one-parameter family of poles realizes over a small residue field.

Assume q>2g−1. The hyperplane H is geometrically basepoint-free because α lies outside the canonical image. Choose a nonzero s in H, with at most D=2g−2 geometric zeros. The t in H vanishing at any one of these points lie in a proper F_q-linear subspace. A union bound including one further proper subspace shows that the valid choices of t span H, since (D+1)q^(g−2)<q^(g−1). Choose a basis s,t_1,...,t_(g−2) of H with every (s,t_i) valid. Lift it and choose u outside H; normalize v(u)=1. The remaining g−1 values, all in πR/(π^N), specify v uniquely. Any shifts s→s−xu, t_i→t_i−yu with x,y in πR preserve validity, because the reductions of the two sections do not change.

## Fixed bank

For each i, install every (s−xu,t_i−yu) with x,y in πR/(π^N). This uses at most (g−2)q^(2L) pencils. For each i the full-length hit identifies the pair (v(s),v(t_i)). Conversely, among the q^(g−1) refinements of one parent at thickness N−1, all but one must receive some full-length hit: two unhit refinements give identical reports for every pencil. There are q^((g−1)(L−1)) parents when L≥1. A pencil full-hits at most q^((g−3)L) directions: it must reduce to an independent two-plane in H, and the two independent affine equations remove two coordinates at every digit. Hence every fixed bank uses at least

    ceil((1−q^(-(g−1)))q^(2L))

tests. This proves sharp exponential order at fixed genus, even when the residue direction is already known.

## Feedback

Suppose all values are known through thickness j. For the next digit, test the q² possibilities of the pair (v(s),v(t_1)), one equality at a time, stopping by inference after q²−1 failures. A report at least j+1 is equality of the tested digits, regardless of unspecified higher digits. For i≥2, use the newly known digit of v(s) as an anchor in the pencil (s,t_i); then only q−1 equality tests are needed for the next digit of v(t_i). Total:

    L [q²−1+(g−3)(q−1)].

The argument does not count any higher digits that a successful query might have returned. For one new digit, an adversary answering no can leave candidates unless at least ceil((q^(g−1)−1)/q^(g−3)) queries have been made; this gives the quadratic order in q at that step. No matching adaptive constant for general g is asserted.

The blind locus is unchanged at all depths: if α is on the canonical image, every admissible pencil has a unit projection and the response is zero. If the residue is not supplied, first recover it (or the blind class) using the finite quadratic bank cited above, then apply this continuation. This is a local readout, not arithmetic comparison.
