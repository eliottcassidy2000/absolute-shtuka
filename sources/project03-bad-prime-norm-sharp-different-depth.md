# The Project 03 norm ladder recovers the different at a sharp finite depth

The [original Project 03 proof](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M34878.lean#L11-L47) bounds the norms of the squarefree ideal factors of a positive rational integer. The [residue-field and nilpotent-length reconstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/824dea2c5c0e2a93ece420c2d1e2c6d1b6405ca2/sources/heraclitus_project03_bad_prime_norm_to_ramification_length_ladder.md) recovers the mixed profile (e,f), but not the different. The next observation is finite and intrinsic: at a factor of ramification index e, **depth m=1+v_p(e) suffices, and is uniformly sharp when p divides e**.

Let A be the integers of a finite local extension of Q_p, with uniformizer π, residue degree f, and v_A(π)=1. Over the integers U of the maximal unramified subextension, write A=U[π] with Eisenstein minimal polynomial g. The map U/Z_p is étale, so
$$
\Omega_{A/\mathbb Z_p}\cong A/(g'(\pi)).
$$
Put d=v_A(g'(π)), the different exponent. Cotangent formation commutes with base change to Z/p^m. Thus the Jordan length of the differential module over the local factor of A/p^m is exactly min(d,em). Its length as a Z/p^m module is f times this; equivalently count nonzero successive maximal-ideal layers after the existing residue-field split. Recover e and f from the same ring factor, so the extra reading belongs to the *same joint label* rather than another pooled sum.

In the derivative g'(π), different monomials have valuations distinct modulo e: the i-th term has residue i−1. So the smallest valuation cannot cancel, and the leading term gives d≤e v_p(e)+e−1. This lies strictly below e(v_p(e)+1), proving the uniform depth. For a product of completions, one depth 1+max v_p(e) works for every factor, and sum f·d gives the rational-prime discriminant exponent.

For sharpness, let v=v_p(e)≥1. The Eisenstein polynomials X^e−p and X^e+p^v X−p define identical integral Z/p^v-algebras, but their different exponents are ev+e−1 and ev, by the same valuation test. The example works at any prescribed residue degree by taking the coefficients over the unramified f-extension. So no probe whatsoever of the depth-v algebra can distinguish those differents.

This does not reconstruct the full p-adic object. For instance Z₂[√2] and Z₂[√10] have the same (e,f,d)=(2,1,3) and the same rings modulo 8. Modulo 16 they already differ: a root of X²−10 that generates the ring Z/16[π]/(π²−2) would be a+bπ with b odd (reduce modulo 2), and the π coefficient gives 2ab≡0 mod16, hence 8|a. But a²+2b²≡2 mod16, never 10. The actual quadratic fields are different since 5 is not a Q₂-square. Thus a finite depth can be optimal for the different while still forgetting the field. This is a reconstruction of an adjacent local sector, not a Frobenius lift or a proof of the source height theorem.
