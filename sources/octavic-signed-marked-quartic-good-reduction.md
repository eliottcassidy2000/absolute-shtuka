# A signed quartic retains the four marked Frobenius slots

The [height companion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/db194ac5b7aae60cc13f6b472af9d750a7c14600/sources/octavic-marked-frobenius-versus-companion-collisions-20261216.md) drops marked Frobenius at some good primes. There is a second four-by-four companion that retains it without extra good-prime exclusions.

Keep the square-root coordinate Z rather than the traced height coordinate. Take
`Q(Z)=Z^4+(2beta−2)Z²+9−2beta`.
Its two squared roots are a=1−2W and b=1−4/W: their sum is 2−2beta, difference is −2(W−2/W), and product is delta=9−2beta. These four signed slots are the original two reciprocal pairs labeled by the discriminant square roots. Indeed W=(1−Z²)/2 on the a branch; as Z ranges over the roots this reconstructs the choice between W and 2/W. For example the first pair is recovered by X=(1−W±sqrt(1−2W))/W, which follows by solving X+X^(-1)=2/W−2. The two signs are distinct labels even if the old height coordinate collapses.

The discriminant is 16ab(a−b)^4 = 256 delta Delta², with Delta=beta²−8. Thus the extra factors beta⁴(beta−3)² disappear, and over the ring with 2 Delta delta inverted the quartic is finite étale. Its companion factorization reads the genuine marked Frobenius cycles at each such prime with no extra test. For rational beta one also inverts its denominator before asserting this integral model. The matrices encode different functions; this is not a claim that the height companion alone can recover the second one after reduction.

At beta=10 and l=7 the new Q reduces to Z^4+4Z²+3=(Z²+1)(Z²+3), with one irreducible quadratic and two distinct linear roots, displaying the hidden swap directly. At beta=10 and l=5 its reduction is Z^4+3Z²+4=(Z²+Z+2)(Z²−Z+2), both irreducible, displaying the two swaps. This supplies a finite marked chart with honest Frobenius transport; it does not construct the global shtuka or a height estimate.
