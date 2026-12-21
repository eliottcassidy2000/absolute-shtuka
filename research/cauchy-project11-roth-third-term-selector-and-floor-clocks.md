# The reduced Roth cutoff: exact third-order selector cost

Refine [Weil's two-term source-expression asymptotic](https://github.com/eliottcassidy2000/absolute-shtuka/blob/05630a752065b10b45bc12604f8e5d99ba1a04ac/research/weil-project11-roth-prime-branch-sharp-growth-and-floor-oscillation.md) using the [reduced direct-prime branch](https://github.com/eliottcassidy2000/absolute-shtuka/blob/92aadbc93fbf94ffc0416eb67e9f3c1da4291727/research/heraclitus-project11-roth-public-prime-branch-log-degree-cutoff.md). This is the paper-level exact composed arithmetic expression with e=34nT. It is not a Lean rebuild, a new prime estimate, or a lower bound on the best effective Roth cutoff.

All logs are base 2. Set l=log n, T=12(t+1), λ=log 1260, U=floor(l+λ)+1, θ={sqrt U}, φ={l}, ψ={l+λ}, and W=90,820,800,000. Then uniformly over the outer inputs, as n grows,

    (log C_reduced)/(W n³)
       = l² + (3−2θ) l^(3/2)
         + [λ+3−φ−ψ+(3−2θ)²/4] l
         + 728(l+log T) + O(sqrt l).

Consequently the selector is invisible in the leading l² term and first floor oscillation, but it is not invisible at the next order. At fixed accuracy t, the third normalized coefficient (subtract the first two terms and divide by l) has all subsequential limits in the closed interval

    [729.25 + λ + {λ}, 733.25 + λ − {λ}].

Both endpoints occur as limits. The formula here uses 0<{λ}<1/2, true because 1024<1260<1024√2.

## Two independent lower-order contributions from the witness

The reduced selector defines e=34nT, K=(d−1)(n+2)(e+1), h=(e+2n+2)^(4n−2)+K+4n and k=max((2d)^3,6h+e+8(d+2)). The first term of h dominates uniformly: log d=O(n), T≤n and log(e+2n+2)=l+log T+O(1). Thus

    log k=4n(l+log T)+O(n),    log X=32n(l+log T)+O(n).

The exact prime definition in the direct-branch note has log D=210(floor(l)+2)n²S+210n·80 log X+O(n l), where S=(2 floor(sqrt U)+3)². Divide by 840 n². The contribution from X alone is 640(l+log T)+O(1). In the next stage m=(R+1)D², log R=(4620n+40)log X. Divide log m by 1680n²: this adds 88(l+log T)+O(1). In particular dropping R because its order is below the two main terms would miss 88 at the third scale. The outer exponent 530(85n+94), its multiplicative 600, and the final squaring give W; their offsets change the normalized expression by O(l²/n). The independent n² and wrapper terms contribute O(1) or less after normalization.

## The floor term and the limit interval

Write c=λ+1−ψ, b=3−2θ. Then U=l+c, and
     
    S=4l+4b sqrt(l)+4c+b²+O(l^(−1/2)).
     
Multiplying by (floor(l)+2)/4=(l+2−φ)/4 gives the displayed third-order term from D. This also gives the uniform error O(sqrt l) after retaining the l coefficient.

For fixed t the admissible n form an arithmetic progression of fixed spacing as floor(log d) increases. For every sufficiently large integer U we can approximate any chosen ψ in (0,1) to error tending to zero: the equation l=U−1−λ+ψ puts n in an exponentially long shell of relative width bounded away from zero. In particular, for any sequence of U with θ approaching a desired value in [0,1], we can simultaneously choose ψ approaching any interior value on either side of {λ}. The limits at a boundary follow by a diagonal choice. Thus b²/4 can vary independently over [1/4,9/4]. Since φ={ψ−{λ}}, the possible limits of φ+ψ are exactly [{λ},2−{λ}], combining the two pieces on either side of the jump. Substitution proves the full interval. For fixed t the term 728 log T is bounded and disappears in this normalization.

This isolates the fixed arithmetic wrapper and the two witness-cost entries. It should not be interpreted as an oscillation in the selected primes themselves.
