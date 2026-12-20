# Sparse mixed jets have minor collisions invisible to the point trie

The [point-value precision formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/690998b6798544f80516356c9cbbc54b273f002f/research/gauss-colliding-witt-point-reads-vandermonde-trie.md) depends only on pairwise residue distances. For heterogeneous derivative samples, the same determinant-lattice transport remains exact, but even the *entire* pairwise valuation tree no longer determines precision.

Let p≥5, k≥1, and F(X)=c+uX+vX² over Z_p. Read F(0), F(2), and the first Hasse derivative F^[1](b), each modulo p^k. Seek F(3). Use b=4 or b=1+p^s with 1≤s≤k. In all cases the four distinct points 0,2,b,3 have exactly the same valuation tree: all pairwise differences are units. The depths, marked target, and derivative orders are identical too. Yet the guaranteed output precision runs through every value 0,1,…,k.

Indeed subtract two compatible polynomials. The first two reads give c≡0 and u≡−2v mod p^k. The derivative then imposes 2(b−1)v≡0 mod p^k, while F(3)≡3v mod p^k. The exact forced precision is k−min(k,v_p(b−1)), attained by v=p^(k−min(k,v_p(b−1))), u=−2v, c=0. For arbitrary distinct fixed value points a,c, the corresponding third minor is (c−a)(2b−a−c), using columns (1,X,X²). Thus the extra comparison belongs to the midpoint of the two value anchors, which was not a marked anchor in the original trie. This is not a failure of the determinantal transport: it identifies the additional residue relation the local observer must keep.

More generally let value points a,c be separated by a unit; let their read depths be k_a,k_c and the derivative depth k_b. Write A=F(a), C=F(c), D=F^[1](b), and use the Newton basis
    F(X)=A+(C−A)(X−a)/(c−a)+v(X−a)(X−c).
Then D=(C−A)/(c−a)+(2b−a−c)v. If k_a,k_c≥k_b, compatible differences are given by A∈p^k_a O, C∈p^k_c O, v∈p^max(0,k_b−v_p(2b−a−c)) O independently. At any target y, the exact guaranteed precision is the minimum of the valuations of the three terms' coefficients plus their corresponding depths, ignoring zero coefficients. This adds a named derived midpoint only when the derivative actually reaches it; for the point-only data it is unnecessary. The argument is local interpolation, not a global absolute-shtuka assertion.

A direct enumeration at k=2 over p=5,7 gives target precisions 2,1,0 as the midpoint collision depth runs 0,1,2, with exactly 1,p,p² compatible quadratic coefficient classes respectively.
