# Exact hybrid rank law for named Newton slopes

Combine the [ramified scalar tags](https://github.com/eliottcassidy2000/math/blob/01275d77361033eed45c2ff137f6749809b09a05/research/ramanujan_project04_named_depths_ramified_slope_tags.md), [binary within-residue replication](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6acd499ec4d7e299a911c9a7aaaf8208efb44761/notes/project04-named-newton-exact-rank-ramification-tradeoff.md), and [integral fractional companion tags](https://github.com/eliottcassidy2000/math/blob/b68a11dfb4f476f33bdbda6fbab15d9b2bf8ffcc/research/project04-named-newton-farey-companion-rank-law.md). The native blocks are g named equal-rank-d operators, each with one integer-normalized valuation v_i. Input depths are unbounded. Ramification index E is available, with a chosen uniformizer omega satisfying omega^E=pi. Each block is assigned one fractional tag and one single-slope companion, which can be replicated. A single Newton read must recover all g named valuations.

**Exact rank.** Make a list of slots of weight b·2^j for b≥1, j≥0, with E phi(b) copies of each b,j slot. The least direct-sum rank is d times the sum of the g cheapest slots. In particular E≥g gives native rank dg; for E fixed, or more generally g/E→infinity,
```
rank = (pi/3) d g^(3/2)/sqrt(E) + O(d g log(2+g/E)).
```
This is a simultaneous tradeoff, not the minimum of two disjoint preprocessing schemes.

## Count the tags at their minimum companion degree

For a tag c in Q/Z, its least companion degree b is the order of E c in Q/Z. Indeed a companion of T^b I − omega^a A_i^b gives slope v_i+a/(E b), with multiplicity b d. Conversely realizing the same fractional slope with a single such companion requires E b c integral, so b is at least the indicated order and is a multiple of it. The multiplication-by-E map on Q/Z has exactly E preimages of every point. There are phi(b) points of order b, hence exactly E phi(b) tags with minimum companion degree b.

At one tag, all named inputs receive indistinguishable fractional parts. Their integer offsets could be known but cannot save rank with unbounded input depths. After aligning to two sufficiently large slope bins, a collision between distinct subsets of multiplicity weights would hide which names occupy those bins. Thus m blocks at this tag require distinct subset sums of normalized multiplicities; their sum is at least 2^m−1, attained by binary weights. If some companion uses a nonminimal multiple of b, divide all its weights by b to get the same lower bound in those units. The cost for m blocks at one tag of minimum degree b is therefore b(2^m−1) units of d. Its successive slots are b,2b,4b,… . Choose the g cheapest slots across all tags, breaking ties in favor of earlier slots if needed. This is feasible since each tag's initial segment gets purchased, and the preceding bound proves optimality.

## Totient asymptotic, including the constant

The number of slots of weight at most X is
```
E sum_(j>=0) sum_(b<=X/2^j) phi(b)
= (4E/pi²) X² + O(E X log(2+X)).
```
For completeness, the summatory totient formula follows by inserting phi(n)=n sum_(d|n) mu(d)/d and summing the remaining arithmetic progression; the main series is 1/zeta(2). Summing over j gives the factor sum 4^(−j)=4/3. Thus the last bought slot lies at X=(pi/2)sqrt(g/E)+O(log(2+g/E)); summing the weights up to that threshold (taking as many tied slots as needed) yields the stated rank. E=1 gives the unramified Farey law, whereas forbidding companions of degree >1 recovers the pure scalar-tag binary law.

The theorem does not recover names if the factors were already merged before tagging. It is specific to equal explicit native block ranks and one mark per block, not to arbitrary fractional shifts secretly available in the unextended coefficient ring.
