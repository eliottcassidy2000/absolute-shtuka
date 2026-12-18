# An exact depth-three basis for the original Witt local-jet filtration

18 December 2026. This follows the
[original source valuation and first cancellation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/044fe39d1814ea6151dd117dcacbbbd2d04f08cb/sources/heraclitus-original-witt-local-jet-valuation-and-first-cancellation.md).
It computes the entire two-graded count for **one** vanishing sector
at depth three, rather than only the valuation of each coordinate.
The [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/c3a8a4741ea9b063875c8935547df19f3f39c0c7/RATIONAL_ABC.md#how-the-certificate-enters)
is unchanged.

## Source and statement

Use m=2 (three coordinates per Witt slot) and 2<=e<p in
characteristic p. The original [M01690:15–37](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M01690.lean#L15-L37)
defines the actual w530030 local vanishing tests. The original
[M34780:14–37](https://github.com/Deicyde/alpoge-dec14/blob/97456339/Arithmetic/project-13/src/P/M34780.lean#L14-L37)
gives the sector matrix. In its adapted coordinates (U,V), the centers
are z_1^e z_2 and z_0, respectively, after the inverse sector change.
Let t be the source parameter z_(1,0). The earlier comparison
identifies the threshold g with the raw t-order w>=p²g after
evaluating the Witt probes scaled by t^((e+3)p^j). Write

    c = binom(e,2)/e² in K,
    R = U_0^(p²) U_2 - c U_1^(2p).

Then **w(R)=(2e-1)p²**. A basis of the polynomial carrier is given by

    U_0^a U_1^b U_2^d R^f V^alpha,     0<=b<2p.

For every polynomial written in this basis, its raw valuation is
the *least* valuation of a basis monomial with nonzero coefficient.
In particular w530030(g) is spanned by those basis elements of
value at least p²g. The ordinary source total-weight grading is
also diagonal on this basis; use degrees scaled by p²:

    element           U_0     U_1        U_2         R           V_j
    integral degree     1       p         p²         2p²         p^j
    raw t-order         e    (e−1)p    (e−2)p²    (2e−1)p²        0

The regular basis from the ambient weight window had no way to
count the raised order of R. Here exactly one additional named
polynomial restores a no-cancellation basis at this depth.

## Computing the next term

Put z=z_(2,0), u=z_(1,1), u'=z_(1,2), and z'=z_(2,1).
The source center in the collapsing slot can be expanded by
writing z_1=[t]+Verschiebung(u-vector). Its k-th binomial summand
S_k is binom(e,k) times [t]^(e-k) times Verschiebung(u-vector)^k
times z_2. It is zero below index k. In the first three coordinates
only S_0,S_1,S_2 matter.

At index 1 the center has exactly the two terms

    t^((e-1)p) e u z^p + t^(ep) z'.

At index 2, S_2 gives t^((e-2)p²) binom(e,2) u^(2p) z^(p²),
and S_1 gives t^((e-1)p²) times a polynomial M. This M is affine
in u' with coefficient e z^(p²): by the identity
V(A)B=V(A F(B)), the relevant first tail coordinate is the
index-one coordinate of e times u-vector times F(z_2).
The Witt multiplication formula is linear in the last coordinate
u' with coefficient z^(p²); the higher-coordinate correction
from the integer summand count depends only on earlier digits.
The S_0 index-two term has higher valuation ep².

For completeness, adding S_0 and S_1 can introduce a carry
at index 2. Since S_1 has index 0 zero, this is the first Witt
carry at index 1 of the two tails, homogeneous of degree p
and containing at least one factor from each tail. The two tails
have first-coordinate orders ep and (e-1)p, so the carry has
order at least (e-1)p²+p, strictly beyond the retained term.
S_2 contributes linearly there since it has both lower
coordinates zero. Adding the scaled probe does not affect either
of these leading terms: at index 2 its pure probe term has
order (e+3)p², and any joint carry uses lower indices whose
minimum center weight per p^j is e-1 and at least one probe
factor whose weight per p^j is e+3. At index 1 the analogous
minimum center weight is e, and at index 0 the probe is linear.
These same estimates hold in each adapted sector by homogeneity of
the sector change.

Now expand R at its original tied order (2e-2)p². Those terms
cancel as in the preceding note. The first possible subsequent
term has order (2e-1)p²: the order gap in U_2 is p², and raising
the two-term U_1 expansion to 2p gives the same gap by Frobenius.
No contribution from U_1 or U_0 involves u' at that order.
The remaining coefficient is affine in u' with coefficient
e z^(2p²), which is nonzero. This proves the exact order of R
and, in particular, distinguishes it from the old lower bound.

## Why the normal form never cancels

The displayed monomials form an ordinary basis: introduce R
as a formal variable and solve the relation dividing by the
nonzero scalar c to make it monic of degree 2p in U_1.
For their leading coefficients, the three symbols for U_0,U_1,U_2
are nonzero scalars times z, u z^p, u^(2p) z^(p²); the symbol
for R is transcendental over the field of z,u and the V residues
because of the term linear in u'. The V residues themselves are
independent generic coordinates of z_0. Thus a cancellation can only
involve the same exponent of R and the same V exponent vector.
The remaining two residue exponents are b+2p*d and a+p*b+p²*d.
Under 0<=b<2p they determine b,d,a in that order. Distinct basis
monomials therefore have linearly independent leading coefficients.
Taking the minimum proves the filtration rule.

For example at p=5,e=2, the earlier tied terms have order 50;
their difference R has order **75**, not merely order greater
than 50. A direct ghost-coordinate check specializes z_1=(t,1,1),
 z_2=(1,0,0) and the probe to zero. Squaring the ghosts
(t, t^5+5, t^25+30) and dividing back gives, modulo 5,
U=(t²,2t^5,1+t^25), so R is exactly t^75 in this fixture. The exact coefficient-counting series for integral source
degree S and raw t-order T is

    (sum_(0<=b<2p) S^(pb) T^((e−1)pb))
    / ((1-S T^e)(1-S^(p²)T^((e−2)p²))(1-S^(2p²)T^((2e−1)p²))
       product_(j=0)^2 (1-S^(p^j))).

An upper total-weight cutoff and lower vanishing cutoff can now
be imposed by taking the corresponding coefficients of this
series. The count is not asserted for the simultaneous sector
and slot constraints in w516496; changing sectors changes the
normal form. This is a mathematical source crosswalk, not a fresh
Lean verification or a global absolute-shtuka definition.
