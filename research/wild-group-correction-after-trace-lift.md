# Wild finite-group correction above the precision-loss threshold

This extends the [prime-to-p group lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/23790d2a7b72788fa9e679d6ec88fbfffcef33ca/notes/ramified-trace-lift-preserves-prime-to-p-group-relations.md).
It does not give a wild correction at the tame depth and does not assert
that the source's paired labels supply any particular group table.

Let \(\mathcal O_L\) be a complete discrete valuation ring as in the
ramified trace lift, \(F\) the fixed exact cyclic semilinear arm and
\(\chi:H\to\mathcal O_L^\times\) the prescribed norm-one scalar character
of a finite group \(H\). Suppose trace averaging has produced invertible
integral arms \(A_g\), with exact
\(FA_gF^{-1}=\chi(g)A_g\), and a representation modulo \(\pi^n\).
Set \(v=v_L(|H|)\). If **\(n>2v\)**, there is an exact representation
with the same scalar comparisons, retaining the input arms modulo
\(\pi^{n-v}\) after the trace step.

Proof. Put
\[
 E(g,h)=A_gA_hA_{gh}^{-1}-I,\qquad C(g)=|H|^{-1}\sum_k E(g,k).
\]
All \(E(g,h)\) are fixed under conjugation by \(F\) because \(\chi\)
is multiplicative, hence so are the corrections \(C(g)\).
The exact associativity identity is
\[
 (I+E(g,h))(I+E(gh,k))
   =(I+\operatorname{Ad}(A_g)E(h,k))(I+E(g,hk)).
\]
Dropping products incurs an error in \(\pi^{2n}\).
Average over \(k\); translation \(k\mapsto hk\) is a permutation, and
division loses \(v\) digits. This gives
\[
 E(g,h)=C(g)+\operatorname{Ad}(A_g)C(h)-C(gh)
                    \pmod{\pi^{2n-v}}.
\]
Now \(C(g)\in\pi^{n-v}\). Replace \(A_g\) with \((I-C(g))A_g\);
these are invertible integral and preserve their exact scalar comparisons.
Linearizing the resulting product defect costs at worst \(\pi^{2(n-v)}\),
so the new precision is \(n'\ge2(n-v)\).
Iterating yields \(n_j\ge2v+2^j(n-2v)\) and a convergent sequence, with
first move at precision \(n-v\). Its limit satisfies every group relation.

If determinant one was marked at the original precision, the resulting
determinant lies in \(1+\pi^{n-v}\) and is a root of unity. If \(p\mid|H|\),
then \(v\ge v_L(p)\), so \(n-v>v\ge v_L(p)/(p-1)\); the logarithm's
injectivity in that disk forces determinant one. If \(p\nmid|H|\), the
determinant order is prime to \(p\), for which reduction of units is
already injective on that torsion. Thus under the stated sufficient
threshold the full group correction retains a determinant-one mark
without another scalar adjustment.

With the initial different charge \(\ell=\delta-e+1\), sufficient
starting precision is \(k>\ell+2v_L(|H|)\), retaining
\(k-\ell-v_L(|H|)\) digits. This is a sufficient threshold in the fixed
marked chart, not a sharpness assertion. Its characteristic feature
is quantifying a wild correction of a *whole table* rather than
correcting individual orders with no guarantee of commutation.
