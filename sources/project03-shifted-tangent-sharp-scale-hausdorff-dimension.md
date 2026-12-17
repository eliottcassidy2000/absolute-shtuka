# Exact Hausdorff dimension of the offsets supporting near-sharp tangent runs

This extends the [category–measure split](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f50be3e3129e670e6b03d4381349f06a754ff4c8/sources/hardy-project03-shifted-tangent-category-measure.md). Let q_j be an increasing subsequence of convergent denominators of the irrational alpha, of one fixed principal step sign. Put c_j = q_j ||q_j alpha|| and assume c_j -> 0. Let n h(n) -> tau > 0. For the favorable sign, accept time n at offset beta when the signed principal representative of n alpha - beta is in (0,h(n)). Fix 0 < a < 2 sqrt(tau) and L_j = floor(a / sqrt(c_j)). Let E consist of the offsets supporting an accepted progression of L_j terms of step q_j infinitely often, with all terms in a fixed sufficiently late tail. Then

    dim_H E = 1 / (1 + lambda),
    lambda = liminf_j log L_j / log q_j,

with 1/(1+infinity) interpreted as zero. In particular the residual null set in the sparse version of the category–measure result can have full dimension when lambda=0, or dimension zero when lambda=infinity. No classification of the Lean rotation is implicit.

**Upper bound.** Write q=q_j, e=||q alpha||, L=L_j. In the tail all signed reps are in (0,1/4) and h(n)<=K/n. Successive reps have difference exactly -e. From the ends, (L-1)e<K/n. Group starting times n by n mod q. For a given residue the last accepted time differs from its base position on the circle by at most (n/q)e < K/((L-1)q); its permitted offset is within a further K/((L-1)q) of that endpoint. Hence E is a limsup of covers of q intervals of radius O(1/(qL)) at each scale. If t>1/(1+lambda), some delta>0 gives q(qL)^(-t)<=q^(-delta) eventually. Convergent denominators grow at least exponentially in their original index, so the Hausdorff-Cantelli sum converges. The same proof applies for every t>0 when lambda is infinite.

**Lower bound.** For each n=q,...,2q-1 place a center beta where the starting signed rep is (1+eta)Le, with fixed sufficiently small eta>0. Moving the offset by at most eta Le/2 keeps every rep positive. If k=0,...,L-1 then its rep times its time is at most

    c_j(2+k)((1+3eta/2)L-k)
      <= c_j [L^2/4 + 3eta L^2/2 + O_eta(L)].

Choose eta so a^2(1/4+3eta/2)<tau. Uniformly for all these times the admissibility inequality is strict for large j. Thus each center has a ball of radius eta Le/2, comparable to 1/(qL), wholly in the successful set at scale j; c_j L^2 -> a^2. A convergent numerator p is coprime to q. The q centers, after subtracting one common translate, are within e<=1/q of the regular grid r p/q: write n=q+r and bound the error r|alpha-p/q| by e. Their covering radius is at most 2/q.

For finite lambda and 0<t<1/(1+lambda), infinitely many j have t(1+log L/log q)<1-delta for some delta>0. Replacing each radius by its t-th power at those j covers the entire circle at every sufficiently large selected scale. The one-dimensional [Beresnevich–Velani Mass Transference Principle](https://annals.math.princeton.edu/2006/164-3/p06), applied in circle charts, implies the original limsup has dimension at least t. Let t rise to the claimed value. At lambda=infinity the upper bound and nonempty residual construction already give dimension zero.

The sharp constant alone cannot distinguish weakly unbounded partial quotients from power-sized partial quotients. The dimension does: if the selected denominators have c_j=q_j^{-gamma+o(1)}, the dimension is 2/(2+gamma). One geometric way to read the result is that the successful offsets occupy one thin interval per denominator cell, with the *same* subcell radius as in the grouping upper bound.