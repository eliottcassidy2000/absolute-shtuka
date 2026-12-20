# A single fixed hyperbola parameter sees every first-window mixed bit

The [translated-hyperbola theorem](https://github.com/eliottcassidy2000/math/blob/f6eade4e13ac681af461b89e1bec730bd26b7928/research/project11-tame-hyperbola-mixed-defect-window.md) recovers the first mixed window using varying hyperbola parameters at marked centers. In fact **one parameter suffices** if it is chosen from a normal basis. This includes the 27-bit F₃₂ window at degree 39.

Use its notation q=2^g, a field K of order q, C<min(q/2−1,2^ceil(g/2)), and P(s,t)=Σ ε_(u,v)s^u t^v on the first-window support u AND v=0, u+v≤C. Choose a normal element w∈K, meaning w,w²,…,w^(2^(g−1)) are linearly independent over F₂, and put z=w². Then z^(q/2)=w. The binary function of the marked center alone,

    J(s,t) = H(s,t,z) = Tr(w P(s,t)),

determines the entire coefficient vector. In particular a minimum-size bank of exactly Σ_(n≤C)2^popcount(n) independent tests can be drawn from a single hyperbola parameter, varying only the centers.

## Read the Frobenius rotations as a normal-basis register

Expand the trace and reduce its exponents. A nonzero pair (u,v) has at least one active bit, and all its active bits lie in the first h=ceil(log₂(C+1)) positions, with h≤ceil(g/2). Such an exponent pair has a full rotation orbit of size g: the circular gap after its last active bit and before its first has length at least g−h+1>g/2, hence is unique. Any nontrivial rotational symmetry would move that gap to another of the same length. This argument includes a one-bit support, whose sole circular gap is length g.

Group the trace polynomial by these two-word rotation orbits. At any fixed exponent in one full orbit, its coefficient is a sum of distinct conjugates of w, one from each input bit ε on that orbit. Distinct input positions use distinct conjugates since the orbit has size g. Therefore resolving that coefficient in the normal basis recovers all the input bits on that orbit, rather than their sum. The constant term is ε_(0,0)Tr(w)=ε_(0,0): the sum of the conjugates cannot vanish by independence and is fixed by Frobenius. Reduced bivariate interpolation on the whole center grid recovers the needed coefficients, proving injectivity. Over F₂, injectivity of this evaluation map gives a square nonsingular submatrix with the exact number of required binary rows.

## Why an arbitrary trace-one parameter is not enough

With w=1 at odd g, Tr(w)=1 but the center reads cannot distinguish P=s from P=s², since Tr(s)=Tr(s²). Both occur as soon as C≥2 is allowed. The normal element pays for the entire named phase of the orbit; a plain trace-one mark only pays for the constant register. This is the same distinction as retaining the named state in a cyclic tournament seam instead of reporting its total parity.

This is a finite observable theorem, not a degree-30 retraction construction or integral descent.
