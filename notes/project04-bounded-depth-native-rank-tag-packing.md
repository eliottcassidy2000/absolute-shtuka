# Bounded-depth Newton names can keep native rank without ramification

The [hybrid companion law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/27c8eeb5f5c8b7f0e4db78412e978124626c12ab/notes/project04-named-newton-hybrid-companion-ramification.md) allows unbounded input valuations. Integer shifts cannot help there. For a bounded reconstruction task they can replace companion rank completely, at an exact tag-exponent price.

Let g already named equal-rank d blocks have valuations in {0,...,N-1} or infinity. An available comparison uniformizer w has w^E=pi. Tag each block by multiplying by just one scalar w^(a_i) with a_i nonnegative integer. Use no replication and read a single characteristic polynomial. The exact smallest possible maximum a_i allowing all named depths to be recovered is
```
EN floor((g-1)/E) + ((g-1) mod E).
```
In particular, with no ramification it is N(g-1), at native rank dg. The largest possible finite slope under the optimal scheme is the displayed exponent plus E(N-1), in the normalization for w.

For necessity, if two possible slope sets {a_i+E v:0<=v<N} meet, put one block at the depth for that common slope and the other at zero element (infinite depth); then swap these roles using the corresponding depth. Choose scalar elements realizing those depths. Both choices give the identical characteristic polynomial because native ranks agree. Thus the possible finite slope sets must be disjoint, which is also sufficient: each finite slope names exactly one block and remaining blocks are zero.

In residue class t mod E, this is packing disjoint integer intervals of length N after division by E. If the class has k names its largest tag is at least t+EN(k-1); equality uses starts 0,N,...,(k-1)N in that lane. Across all residue classes the starting tags in increasing cost are 0,1,...,E-1, EN,...,EN+E-1, and so on. Buy the first g of these tags and decode directly.

This is a bounded or explicitly truncated input promise; an unrestricted block with large finite depth is not the same as zero. When working from residues modulo pi^N one may choose lifts, using zero for a zero residue, before performing the comparison. The theorem does not recover a name that was not available before preprocessing and is not an absolute descent construction.