# Every minimal seven-atom three-tone clock is a cyclic coset

The [seven-atom clock](https://github.com/eliottcassidy2000/absolute-shtuka/blob/de011ed72253e4d547a4829592e18ba7c3487ddb/sources/artin-three-harmonics-seven-atom-cyclic-clock.md) is not just optimal among seventh-root grid lines. For spectrum {0,δ,2δ}, **every seven-atom positive clock in continuous time** satisfying the exact cancellation equations is a translated seventh-root line of slope 2 or 4 in phase space. Thus 18π/(7δ) is the shortest horizon with the minimum number of atoms. Any shorter successful clock, including the known off-grid improvements, necessarily uses at least eight.

Use u=exp(iδX), v=exp(iδY), and E_(a,b)=u^a v^b. On seven atoms the seven E_a for a in S={(0,0), ±(1,0), ±(0,1), ±(1,1)} form an orthonormal basis by the moment equations. All masses are equal. A phase character that lies in the span of two unit phase characters whose ratio takes at least three distinct values must be a scalar multiple of just one: constant absolute value would otherwise put all ratio values in the intersection of a line and the unit circle. Here any ratio of hex norm one takes at least three values, since its first and second moments are both zero (two-point mean zero on a circle forces antipodal points, whose second moment cannot vanish).

The orthogonality test shows that E_(2,1) lives in the span of E_(-1,0) and E_(-1,-1). All other basis inner products have nonzero hex norm at most two. The ratio of these two candidates has hex norm one, so E_(2,1) gives one of the two exact monomial constraints

    u³v = constant    or    u³v² = constant.

Likewise E_(1,2) lives in the span of E_(-1,-1) and E_(0,-1), hence gives

    u²v³ = constant   or    uv³ = constant.

The determinants of the four constraint choices are respectively 7, 8, 5, 7. A nonempty solution set to such a pair of equations on the phase torus is a coset of a subgroup of that order, by integer elimination or Smith normal form. The determinant-five coset cannot hold seven distinct phase atoms; distinctness holds because coincident phase rows would violate invertibility of the character matrix. For determinant eight the seven points would be the entire coset except one; a mandatory nonconstant character has sum zero on the full coset and nonzero sum after removing one point, while a character constant on the coset also cannot have mean zero. Thus only the two determinant-seven cases survive, and all seven points of the coset must be present.

These subgroups are exactly the two lines of slope 2 and 4. In the least nonnegative phase representatives, a continuous coset translation adds one common fractional tick to each first coordinate and another to each second coordinate, on top of an integer seventh-root shift (separately reduce each translation offset modulo the tick). Those fractions cannot decrease the maximal nonnegative sum. The finite seven-shift table in the linked construction gives the exact minimum of nine ticks and one minimizing offset for each slope. The two minimizers are swapped by exchanging input ports. This tight atom-horizon classification still leaves the unrestricted multi-atom optimum open.
