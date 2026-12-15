# The local inverse behind prime selection: sharp integer and geometric degrees

## Source trace

Follow [the prime-selection assembly](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/Edition/P/ExplicitBounds/P/PrimeSelectionTransfer.lean) into [the stage induction](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/Edition/P/ExplicitBounds/V/VanishingFromLoweredSystem.lean), then the actual [torus evaluation lemma](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/Edition/P/ExplicitBounds/T/TorusRescalingEvaluation.lean). The induction picks one congruence lift via coprimality, lifts the new stage member, and applies the hypothesis for that lift. In the evaluation lemma:

1. The zeroth coordinate c of the homogenizer is nonzero; Teichmüller rescaling gives a zeroth coordinate of 1. Weight j in a Witt column incurs a factor with exponent p^j, so homogeneous evaluation rescales by a single nonzero unit.
2. The remaining homogenizer is 1+T with T in the positive Witt filtration. Its inverse power is the finite negative-binomial polynomial, using [the Verschiebung and truncation lemma](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/Edition/P/ExplicitBounds/W/WittVerschiebungTruncation.lean).
3. The normalized ratios equal the original integer coordinates in length-n Witt vectors. Congruence modulo p^n is already enough for equality at that length; the code uses truncate_intCast_of_modEq and evaluation on the truncated coordinates. Thus the quantifier over congruent representatives at this terminal gate is **not** a transition between primes or an independence assertion about additional Witt digits.

This is a static source trace, not a kernel replay of the reading edition. The precise mathematical transfer below concerns only the inverse-power subroutine.

## Exact least degree over integer casts

Let p be prime, n,w≥1. On the integer-cast points T of p(Z/p^n), consider P(T)=(1+T)^(-w). Denote by v_p the valuation in Z_p, with v_p(0)=infinity. Put u_i=1/(1+pi) and let h_s be the complete homogeneous symmetric polynomial of degree s. The exact minimum degree among integral-coefficient polynomials modulo p^n agreeing everywhere is

$$
D_{\mathbf Z}=\max\{0\le j<n:\ j+v_p(j!)+v_p(h_{w-1}(u_0,\ldots,u_j))<n\}.
$$

Indeed, let B_j(T)=prod_{i<j}(T-pi). Newton interpolation at 0,p,2p,... gives the coefficient
$$
b_j=(-1)^j\left(\prod_{i=0}^j u_i\right) h_{w-1}(u_0,\ldots,u_j)
$$
of B_j. This follows from the divided difference of the simple reciprocal 1/(1+T-z), namely (-1)^j times the product of the reciprocals over the j+1 nodes, followed by taking the coefficient of z^(w-1). For every integer x, B_j(px)=p^j j! binom(x,j); in particular terms discarded by the condition give zero at every integer-cast point. Interpolate at x=0,...,p^(n-1)-1, which exhausts the principal units; all j≥n terms vanish. For optimality, the ordinary jth finite difference at x=0 of (1+px)^(-w) is b_j p^j j!: lower Newton terms have zero difference, the jth term gives that product, and higher terms vanish at the first j+1 nodes. Any polynomial of smaller degree has zero difference, even modulo p^n.

For w=1 this is exactly the factorial floor j+v_p(j!)<n. Via the base-p digit sum formula for v_p(j!), the answer is (1-1/p)n+O(log_p n) for fixed p. This reuses the Newton-basis valuation in the archived [prime-power phase-tree Smith proof](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005), now as a bound for the cost of normalization rather than the cost of reading a phase layout.

## Exact degree on the geometric chart

For perfect infinite k of characteristic p, take all T∈pW_n(k), including non-integer casts. Then the exact minimum degree, even with coefficients in W_n(k), is instead
$$
D_{\mathrm{geom}}=\max\{0\le j<n:\ j+v_p(\binom{w+j-1}{j})<n\}.
$$
The negative-binomial series gives the upper bound. For the lower bound subtract a proposed smaller polynomial from that series, substitute T=pX, and find the minimum valuation of the resulting coefficients. It is <n because of the surviving top-degree series term. Divide by this uniform power of p at Witt length n-v and reduce mod p. This produces a nonzero polynomial over k. It cannot vanish at every element of the infinite residue field, and every residue has a Witt lift. In particular w=1 needs n−1, so the integer shortcut cannot replace the source subroutine uniformly.

At n=12 the exact degree pairs (integer, geometric) are:

| p | w=1 | w=3 | w=5 |
|---|---|---|---|
| 2 | (7,11) | (5,10) | (6,11) |
| 3 | (8,11) | (7,10) | (7,10) |
| 5 | (9,11) | (9,11) | (9,10) |

For w=1, p=2, n=4 the integer polynomial in Newton form is 1−T/3+T(T−2)/15. The third Newton term vanishes at every even integer: its numerator includes 2^3·3!. In W_4(F_4), take T=2[a] with a outside F_2. The third factor product T(T−2)(T−4) has valuation exactly 3 since its residue after dividing by 8 is a^2(a−1) nonzero. The omitted term then matters. This is a sharp extension-field falsifier, not a discrepancy in the released proof.

## Finite residue extension gives the whole staircase

More generally, let \(A=W(\mathbf F_q)\) with \(q=p^f\), and test all \(T\in pA/p^n A\). Pick and order a full set of residue representatives, starting with zero. Read the base-\(q\) digits of \(j\) as these representatives in the \(p\)-adic places to obtain \(x_j\); set \(t_j=px_j\). For \(B_j(T)=\prod_{i<j}(T-t_i)\), its minimum valuation on \(pA\), attained at \(t_j\), is
$
s_q(j)=j+\sum_{a\ge1}\lfloor j/q^a\rfloor .
$
Indeed the first \(j\) nodes occupy every class modulo \(p^a\) at least \(\lfloor j/q^a\rfloor\) times, and the class of \(x_j\) occurs exactly that many times. Summing the counts of equal initial digits gives the valuation. Use the earlier divided-difference formula with \(u_i=(1+t_i)^{-1}\). The exact degree is the largest \(j<n\) with \(s_q(j)+v_p(h_{w-1}(u_0,\ldots,u_j))<n\). To check sharpness for any \(w\), write the difference of two polynomials in the monic Newton basis and evaluate successively at \(t_j\): if it vanishes everywhere mod \(p^n\), all earlier terms vanish everywhere by induction, and hence the \(j\)th term must have valuation at least \(n\) at \(t_j\), where its minimum is reached. Interpolating over the first \(q^{n-1}\) nodes suffices, and terms with \(j\ge n\) vanish automatically. In particular \(w=1\) gives the exact cutoff \(s_q(j)<n\): at \(p=2,n=12\), residue degrees \(f=1,2,3,4\) require polynomial degrees **7, 9, 10, 11**. Once \(q\ge n\) this agrees with the infinite-field sharp bound for \(w=1\); for general \(w\) the same agreement follows by testing a reduced residue polynomial of degree at most \(n-1<q\). Thus it takes an objectively quantifiable residue extension to expose the missing geometry.

## Finite cross-prime test and its limit

For any finite bank of distinct primes with depths n_p, the least degree of one integer polynomial realizing the inverse on each integer-cast local chart is max_p D_Z(p,n_p,w). The lower bound is local. For the upper bound pad each local coefficient vector with zeros and apply CRT coefficient by coefficient. This gives compatibility under restriction to sub-banks as a family of residue classes, and for w=1 the identical formulation over W_n of infinite residue fields has the larger local requirement. It does not supply one finite polynomial uniform in unbounded depth, a Frobenius comparison product, or a real fiber.

**Decoder rule:** whenever a term seems to disappear in the released integer specialization, rerun the identity on the geometric coefficient ring before treating it as an intrinsic geometric simplification. This is the same separation between a source-carried residue test and a marked identification as in the [Collatz return decoder](https://github.com/eliottcassidy2000/math/blob/ac0eb4898f31dae860eef9e3bb089466e022a119/research/collatz_ternary_return_exact_binary_decoder_20261215.md), but the Newton rank gap here comes from the coefficient ring, not from a missing route marker.
