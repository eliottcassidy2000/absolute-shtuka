# The degree-60 packet has three base line orbits and one transverse orbit

Use the [marked packet](https://github.com/eliottcassidy2000/absolute-shtuka/commit/2d08a816), [Hadamard’s four-face obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/80cebbd490f732cb9bcacb404a2a49802a96d4be/notes/project11-degree60-four-faces-no-common-witt-line.md), and [Shannon’s donor reconstruction](https://github.com/eliottcassidy2000/math/blob/da4e1832897dfde57e7d1452d80f79ecca5cd18e/research/project11-degree60-affine-donor-quotient-two-exact-ratio-reads.md). The result classifies which *sets of phase labels* lift individually, not a simultaneous lift of many lines and not a Lean-selected pivot.

Put the sixty points in the normalized affine chart as

    P(a,b,t) = (a x + z_t, y + b + z_t),
    a in F5*, b in F5, t in Z/3, z_t = F^t z.

All combinations occur, since the phase exponent maps to (2^j,j mod 5,j mod 3). The three z values have trace zero and span the trace-zero degree-three plane: the action there has irreducible polynomial T²+T+1, and z is nonzero. Their only F5-linear relation is z_0+z_1+z_2=0. In particular they are affinely independent over F5.

## The only cross-slice triples are transverse ambient lines

Write A_i,B_i,Z_i for the differences of a,b,z along the two chords from the first point. Their determinant is

    x(A_1 B_2 − A_2 B_1 + A_1 Z_2 − A_2 Z_1) + (Z_1 B_2 − Z_2 B_1).

Since x is outside the cubic field, both parenthesized coefficients vanish separately. In the first, the constant part and the trace-zero part also vanish separately. If all three slices are distinct the two Z differences are F5-independent, so all A and B differences vanish, leaving one actual possibility that the determinant alone does not rule out: a and b both constant, with the three points on the diagonal line of direction (1,1) over the ambient field. If exactly two slices occur choose the shared slice as the first two points, so Z_1=0≠Z_2. The equations force A_1=B_1=0, contradicting distinctness of those points.

Thus there is a fourth orbit of ambient lines, the *20 diagonal transverse lines*, one for each fixed (a,b), with three phase points apiece. Those three points are not F5-collinear because the z values are F5-affinely independent. All twenty lift in the fixed Teichmüller-plus-coordinate model, since z continues entering both coordinates with equal coefficient. Absolute line in this note means an affine line over the ambient residue or unramified field; base-field affine lines are explicitly marked as such.

## Same-slice lines and their three base-field orbits

At fixed t the grid is F5*×F5. Its maximal sets on lines with at least three points are of three kinds:
- 12 vertical lines in total, four for each slice, with five points each.
- 15 horizontal lines, five for each slice, with four points each.
- 60 mixed lines b=λa+μ, λ nonzero, with four points each.

Frobenius sends (a,b,t) to (2a,b+1,t+1). Its action on mixed-line parameters sends (λ,μ,t) to (λ/2,μ+1,t+1). CRT for 4,5,3 gives one orbit of each kind (and one orbit for the transverse lines, by the same CRT). The packet (0,21,27,18) is the full mixed line b=a−1,t=0.

Vertical and horizontal lines lift exactly, with all their points at once on each such line, by the fixed model of lifts X+Z,Y+Z in their respective unramified subfields: fixing a fixes the degree-four X coordinate, fixing b fixes the degree-five Y coordinate, and fixing t fixes Z. Every mixed triple lifts individually by Hadamard, and every mixed quartet fails already modulo 25 by transporting his quartet through Frobenius. Transport permits the same unrestricted ambient first-digit corrections as in the original obstruction. Conversely a quartet spanning slices cannot be collinear already mod 5.

**Counts.** In the ambient field there are 440 collinear triples, all with some individual characteristic-zero lift. There are 135 collinear quartets: 75 lift and 60 fail already mod 25. There are 12 collinear five-sets, all coordinate lines and liftable. If the residue observer is restricted to base-affine lines in the marked coordinates, delete the 20 diagonals from the triple count, giving 420. The quotient from full residue labels to a chord-ratio read can retain one compatible face and its defect data, but it cannot turn these 60 bad quartets into lines.

Proof-checking detail: across different t a determinant zero implies either all three (a,b) agree (if t all distinct) or a duplicated point (if two t agree). This is why one must distinguish ambient-field from base-field lines before counting.
