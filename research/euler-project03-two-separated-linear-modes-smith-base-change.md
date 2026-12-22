# Two separated wild modes: exact linear Smith law in the ambient uniformizer

The [consecutive-mode degree-one theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/715ac308ba7268ecf3a913a5c00b3cd4a942980a/research/gauss-project03-two-consecutive-modes-linear-degree-exact-smith.md) also prices an arbitrary pair of exponents i,j inside a larger wild packet. Let N=p^a, π=1−ζ_N, and put h=p^v_p(i−j) for distinct exponents modulo N. For N|L and the full bank of raw coefficient phases 0≤r<L, the four Smith valuations in the **ambient** uniformizer are

    odd p: (0,0,h,3h)
    p=2:   (0,0,2h,2h).

In particular moving the two modes together on the residue tower multiplies their extra-digit cost by h, independent of which unit offset separates them at that depth. If N≥4 (or N≥5 for odd p) the constants at phases 0,1,2,3 alone already attain this entire profile, with no slope reads. For N=2,3 use the small-bank witnesses from the consecutive theorem.

## Base change proof

Divide each raw row by the known unit for mode i to reduce to modes 1 and η=ζ_N^(j−i), with η primitive of order M=N/h. Every matrix entry after this scaling belongs to R'=Z_p[η], including the slope entries, since L is an integer and M|L. In R' its uniformizer is 1−η, and the consecutive-mode theorem applies to precisely the same ranges of rows and the same input degree. The Smith diagonal can be obtained by invertible row and column operations over R'; those operations stay invertible over R=Z_p[ζ_N]. The valuation of 1−η in R is h, either by the standard Eisenstein ramification degrees φ(N)/φ(M), or by taking the product over the conjugate roots of order M (each difference is a unit times 1−η). Thus every nonzero Smith valuation scales by h under this marked change of conductor.

For the four-read statement, the normalized proof uses phases 0 and 1 as unit pivots, and phases 2 and 3 give a two-by-two block whose determinant is η(η−1)^4. Its smallest entry has valuation v(η−1) at odd p and 2v(η−1) at p=2 (already visible in the row at 2). Therefore that single square bank reaches the full raw profile after base change as well. For example at N=8 and gap 4, the cost is eight ambient digits instead of two for adjacent modes, yet four constant reads still suffice.

This is a restriction to two marked modes, not an additive statement across overlapping restrictions or a global reconstruction theorem.
