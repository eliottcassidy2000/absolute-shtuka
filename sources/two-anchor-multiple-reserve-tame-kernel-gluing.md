# Several reserve primes: tame-kernel gluing and the first jointly cheap example

This extends the [single-reserve directed-clock theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b206caa583f3a84ff4a5ce3c340258398883c69b/sources/two-anchor-one-prime-tame-clock-synchronization.md) for a fixed rational pair in the [released three-mark chart](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-02/src/P/M42001.lean#L12-L82). Work with odd marked modulus M=DN, and reserve primes q_1,...,q_k outside M. The target is principal at every marked prime. The result concerns exact simultaneous congruence, not the unrestricted shtuka problem.

Fix a marked prime p^m || M. In the p-primary component of (Z/M)^× there is one principal cyclic slot of length p^(m−1) at p. Every other slot comes from a larger marked prime l with p|l−1; its size is p^v_p(l−1), and it is tame there. Choose cyclic generators and write reserve-prime logs as columns. Let C_p be the row of principal logs at p; let B_p be the other rows, each with its own p-power modulus. Define the full-rank exponent lattice
\[
\Lambda_p=\{e\in\mathbb Z^k:B_pe=0\text{ in the indicated row moduli}\}.
\]
If the columns of L_p are any integral basis of Λ_p, the reachable principal subgroup at p has coordinate ideal
\[
\left(\gcd\big(p^{m-1},\ \text{entries of }C_p L_p\big)\right)
\quad\text{mod }p^{m-1}.
\]
These subgroups multiply independently across all marked primes. Thus the exact one-reserve maximum can become a multi-column kernel cancellation, not simply the largest coverage attained by one reserve prime at a time.

**Proof.** The p-component of every tame row must be zero. Once it is zero, the possible principal coordinates at p are the image of C_p on Λ_p, precisely the displayed gcd ideal. Conversely choose one exponent vector for each marked p satisfying those rows and effecting the desired principal coordinate. Multiply it by an integer that is 1 modulo the exponent of the p-primary component of the total unit group and 0 modulo the exponent of every other primary component. Such integers exist by CRT. The sum of the isolated exponent vectors realizes all chosen principal data without any tame component anywhere. A common minus sign cannot enlarge the image, since the targets have odd order.

When p^2 is the marked modulus at p and every incoming tame row has just one p-digit, the test works over F_p: the principal digit is fully reachable iff adding C_p raises the row rank of B_p. This gives the precise role of several reserves. It is their jointly named columns, not their individual orders, that control which digit survives.

## Example: neither 2 nor 5 separately, but together determinant 20

For D=N=21 let τ=22 mod 441. Both q=2 and q=5 individually generate nontrivial principal components at 3 and 7, but each has tame order divisible by 3 at 7. Thus neither alone can realize the target principal digit at 3. With both reserves allowed, the one-digit obstruction at 3 is a row-rank test. Orient the principal generator at 3 as 4 mod 9 and the tame 3-generator at 7 as 2 mod 7. The 3-primary projections of q=2,5 in the respective slots have coordinate rows (2,1) and (1,1). They are independent over F_3. For example, the projections at 3 are 7,4 (multiply a residue by its sign to make it 1 mod 3); at 7 the projections are 2,2 (multiply 5 by −1). The 7-digit has no incoming row in this marked set.

Indeed a common exact primitive frame is (a,c,d)=(-1,-1,20), with a=d+21c and a/d≡22 mod 441. Its determinant 20 is globally minimal: every nontrivial compatible frame has c≠0, so |a−d|≥21 and |ad|≥|a|+d−1≥20. The same reserve also has minimum height 20. Below that, the only 2,5-smooth pairs with sum at least 21 either do not differ by a multiple of 21 with opposite signs or have absolute values 5 and 16; the latter are rejected by d≡−1 mod 21 when c=−1. This recovers the earlier target without the far larger determinant 13^16 of the illustrated single reserve.
