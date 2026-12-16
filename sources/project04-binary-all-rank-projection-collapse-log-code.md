# All-rank binary trace collapse by projecting directly to the plane

The [rank-five and rank-six short-stripe filters](https://github.com/eliottcassidy2000/absolute-shtuka/blob/638a499ae97e2a1184c496f80dc345a946aba342/sources/project04-binary-frobenius-tangent-general-rank-ledger.md) can be strengthened substantially: at their first several affine degrees, the numerator is already in the **single-Frobenius logarithmic branch**, not just a higher-rank Frobenius tangent branch. The exact rank-four [affine threshold 31](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a8adad4b9c59e6d93f5ccf708334cc5c8f074c09/sources/project04-binary-four-trace-exact-affine-degree-31.md) and [projective threshold 29](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cded0a5df608c145e7638bc87e8df257ee430bfd/sources/project04-binary-four-trace-exact-projective-degree-29.md) use that branch constructively. This result reduces higher-rank searches, but does not close their brackets.

## One projection to three coordinates, charged at the same marked places

Let \(V\) be a primitive binary polynomial vector of size \(d\ge4\), coefficient degree \(D\), realizing all \(2^d-1\) binary directions on the affine parameter line. Choose one marked finite place per direction, all distinct. Let \(S\) be their total degree. For every triple of coordinate positions project to those three coordinates; its binary center is the \((d-3)\)-dimensional vector subspace on the other positions. In projective terms the center contains \(2^{d-3}-1\) binary targets. Let \(w\) be the total degree of the chosen original places whose directions lie in that center.

Cancel the actual common factor of the projected coordinates. The primitive planar polynomial triple has degree \(D'\le D-w\), since all \(w\) named degrees in the center divide its original three coordinates simultaneously. Every other chosen place survives with binary image in the projection and is still a **distinct actual place**. Their total degree is \(S-w\). The [three-row Frobenius tangent determinant](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6bab4dc45a4ed0ccf0cec63890ddb378bce207be/sources/project04-ternary-exact-degree-twelve-frobenius-dual-certificate.md), evaluated here in characteristic two, has order at least two at every binary-direction place. Its homogeneous degree is \(4D'-2\). At infinity the primitive polynomial map again has a binary direction, so its affine determinant degree is at most \(4D'-4\). Consequently if
\[
S+w>2D-2
\]
the projected determinant vanishes identically. Multiplying the planar triple by a rational scalar only multiplies that determinant by a nonzero rational scalar (the extra derivative row is repeated), so the corresponding coordinate minor of \((V,V^{[2]},V')\) vanishes.

Let \(s_d\) be the cheapest total degree of \(2^d-1\) distinct finite irreducibles over \(\mathbf F_2\), and \(c_d\) the cheapest total degree of \(2^{d-3}-1\) such factors. Whenever \(s_d+c_d>2D-2\), **all** of these three-coordinate minors vanish, without any assumption on how the places were assigned to directions. Therefore \(V'\in\operatorname{span}(V,V^{[2]})\). For the projective version replace the two cheapest-place budgets by projective ones and the threshold by \(2D-1\); infinity must not be charged a second time.

| rank | cheapest affine marked degree \(s_d\) | minimum center degree \(c_d\) | collapse guaranteed through \(D\) |
| --- | ---: | ---: | ---: |
| 4 | 58 | 1 | 30 |
| 5 | 162 | 4 | 83 |
| 6 | 408 | 18 | 213 |

The more refined rank-four center-span argument gains the affine rung 31 as well. No such refinement is needed for the new rank-five and rank-six entries.

## Consequence: one orbit-code search rather than a large dual-polynomial scan

At the displayed degrees with all targets, \(\beta\ne0\) in \(V'=\alpha V+\beta V^{[2]}\): otherwise the primitive entries are squares and halving the degree preserves all rational directions, contradicting the elementary marked-divisor lower bound. The [labeled logarithmic reconstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d11de6a71ada700379f817a36b14d788752f7a92/sources/project04-binary-first-rungs-projection-tangent-collapse.md) now applies to **all** these ranks. At a finite active place \(f\), keep the binary target label \(x_f\). Then \(V\) is the primitive vector obtained from \(\sum_f x_f\,df/f\). Its raw numerator gcd is a square; its total pole degree \(E\) has parity \(D\). The infinity residue is the binary sum of labels weighted by the parities of the finite place degrees.

The same construction gives a dimension-\(d\) binary residue code of geometric length \(E\): each active geometric slot carries its target vector as a generator column, constant on Frobenius orbits. Each nonzero projected logarithmic form has at least \(E-D\) simple poles, an even number. Since every nonzero column is used by half the binary rows,
\[
(2^d-1)(E-D)\le 2^{d-1}E.
\]
At an active place of degree \(m\), the \(2^{d-1}-1\) vanishing projections all have **odd**, hence paired-step, orders. Their weighted contribution to the total degree bill is at least
\[
m\!\left((2^{d-1}-1)+2\sum_{j\ge1}(2^{\max(0,d-1-jm)}-1)\right).
\]
At an inactive chosen place add \(m(2^{d-1}-1)\), since the orders there all start in even parity. These tests price the same physical places, not separate degree budgets on independently chosen projections. After any finite list of supports survives, the [binary orbit-syndrome rank test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d427127c9ff769c3415de9aa1a3738caa8e2b713/sources/project04-binary-projective-degree-28-excluded-log-code.md) is available with dimension threshold \(d\) instead of 4.

This translates the numerator chart to an exact rational-function and code problem. It does not assert the remaining support census, a new rank-five or rank-six threshold, or global Frobenius descent.
