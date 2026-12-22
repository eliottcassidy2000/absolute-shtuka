# Closed tie law for the conditional apex carry rank

The [conditional dominant-root rank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/668e5768c45972593d4083c6b0b44590635d4bfb/research/nemenyi-project03-apex-conditional-dominant-small-root-rank.md) reduces any start set to a single scalar determinant per pair of distances. Using the [explicit recurrence roots](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c19b0406f6bb0efcee95c6093c0f1e5c76f21584/research/weil-project03-dyadic-two-edit-long-lag-neutral-substitutions.md), we now close that determinant even when the individual dyadic trace lengths tie. No search over series coefficients is needed.

The normalized roots are lambda=1+t, eta=t/(1+t), and mu=t eta=t²/(1+t), rho=t lambda. The involution fixing mu is exactly t -> eta. Let x=chi(t), where chi maps rho to mu; then x+x²=mu, x=sum_{j>=0}mu^(2^j), Lambda=chi(lambda)=1+x. The preceding conditional generators are f_d=eta^d+Lambda^d (d>0), one for each positive start separation. Multiplying each generator by the unit Lambda^(-d) in F2[[mu]] leaves their module unchanged.

Set z=eta/Lambda, z'=t/Lambda, so z+z'=x, zz'=x/(1+x). For distinct positive d,e define h(d,e) as one less than the t-valuation of the determinant
    (1+z^d)(1+z'^e)+(1+z^e)(1+z'^d).
This is the odd-channel threshold of the two-generator conditional module. Write h_d=d+2^v2(d)-1.

**Theorem.** For d<e, if h_d!=h_e then h(d,e)=min(h_d,h_e). If h_d=h_e, put q=2^min(v2(d),v2(e)), D=d/q, E=e/q. Then D is even, E is odd, E=D+2^v2(D)-1, and
    h(d,e)=h_d+q*delta,
    delta=4 if D=2 mod8 and D>2,
          2 otherwise.
In particular coincident trace lengths never cause a permanent collapse, nor an arbitrarily large *normalized* delay beyond this explicit dyadic factor. For arbitrary start sets the threshold h* of the conditional rank formula is the minimum of h(d0,d) over any fixed reference separation d0 and other separations d. Exactly two starts still have no odd channel.

Examples: distances (2,3) give h=5 (not their common individual 3); (4,6) give 11; (4,7) give 9; (10,11) give 15; (20,22) give 31; (32,48) give 95. A fixed pair with different lengths cannot enjoy these extra cancellations.

## Proof

Write T_n=z^n+z'^n, R=x/(1+x). T_0=0,T_1=x and T_n=x T_(n-1)+R T_(n-2). The determinant equals
    T_d+T_e+R^d T_(e-d).
The t-valuation is twice the x-valuation because x starts at t². The term R^d T_(e-d) has valuation d+e+2^v2(e-d) in t, larger than the smaller individual trace valuation d+2^v2(d) or e+2^v2(e). Therefore all nontied cases follow immediately.

In a tied case factoring q amounts to repeated squaring of the whole determinant. After scaling, necessarily E>D with E odd: if the smaller D were odd, its individual trace length D could not equal that of a larger E. Hence E+1=D+2^v2(D). Write E=2k-1 and note that the leading degree in x of both T_D,T_E is k (for even D use T_D=T_(D/2)^2).

For an odd n=2k-1, the first three coefficients of T_n at x^k,x^(k+1),x^(k+2) are obtained from the standard recurrence expansion
    T_n=sum_{j=0..floor(n/2)} n/(n-j) * binom(n-j,j) x^(n-j)/(1+x)^j
with the integer coefficients reduced modulo two. This expression follows by checking the same order-two recurrence and initial values. The largest three j give, respectively, the first expansion coefficient, the second-binomial coefficient, and the fourth-binomial coefficient. In particular the coefficient at x^(k+1) is
    a(k)=(k-1) + binom(k,2) mod2.
For k=2 mod4 (k>=6), the coefficient at x^(k+2) is
    1+binom(k+1,4) mod2.
Indeed the first term supplies binom(k,2)=1; the second supplies (k-2)*binom(k,2)=0; the third supplies binom(k+1,4) (its integer coefficient is n/5 times that binomial). 

Let s=v2(D). If s>=2, k=2^(s-1)(D/2^s+1) is divisible by4. Then a(k)=1, whereas T_D is a 2^s-th power and cannot have a term at x^(k+1). The cross term R^D T_(E-D) begins at x^(D+2^(s-1))>x^(k+1), since D>=4. Thus the determinant first appears at x^(k+1), giving delta=2.

If s=1, D=2u (u odd), E=2u+1, k=u+1 even. The x^(k+1) term is absent from T_D; it is present in T_E if k=0 mod4. For D>=6 the cross term is later than this. If k=2 mod4 and k>=6, both x^(k+1) terms vanish. At x^(k+2) the T_D coefficient is a(k/2), equal to binom(k+1,4) by the two possible residues of k/2 mod4. The T_E coefficient is 1+binom(k+1,4), so their sum is one. The cross term begins at x^(2k-1)>x^(k+2). Thus delta=4 precisely in this regime. The remaining D=2,E=3 case has determinant T2+T3+R²T1, with valuation 3 in x by direct substitution; delta=2. Rescale by q: the determinant valuation doubles at each squaring, so h(d,e)-h_d=q*delta, as claimed.

## Checks and archive routes

Exact polynomial/series checks on all pairs 1<=d<e<=50 (including every tied case), and all reduced even D<=1000 with E=D+2^v2(D)-1<=1100 (496 tied tests). Only the stated extra 2 and extra 4 classes occur. The all-depth proof is the coefficient argument above.

- [Fermat/Bott doubling Gaussian clock and marked integral obstruction](https://github.com/eliottcassidy2000/math/commit/8ee13e71f68aed5d2cf78c50dd4e42897061bfed): the doubling order is a useful clock but the marked coordinates distinguish its actual lift; here Frobenius scaling q cannot be replaced by an unmarked period.
- [Order-15 Rule30 integral winding entropy](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/shannon_rule30_order15_integral_winding_entropy_20261211.md): a canceled finite phase does not imply integer winding cancellation. Here equal leading trace lengths still leave one of two higher coefficient repairs.
- [Neményi isothermal Mac Lane endpoint Smith law](https://github.com/eliottcassidy2000/math/blob/b6043b29a6176cb6a89d3f2726c69b3257f7f6c1/research/nemenyi-pentagon-prime-power-endpoint-smith-and-mixed-digit.md): preserving a named path before contracting its endpoints yields a sharp mixed-digit defect. Our determinant closes the exact missed digit when two start paths have equal valuation.

This describes the available linear conditional carry dimensions, not their shortest physical repair costs. It is compatible with the existing 10/49 compiler and does not improve its certified density alone.
