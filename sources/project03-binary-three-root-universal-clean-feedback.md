# Every odd binary triple has a six-read clean feedback strategy

Let x₁,x₂,x₃ be distinct odd 2-adic roots known to the observer, and y_n=Σ aᵢ xᵢ^n. Put D=max_i Σ_(j≠i) v₂(xᵢ−xⱼ), the clean loss. Recover a mod 2^t from reads mod Q=2^(t+D) at distinct nonnegative times. With at most one arbitrary wrong reply and h flagged erasures, the exact **universal** adaptive budget is

    6 + h.

The upper bound holds for each root list, without extra precision. With no erasures the smallest universal maximum time is also **six**: six reads are chosen from times 0 through 6. The universal lower bound uses (1,3,5); the theorem does not say every known list individually requires six. The argument extends [the explicit (1,3,5) pilot and its minimax obstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a6d4fa810ad3a36826fe4919447f796be5e07367/sources/project03-binary-135-clean-feedback-six-reads.md). The [full fixed-bank frontier](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0b860f60d041cc88a7014ca6463d7f42d3e67b5d/sources/littlewood-project03-binary-three-root-all-precision-and-noise.md) is a different optimization.

## Flagged erasures and the first four slots

Whenever an erasure is reported, repeat the same evaluation at a fresh time congruent modulo Q. Odd roots raised to the Qth power equal 1 modulo Q, so these are exact physical repeats. Thus it suffices to count six nonerased reads; at most h additional reads occur.

Take times 0,1,2,3. For elementary symmetric functions S,T,P of the roots the check row is

    h₀,h₁,h₂,h₃ = −P,T,−S,1.

All entries are odd. If the syndrome is zero then no reply changed and the clean inverse works. If the negative syndrome is s≠0, a candidate for culprit j is the reported vector plus (s/hⱼ)eⱼ. The unique possible wrong reply has now been spent, so all further nonerased reads are exact.

## All four correction signatures over mod 4

If Q/gcd(Q,s) is at least four, read times 4 and 5. Express these via the first three values on the recurrence y_(n+3)=S y_(n+2)−T y_(n+1)+P y_n. For each of these rows multiply its j-th coefficient by hⱼ⁻¹ mod 4 (equal to hⱼ mod 4), and append zero for suspect 3. There are just four unordered root residue triples; the two signatures are as follows:

    roots mod 4    time 4       time 5
    1,1,1          1,0,2,0      2,3,2,0
    1,1,3          3,0,2,0      2,3,2,0
    1,3,3          1,0,2,0      2,3,2,0
    3,3,3          3,0,2,0      2,3,2,0

The four columns are distinct as pairs. These are unit-normalized changes from the common baseline, modulo four after division by s. Division is performed in the quotient of size Q/gcd(Q,s), so reduction mod 4 is legitimate. The true state and hence the coefficient target are uniquely identified.

## When only the top bit moved

Otherwise s=Q/2. Read times **4 and 6**, using their baseline predictions from the reported first three values. The recurrence ring modulo 2 is F₂[X]/((X−1)^3), with X⁴=1. Thus the time-4 recurrence row reduces to the time-0 row, and the time-6 row reduces to the time-2 row. A top-bit correction sees only these reductions, so the two new reads detect suspects 0 and 2 respectively. If neither is detected, the two candidate states differ by (0,Q/2,0,Q/2) in their first four values. Their first three values therefore differ only in the middle coordinate. The clean inverse has row i given by the coefficients in ascending powers of the Lagrange polynomial

    (X−xⱼ)(X−xₖ)/[(xᵢ−xⱼ)(xᵢ−xₖ)].

The middle coefficient is at least 1−D in valuation, since xⱼ+xₖ is even. Multiplying by Q/2 therefore has valuation at least t. So the two candidate states have the same coefficient target. If one of the states is impossible, there is even less ambiguity. This last step is why one cannot substitute full initial-state recovery for coefficient recovery.

## Optimality over all odd triples

Erase the first h queries. The remaining protocol must still tolerate one wrong reply. The linked finite minimax obstruction for roots (1,3,5) excludes five further reads, even with fresh congruent times and even when only the first target bit is needed. Its scaling covers every t. This proves the matching universal lower bound. For the maximum time, any protocol confined to 0 through 5 would yield a successful fixed bank on those six times: read them all in advance and simulate whichever adaptive path their reports dictate. But roots (1,3,5) already require seven fixed reads at clean precision, so no such protocol works. Together with the explicit 0–6 strategy, this proves the sharp horizon (for h=0). An independent [unrestricted-time six-read proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ee3369678764bcbff3ca569fc5c4092121192afd/sources/project03-binary-three-root-adaptive-six-with-one-error.md) uses a final fresh repeat; the height bound above avoids that repeat when nothing is erased.

The [permanent-phase extra-digit witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/218bf83a86a25ec378eb029befb5a52ac5349bc5/sources/project03-geometric-cluster-exact-extra-digit-witness.md) emphasizes tracking time lifts because they can expose additional directions. Here we deliberately use exact lifts for the narrow syndrome, and different recurrence rows for the wider syndrome. No inference about an adaptive Lean verifier follows.
