# A closed one-lane dimension profile and explicit Witt escape barriers

The [weighted barrier convolution](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e8fa0ff0126031c4bb6875aa73d2a73aedb85399/research/fermat-project11-witt-alias-barrier-convolution.md) can be fed by an exact one-coordinate formula, without building the original alias graph. Put a=min(p^f−1,p^g−1), b=max(p^f−1,p^g−1) and c=gcd(a,b). For allowed exponents 0,…,M the intersection dimension is
```
1 + min(M,a) − min(max(M−b,0),a−c).
```
This includes the isolated exponent zero. In particular the one-lane rise and decline each have slope one in M, with a flat region in between. The gcd-field action is reached permanently at M=a+b−c in the incomparable case.

To see this, first contract the edges of length a. Each positive residue modulo a becomes one chain; if M<b there are no length-b edges. Once M≥b all a residues occur, labeled by their least representative in [1,a]. The first length-b edge from residue r is activated at M=b+r, and connects r to r+b mod a. Later edges from the same residue are redundant. In the quotient, r→r+b is a permutation of c cyclic orbits; retain the edges whose starting label r≤M−b. The missing labels form one consecutive terminal interval in [1,a]. While there are at least c missing labels, each cyclic orbit omits at least one edge, so each activated edge reduces the count. Once there are at most c missing labels, each orbit omits at most one edge and is connected. This includes orbits of length one (loops) and two (parallel arcs).

## The inputs to the weighted convolution

For a noncanonical r in [1,a], follow its cyclic orbit in each direction, stopping at the first *label smaller than r*. On each of the two traversed arcs take the maximum of the edge **starting labels** (also on the backward traversal). Let k(r) be the smaller of those two maxima. Then the smallest allowed M connecting r to a smaller positive exponent is exactly b+k(r); the one-coordinate escape is b+k(r)−r. Indeed with the first contracted chains there is nowhere lower than r in its own residue. In the quotient a path to a smaller residue must use one of the two arcs up to its first smaller label, and can use it exactly when every edge along it is activated. The smallest label in each orbit has infinite escape, while an exponent above a already has a downward a-step as soon as it exists.

For F₄ and F₈, a=3,b=7. The orbit is (1,2,3). For 2 the backward edge labeled 1 is activated at M=8; for 3 the cheaper arc to a smaller label uses edge 2, giving M=9. This recovers the extra degree-eight component and degree-nine merger. The finite model concerns subfield operator overlap, not integral descent.
