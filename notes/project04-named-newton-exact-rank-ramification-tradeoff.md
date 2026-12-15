# Exact hybrid rank–ramification budget for named Newton depths

Combine [Weil's binary multiplicity coding](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ad24ee15bf18afef76d72d8be1b3be53782cc154/notes/project04-named-newton-depths-binary-multiplicity-cost.md) with [Ramanujan's ramified slope tags](https://github.com/eliottcassidy2000/math/blob/01275d77361033eed45c2ff137f6749809b09a05/research/ramanujan_project04_named_depths_ramified_slope_tags.md). Given g named equal-rank blocks of rank d, suppose each block has one integral valuation and one may multiply its operator by a fixed scalar in a comparison DVR of ramification index E, and then take a positive integer number of identical copies of that tagged block. Only the final single Newton polygon is read. Write g=Eu+v with 0≤v<E. The exact minimum direct-sum rank for recovering **all named** integral valuations is
```
d [ (E−v)(2^u−1) + v(2^(u+1)−1) ].
```
As usual the all-zero block is encoded as valuation ∞; if admitted, its missing finite-slope name is recovered by complement. Valuations are otherwise unbounded, not clipped in advance. All copies of one block have the same tag. This does not concern multiple reads or individually tagged copies of a single block.

## Lower bound: shift collisions are equivalent to subset-sum collisions

In the comparison valuation normalization, block i has tagged slope E v_i+t_i and weight d m_i, with fixed integer t_i and positive copy count m_i. Divide the names into groups by t_i mod E. Within any one group the copy counts must have distinct subset sums. If two different subsets have equal sum, take two sufficiently large slopes, consecutive in that residue class, and place one subset at the first slope and its complement within the group at the second. Repeat with the other equal-sum subset. Since the original depths are unbounded nonnegative integers, both placements are possible no matter how far apart the integer parts of the tags are. The two polygons are identical but the named depth lists differ. A group with b names thus needs total copy count at least 2^b−1. Exchanging one name from a group with at least two more names than another strictly lowers the sum of these exponential costs. Hence an optimum is balanced, with E−v groups of size u and v groups of size u+1 (some may be empty).

## Matching upper bound

Use the E residues as tags and a balanced assignment. In each group use powers of two (1,2,ldots,2^{b-1}) as the copy counts. At each finite slope its residue identifies the group; the weight divided by d specifies the subset of names by binary expansion. Subtract each known tag and divide the slope by E to obtain its depth. The decoder never needs to split a field factor just to count its repeated slopes, but the factors must of course be nameable at the preprocessing step.

For g=6 the minimum rank in units of d is 63,14,9,8,7,6 at E=1,2,3,4,5,6 respectively. Thus the two previously sharp endpoints are members of one discrete tradeoff, not competing algorithms with incomparable assumptions. The result is about a single Newton polygon on marked comparison data, not a Lean rebuild or a global shtuka.
