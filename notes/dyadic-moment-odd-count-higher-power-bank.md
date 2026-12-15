# Higher even powers give a single odd-count register with sharp size

Let m range through a nonempty finite collection of even integers ≥4. Write L_m=2^(v₂(m)+2) and L=max L_m. Besides the exact first three 2-adic moments Z,W,U, prescribe the m-th power sums modulo L_m. Then the sharp uniform number of slots is **L+1** for all compatible data. Compatibility means common parity for Z,W,U, and that all prescribed higher moments are reductions of a single class K mod L satisfying
```
 K ≡ W−2(Z−U) (mod 8).
```
In particular fourth powers mod 16 give a sharp **17**. Multiple higher even power reads at these precisions do not accumulate: only the strongest count precision matters.

For each even input x, x^m≡0 mod L_m since m≥v₂(m)+2. For odd x, x²≡1 mod 8; subsequent squarings give x^m≡1 mod L_m. So every higher read is a reduction of the actual count k of odd inputs. The compatibility is necessary, and at L+1 choose k in 1,…,L representing K. The [prescribed-count six-slot theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f4942df88d9473320c3d34e0c325f6ec77d43d5b/notes/dyadic-mixed-moment-six-slot-threshold.md) realizes the first three moments with exactly this count. All the higher reads then follow without another lifted coordinate.

Sharpness holds even without requiring mixed parity. Take (Z,W,U)=(0,4,2) and K=0. For N≤L, k is either zero or, only at N=L, all L entries. All even forces U≡0 mod 8. All odd forces W≡L≡0 mod 8. Neither gives the chosen target. This extends the [nine-slot obstruction](https://github.com/eliottcassidy2000/math/blob/55ba85fccd430ac764d26f21f095f0fbc520c313/research/ramanujan_roth_eight_slip_mixed_moments_table_free_lift_20261215.md) to the extra low-precision higher reads.

These are fixed dyadic precision statements about normalized ordinary slips. They neither lift a full fourth moment to arbitrary precision nor add a slip or a source-admissible read in the released effective Roth construction.
