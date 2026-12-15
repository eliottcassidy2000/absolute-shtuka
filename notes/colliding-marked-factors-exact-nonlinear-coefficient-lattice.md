# Colliding marked polynomial factors: exact nonlinear coefficient lattice

The [blockwise exterior precision test](./project11_nonscalar_norm_block_precision_20261215.md) separates residual blocks that are coprime and quantifies repetition within them. This theorem handles a different case: marked factors are **not** necessarily coprime modulo the prime, but are pairwise coprime over the fraction field. It computes the complete coefficient image of their perturbation box, not just its first distinguishing digit. The released [M78287 norm](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M78287.lean#L220-L249) takes a determinant; the extra characteristic-coefficient report and the marked factor family below are explicit model hypotheses.

Let \(R\) be a complete DVR with uniformizer \(\pi\), fraction field \(K\) and finite residue field of size \(q\). Fix pairwise \(K[T]\)-coprime monic \(F_i\in R[T]\) of degrees \(d_i>0\), with \(F=\prod_i F_i\) and \(d=\sum d_i\). Let \(c_{ij}\) be the least nonnegative \(c\) with \(\pi^c\in (F_i,F_j)\subset R[T]\), and let \(C=\max_{i\ne j} c_{ij}\) (take \(C=0\) for one factor). Set
\[
 L(h)=\sum_i h_i\prod_{j\ne i}F_j,\qquad \deg h_i<d_i.
\]
If \(t>C\), then the image of the entire marked box under multiplication is **exactly**
\[
 \left\{\prod_i(F_i+h_i): h_i\in \pi^t R[T]_{<d_i}\right\}
       = F+\pi^t L\left(\bigoplus_i R[T]_{<d_i}\right).
\]
In this box the marked factors are unique. If the elementary exponents of the integral coefficient map \(L\) are \(e_1,\ldots,e_d\), then there are precisely \(q^{\sum_j(n-t-e_j)_+}\) total coefficient reports modulo \(\pi^n\).

## Proof: invert each neighboring factor only inside the marked quotient

Use \(O_i=R[T]/F_i\), represented by the degree-\(<d_i\) remainders. In \(O_i\otimes K\) define
\[
 G_i(h)=h_i\prod_{j\ne i}(1+h_j/F_j)\pmod{F_i}.
\]
Multiplication by \(1/F_j\) costs at most \(c_{ij}\) digits, by the Bézout identity and the integral quotient multiplication, so all fractions have valuation at least \(t-C>0\). The valuation here is the least coefficient valuation of the remainder, and multiplication does not decrease its sum. If \(h,h'\) lie in the marked box and differ first at valuation \(v\) in the product of remainder modules, a telescoping product shows
\[
       v\big(G(h)-G(h')-(h-h')\big)\ge v+t-C .
\]
For the summands in the telescoping product use \(v((h_j-h_j')/F_j)\ge v-C\), multiplied by the receiver \(h_i'\) of valuation at least \(t\). The term containing \(h_i-h_i'\) also gains at least \(t-C\) from the product minus 1. Thus \(G\) is identity plus a strictly contracting error, and solves \(G(h)=u\) uniquely throughout the box by iteration \(h\gets u-(G(h)-h)\). It also preserves congruences in both directions.

The difference \(\prod(F_i+h_i)-F\) reduces modulo \(F_i\) to \(h_i\prod_{j\ne i}(F_j+h_j)\). This equals \(L(G(h))\bmod F_i\) for every \(i\). Both polynomials have degree below \(d\); coprimality over \(K\) makes them equal. The same argument shows \(L\) is injective. The exact image and precision counts now follow by Smith form. Taking all pairwise Bézout depths is enough for the nonlinear step even when inverting the whole coefficient map costs far more digits.

## Marked roots: the complete loss profile

If \(F_i=T-a_i\) with distinct \(a_i\in R\), then \(c_{ij}=v(a_i-a_j)\). In descending coefficient order the columns of \(L\) are those of the Vandermonde matrix on \(a_i\), left multiplied by a unit triangular matrix: polynomial division of \(F(T)\) by \(T-a_i\) gives successive powers of \(a_i\) plus fixed linear combinations of lower powers. Order the points by successively minimizing \(\nu_j=v(\prod_{i<j}(a_j-a_i))\). Replace monomial rows by the corresponding monic Newton product rows. These are triangular on the chosen columns, with each row divisible by its chosen pivot and a unit diagonal after division. The valuations are nondecreasing; hence the exact Smith exponents \(e_j\) are the \(\nu_j\). This is the same marked occupancy rule as in the [inverse-center lattice](./affine-unit-line-exact-inverse-center-smith-depths.md), but here the linearization is exact on the whole nonlinear box.

The strict depth requirement cannot be relaxed uniformly. For roots \(0,c=\pi^C\) at \(t=C\), swapping those two roots is permitted, so uniqueness fails. The linear-image claim can fail too: at \(p=2\) the linear image contains the perturbation adding \(c^2\) to the constant while fixing the root sum \(c\). Any actual pair with that sum has roots \(cu,c(1-u)\), whose constant is divisible by \(2c^2\). Thus the obstruction includes lost images, not just lost labeling.

Direct finite enumeration compared complete nonlinear and linear images: roots \(0,2,1\) over \(\mathbb Z_2\) at \(t=2,n=5\) give 256 reports from 512 marked tuples; the quadratics \(T^2+T+1\) and \(T^2+T+3\) at \(t=2,n=4\) give 64 from 256; roots \(0,3,1\) over \(\mathbb Z_3\) at \(t=2,n=4\) give 243 from 729. For the boundary pair \(0,2\) at \(t=1,n=4\), the respective images have 16 nonlinear and 32 linear reports.

## Composition with repeated residual blocks

If several larger blocks have pairwise coprime reductions and their fixed repetitions are \(m_i\), the [blockwise law](./project11_nonscalar_norm_block_precision_20261215.md) compares each block at output precision \(n-v_p(m_i)\), up to its fixed residue mark. Inside one split block the formula becomes \(q^{\sum_j(n-v_p(m_i)-t_i-\nu_{ij})_+}\). Multiplying these counts across independent boxes is valid exactly because different residual blocks cannot cancel at their first visible digit. This separates pairwise separation, the full internal Smith profile and repeated multiplicity, without pretending that an unmarked determinant sees all three.

For the actual Project 11 comparison one would still need a marked factorization on the selected layout and access to the specified coefficient report. Compare the [split basis and source chart](./project11-fixed-integral-basis-fits-the-released-box-budgets.md), [marked lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md), and [split-vs-wild norm docket](https://github.com/eliottcassidy2000/each-problem/blob/b5ac9f55c61a2ef5b30fb7aed0d580e64ce701c3/absolute-shtuka/mixed-precision-unipotent-norm-gluing.md). This does not infer a factorization, an improved ABC bound, or cross-prime descent from a finite comparison.
