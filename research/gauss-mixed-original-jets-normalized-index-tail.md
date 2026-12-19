# Original mixed precision gives a finite mixture of normalized Smith tails

December 19, 2026. [Weil's index law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0c4620b0c4705599effd1b0531519415b240b618/research/weil-fixed-smith-jet-exact-higher-index-tail.md) assumes that all digits of the normalized matrix above a given jet are independent Haar. Here is an exact way to obtain that hypothesis from arbitrary prescribed precisions on the *original* compatible entries, even when the normalized residue write mask is nonnested.

Let a_j be a source exponent, c_i a target exponent, s_ij the depth to which original U_ij is marked, and Q_ij=π^(a_j−c_i)U_ij the normalized entry. Include at least a residue digit if invertibility of a source is being imposed by a specified residue frame. After containment, original additive Haar on the consistent entry cosets yields independent additive Haar on normalized entry cosets of depths
```
h_ij=max(0,s_ij+a_j−c_i).
```
Indeed when c_i>a_j, containment first requires U_ij to be divisible by π^(c_i−a_j). Division consumes precisely those digits, and incompatible pins simply give the empty space. When a_j≥c_i, multiplication prepends a_j−c_i zeros. Every normalized digit beyond H=max_ij h_ij is therefore free and independent, **conditional on the full normalized jet through H**. In an original model with prescribed residue frame invertibility nothing else survives that conditioning.

Assume an n×m normalized bank with m≥n; take H≥1, enlarging the displayed maximum if necessary. Enumerate the allowed normalized jets mod π^H with their natural uniform weights. For any jet J record only its Smith exponents below H, their number r_J, the unresolved count k_J=n−r_J, and the shift μ_J=sum of the recorded exponents + H k_J. Put u=m−n+1. By the normalized-jet law the total length generating function is the exact finite mixture
```
E[t^length] = E_J [ t^μ_J Π_(j=u)^(u+k_J−1) (1−q^(−j))/(1−t q^(−j)) ].
```
If frames are themselves randomized under some different measure, use the corresponding jet weights instead. This shows which information can safely be discarded after preprocessing: the detailed marks matter only through the joint histogram of (k_J,μ_J). A rank at depth one in general does not suffice.

## Tail and a sharp bounded/unbounded distinction

If k_J is always zero, length is bounded. Otherwise it has an unbounded tail with exact leading constant
```
P(length≥N) ∼ q^(−uN) ·
 E_J [1_(k_J>0) q^(u μ_J) Π_(i=1)^(k_J−1) (1−q^(−u−i))/(1−q^(−i))].
```
For proof, write the tail after a fixed unsettled jet as that of G_u plus an independent sum S of the faster geometric variables. The leading constant is q^(u μ_J)E[q^(u S)]; indeed the contribution where S≥N−μ_J is o(q^(−uN)), and the truncated moment converges to the displayed positive product. Sum over the finite jet list. Thus the exponent remembers only the rectangular surplus, but the leading constant retains the mixed precision. Equivalently, beyond the finitely many shifts the exact law is a linear combination of q^(−jN), with j between u and u+max k_J−1, by partial fractions with distinct simple poles. This is a finite-cutoff computation followed by an all-depth result.

Example: a one-row two-column bank has Q=(πU,V), with U a uniform unit and V Haar conditioned to be 0 mod π. At H=2 the unit first coordinate has exponent exactly 1, so all jets have k_J=0 and length is deterministically 1. In contrast if U is merely conditioned to be 0 mod π, then both coordinates may vanish through H=2 and the tail ratio is q^−2. The two models have the same normalized residue rank zero. The constraints here concern normalized one-row entries, not a requirement that each scalar be an invertible standalone frame.

This is ordinary local arithmetic. Genuine Frobenius conditions could couple every digit and do not meet the product Haar hypothesis without a separate proof.
