# Project 03: sharp precision for the raw tape at a full wild fiber

**Status: proved local reconstruction, not a global shtuka or Skolem conclusion.** In the notation of the [normalized Smith staircase](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f1457f20778ed23326b064811e0b7dac56b74ba5/research/heraclitus-project03-consecutive-wild-root-smith-staircase.md), take all N=p^a roots in a wild fiber, with phase indexed by r∈Z and N|L. Each of the N unknown P_i has degree at most D and integral coefficients over R=Z_p[ζ_N]. Write π=1−ζ_N and normalize v(π)=1. The raw tape is

    G_r(X)=Σ_(i=0)^(N−1) α_0^r ζ_N^(ri) P_i(LX+r),

where α_0 is a unit of R. For all r≥0 and all slots simultaneously, the exact worst-case extra precision required in the regime

    v_p(L/N) ≥ floor(log_p D),     D≥1,

is

    s_(N−1) + D·v(N) + v(D!),    s_(N−1)=Σ_(j=1)^(N−1) p^v_p(j).

For D=0 it is just s_(N−1). In particular, degree one always has exact cost s_(N−1)+v(N), not s_(N−1)+v(L) unless v_p(L/N)=0. The result treats explicitly known roots and distinguishability modulo powers of π.

## Upper bound: move along an actual arithmetic progression

Fix a phase c∈{0,…,N−1} and write Q_c(Y)=Σ_i ζ_N^(ci) P_i(Y). Reading only the raw constant slots r=c+Nj for j=0,…,D gives Q_c(c+Nj) up to known units. Work in the monic basis ∏_(k<j)(Y−c−Nk). If the coefficients are q_j, taking the j-th forward difference at 0 gives exactly N^j j! q_j: higher falling factorials vanish at the first j+1 points and lower ones are killed by that difference. Because this basis change is integral unimodular, D·v(N)+v(D!) extra digits recover Q_c as a polynomial to the requested precision. The known normalized cyclotomic Smith bound s_(N−1) then decodes the unknowns coefficientwise. This upper bound holds with no extra condition on L/N.

## Lower bound: hide in one phase and in every raw coefficient

Let c=N−1 and take F(Z)=∏_(i≠c)(Z−ζ_N^i)=Σ_i f_i Z^i. Its leading f_i is a unit. It vanishes on every other phase exactly, and v(F(ζ_N^c))=s_(N−1). Take the primitive input difference

    ΔP_i(Y)=f_i ∏_(j=0)^(D−1)(Y−c−Nj).

In the live phase r=c+Nu, the full raw difference is a scalar of valuation s_(N−1) times

    N^D ∏_(j=0)^(D−1)(u−j+(L/N)X).

For each b≥1 with p^b≤D, there are at least floor(D/p^b) factors whose integer constant u−j is divisible by p^b. Under the hypothesis on L/N those entire factors are divisible by p^b over Z_p[X]. More precisely, each individual factor contributes min(v_p(u−j), v_p(L/N)); summing this minimum over j counts at least Σ_(b≥1) floor(D/p^b)=v_p(D!). Thus every coefficient of every raw read, including every positive-degree coefficient, is divisible by π to the asserted total depth. A primitive input multiplied by π^(u₀−1) hides one digit modulo π^u₀ if raw precision is one digit below that bound. This matches the upper bound even though it used only constant slots.

## Meaning of the two staircases

The first Smith loss lives across root-of-unity phases. The extra difference/Ferrers loss lives *inside the same phase*, where the physical locations differ by N. The [older Newton divisor-board exact tests](https://github.com/eliottcassidy2000/math/blob/dc59ce64d0a5a7fb8761ef14143c9e911db70873/research/gauss-ye-zhang-polynomial-projections-smith-gluing-and-pivot-sharpness.md) motivate this distinction between a common evaluation and its integral lift. The [Ferrers routed fork](https://github.com/eliottcassidy2000/math/blob/dc700506753730d075d64299898a3339fb475138/05-knowledge/results/squaresum_ferrers_routed_zeckendorf_fork_20261209.md) likewise retains the named strip at which a carry can be read. And the [pants collar gluing](https://github.com/eliottcassidy2000/math/blob/dc700506753730d075d64299898a3339fb475138/05-knowledge/results/pants_boundary_holonomy_20261011b.md) separates the shared boundary class from its ordered transport. Here the product witness makes the two precision losses add, rather than treating one as a rough upper bound.

Example: at N=8, uniformizer valuations are v(2)=4, v(8)=12 and the phase loss is 12. For D=4 and 4|L/8 the raw cost is 12+4·12+4·3=72 digits. If L has still higher 2-adic valuation the cost remains 72. The exact extension below covers smaller L/N as well; non-full fibers remain separate.

## Removing the transport-size condition: exact truncated formula

[Shannon's one-mode raw Newton staircase](https://github.com/eliottcassidy2000/absolute-shtuka/blob/29116636502bf1a0f3fa6f0b184521cc66691997/research/shannon-project03-one-mode-raw-truncated-factorial-smith.md) removes the condition on L/N. For every N|L, write b=v_p(L/N), e=v(p), Q=p^b. The exact worst-case raw budget on a full fiber is

    s_(N−1) + D·v(N) + e Σ_(h=1)^b floor(D/p^h).

In particular all the reads needed can be taken with 0≤r<L. The untruncated factorial in the first statement is the special case b≥floor(log_p D).

For the upper bound fix c and let r=c+Nu, 0≤u<Q. Expand Q_c(Y) in the monic Newton basis with roots c+N(j mod Q) for j=0,1,… . Column k in the raw phase u is N^k times Shannon's one-mode Newton column at scale L/N. Hence its minimum valuation over raw coefficients is at least k·v(N)+e Σ_(h=1)^b floor(k/p^h). The coefficient of X^floor(k/Q) at u=k mod Q attains this valuation, and the later columns vanish in that row. The triangular solve recovers Q_c with extra digits given by the largest of these exponents, at k=D. The normalized phase solve still costs s_(N−1). All marked r are at most NQ−1≤L−1.

For the lower bound, retain the same single-phase Fourier witness F and replace the ordinary falling factorial by the monic polynomial with repeated cyclic roots c+N(j mod Q), j=0,…,D−1. For every live r, each of the first b residue depths counts at least floor(D/p^h) roots in the appropriate residue. Each such count divides the entire raw factor (including the X coefficient); thus the same argument, truncated at b, gives exactly the combined lower bound. Later phases cannot help.
