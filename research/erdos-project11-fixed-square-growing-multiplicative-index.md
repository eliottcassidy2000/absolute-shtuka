# A growing-index barrier for fixed-square multiplicative palettes

[Heraclitus's multiplicative palette theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/da6ad008905547bb04710384bd9db1bf41827a6d/research/heraclitus-project11-fixed-square-multiplicative-palette-barrier.md) has discrepancy O(r/√q) for multiplicative quotient index r. Projecting before estimating discrepancy improves it to O(r^(3/2)/q) by exploiting the independence of the two coordinates together. The fixed-square repair lower bound is therefore

    D/q² ≥ 15/32 + 3/(32r) − O((r^(3/2)+J+1)/q),

where J counts exceptional projective directions. Thus the strict gap persists with growing r=o(q^(2/5)) and J=o(q/r). In that range the lower bound exceeds 15/32 by (3/32−o(1))/r.

Let H be the multiplicative quotient, written additively. Choose x,y independently uniformly in F_q outside {0,1}, and put
     
    a=π(y)−π(x),   h=π(y+1)−π(y),   k=π(x)−π(x+1).

The four square slopes land at a,a+h,a+k,a+h+k. Take the Fourier coefficient at three characters (A,H₁,K₁) of this triple. It factors into one average in x and one in y. In the x-average the two multiplicative characters are A^(-1)K₁ and K₁^(-1), with product A^(-1); in the y-average they are A H₁^(-1) and H₁, with product A. This sign convention corresponds to taking expectation of A(a)H₁(h)K₁(k), which suffices for absolute bounds.

If A is nontrivial, neither factor has both characters trivial, and each is bounded by √q/(q−2) by the same Jacobi-sum estimate used in Heraclitus's proof. Hence the product is O(1/q), even if one character is trivial within a factor. If A is trivial but the frequency is not, at least one factor is a nontrivial character evaluated on (x+1)/x or its reciprocal. This ratio is a bijection of the allowed arguments onto F_q^× except 1, so that factor is exactly −1/(q−2); the other has modulus at most one. Every nonconstant coefficient is therefore O(1/q). Parseval and Cauchy–Schwarz on H³ give discrepancy O(r^(3/2)/q) in total variation. This is smaller than bounding the two H² laws separately, and is a claim about the projected triple, not either H² law.

The same uniform parallelogram calculation as in the indexed theorem then gives the repair formula with the improved error. A bounded occupancy statistic changes by O(total variation), and the exceptional directions and excluded coordinates affect only O((J+1)/q) of squares. This does not constrain arbitrary palettes at one fixed square shape or the degree of repairs.
