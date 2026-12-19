# The unlabeled ternary residue census is a twisted necklace count

The [labeled-law series](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2e642645f4160a729b61229c5709400e2cfd2eea/research/riemann-ternary-tournament-named-law-enumeration.md) counts different laws on named vertices. Quotient further by relabeling. Then there are **1, 1, 2, 3, 9, 32** laws at orders 1 through 6, respectively. Direct enumeration used all orientations, canonicalized the anchored gain vector up to sign and relabeling, and independently checked the series below. The corresponding ordinary tournament-type counts are 1,1,2,4,12,56.

Let T and U be the ordinary series of nonempty tournaments and self-converse tournaments respectively, up to isomorphism. Let S and B be their strong versions. Write F_j for F(x^j). These input series satisfy

    S = T/(1+T),       1+U = (1+B)/(1−S_2).

The second identity holds because a self-converse SCC list pairs each strong component with the converse component in its reflected position, and can have a self-converse middle component.

## Strong components become necklaces with a twisted reflection

First count all component necklaces, provisionally including every strong tournament with its ordinary converse. The rotation contribution before division by two is

    Rot = sum_(d≥1) phi(d)/d · log(1+T_d).

For a necklace with k letters, reflection also applies converse to every letter. When k is odd it fixes one position and pairs the others. When k is even, half of the reflections fix two positions and the rest fix none. Summing this reflection contribution over all lengths gives

    Ref = [2B + S_2 + B²] / [2(1−S_2)].

Thus the provisional law series is (Rot+Ref)/2.

## Correct the cyclic three-part strong tournaments

For any series F, write M(F)=(F³+3F F_2+2F_3)/6 for multisets of three objects. The provisional count of cyclic three-part types modulo ordinary converse is

    P = [(T³+2T_3)/3 + U T_2]/2.

The first term is the cyclic ordering count, and the second comes from a twisted reflection with one self-converse singleton and one pair. Under the extra gauge switch the orientation of the quotient may also be reversed without changing any of the internal tournaments. The three parts are therefore an unordered multiset, with one remaining componentwise converse. The resulting count is

    G = [ M(T) + M(U) + U(T_2−U_2)/2 ] / 2.

A multiset fixed by componentwise converse consists either of three self-converse types or one self-converse type and one pair of distinct converse types. Uniqueness of the cyclic partition is essential for this subtraction; it follows from the [gauge-fiber proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d81544482e6b34d777b56611e7732b8b1d8eb960/research/riemann-ternary-tournament-gauge-classes-strong-components.md).

The final series is **(Rot+Ref)/2−P+G**. There are no special small-order corrections here, since the averaging already counts stabilizers. This is a quotient of the tournament metagraph by a specific named-residue law, not ordinary tournament isomorphism or a descent theorem.
