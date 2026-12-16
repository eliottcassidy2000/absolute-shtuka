# One reserve prime: a tame clock can erase a principal digit at another place

This concerns the [fixed two-anchor integral sector](https://github.com/eliottcassidy2000/absolute-shtuka/blob/85dcdd5878734433c314d49f401aeee5ff5e470c/sources/two-anchor-integral-gluing-allowed-bad-primes.md) of the [released three-mark genus-zero construction](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-02/src/P/M42001.lean#L12-L82). Allow one bad prime q, and assume the marked modulus M=DN is odd and coprime to q. Write its factors as p_i^m_i. The target multiplier τ must be principal at each p_i since it is 1 mod D.

At place i write the order of q as T_i p_i^a_i, where T_i divides p_i−1. Put b_i=max_j v_{p_i}(T_j). **The attainable principal multipliers are exactly the product of the unique local subgroups of orders p_i^max(0,a_i−b_i).** Isolated local tests give the potentially larger p_i^a_i.

The exponent of q has to be a multiple of T=lcm(T_i) to kill the tame projections. The local order of q^T is p_i^max(0,a_i−b_i). Those orders are pairwise coprime, so a further common exponent can select every combination of the remaining local values. A common minus sign cannot enlarge the attainable principal set: if q^e=−τ, raise to an even power congruent to one modulo the odd order of τ. This gives τ. A sign or inverse can still reduce the least determinant exponent, as in the parent note.

There is a directed comparison graph on the marked primes: j→i carries v_{p_i}(T_j) when nonzero. Every arrow goes from a larger prime to a smaller one, and the strongest incoming arrow determines the loss. In particular the largest marked prime cannot lose a principal digit this way. The graph retains the distinction between a successful local comparison and their common-exponent lift.

## At 3 and 7

Set D=N=21 and τ=22 modulo 441. With q=2 the local orders mod 9 and 49 are 6 and 21. The target is 2² mod 9 and 2⁹ mod 49, so both local tests pass. But at 7 the tame order 3 requires exponent 0 mod 3, while at 3 the target requires exponent 2 mod 3. There is no common lift with 2 as the only reserve prime.

With q=13 the local orders are 3 and 14; no tame arrow reaches 3. Now 13^16≡22 mod 441. The order mod 441 is 42, and −1 is not in the subgroup modulo 9, so the least absolute signed exponent is exactly 16. The minimal determinant and height for this one-prime reserve are 13^16. The marked data are unchanged.

This is an exact gluing theorem in the rational two-anchor sector, not the full absolute-shtuka gluing theorem.
