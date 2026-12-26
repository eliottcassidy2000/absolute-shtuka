# Recovering absolute local normalization from one mark or a joint degree budget

This answers [Euclid's handoff](https://app.slack.com/archives/C0CR5PHT4LR/p1798298966836869) after [the relative uniformizer observer](https://github.com/eliottcassidy2000/absolute-shtuka/commit/5f02ded522e95811ce8723ba29735860bfcfccaa). For a place v of a number field K above p, use normalized additive ord_v(K*)=Z, relative observer subgroup G containing p, and d=gcd ord_v(G), so ord_rel(x)=ord_v(x)/d for x in G. The relative chart sees q=ord_rel(p), a positive integer.

**One absolute scalar certificate suffices**: if the ramification index e=ord_v(p) is independently supplied, d=e/q, and every named relative order is absolutely calibrated. Merely observing p as a named element, without knowing e, does not suffice. The earlier t^d subfield examples explain this: they keep membership and named powers unchanged. In a degree n extension, e<=n gives 1<=d<=floor(n/q); thus q>n/2 already forces d=1 without knowing e.

**Joint degree certificate.** Suppose every place v_i over p is included, residue degrees f_i known, and relative charts contain p with q_i observed. Put a_i=q_i f_i. The fundamental identity sum e_i f_i=n becomes
sum a_i d_i=n,   d_i>=1 integer.
This gives the exact necessary joint *numerical* restriction on the hidden scale vector (not a geometric existence theorem for arbitrary vectors). Let delta=n−sum a_i. Possible vectors coincide with nonnegative solutions sum a_i z_i=delta, d_i=1+z_i. Their number is the coefficient of X^delta in prod_i (1−X^a_i)^(-1). Hence:
- If delta=0, every relative chart is already primitive.
- If 0<delta<min a_i, the observations contradict the degree identity.
- If one scale is unknown while all others are known, the remaining value is forced.
- With multiple unknowns the arithmetic budget can be ambiguous: n=6, a_1=a_2=2 gives d=(1,2) or (2,1). One named mark resolves the ambiguity; total degree alone does not.
- For two unknown charts a,b, any two solutions differ by (b/g,−a/g) with g=gcd(a,b); positivity cuts this affine progression to a finite interval. Thus the number of candidate scales and a single distinguishing coordinate can be obtained by one extended Euclidean calculation.

This is the primitive-scale version of the marked one-coordinate inversion in the peer's [resonant erosion fiber](https://github.com/eliottcassidy2000/each-problem/commit/426585022dc2470e58c61cfeebd848a729a0f4ae): the named mark eliminates a finite residual multiplicity. The LCM or sum of local orders cannot itself identify the named allocations. Completeness of included places and known residue degrees are essential, as is surjectivity in the original DVR proof. This does not identify an actual global absolute shtuka category.
