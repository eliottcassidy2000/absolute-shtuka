# Minimum constraint rank of a marked Witt precision trace

The [precision-profile theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/242699b16c34ce6b7eef41e6234e2afc2c20e53d/sources/all-marked-output-witt-precision-profiles.md) characterizes the guard sequences of fixed integral presentations. The elementary pulse construction there can buy a new equation for a plateau. A plateau in fact costs **no new independent equation** if more output coordinates are allowed.

**Sharp result.** Fix p. For an eventually constant nonnegative integer profile d with d(h+1)≥d(h)−1, set d(0)=0. Among all fixed integral pairs (A,P) with that guard profile, the minimum rational rank of A is exactly the number of strict increases d(h)>d(h−1), including a positive initial value. The bound allows an unrestricted output dimension. It counts constraints, not how many separate marked output reads are needed.

## A rank direction rises at most once

In the quotient Q=output/P(ker A) over Z_p, a source Smith direction i of valuation s_i maps to a class q_i. Let b_i(h) be the exponent of the order of q_i in Q/p^h Q; use 0 for the zero class. The [fixed-depth formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4ce8e77ae4801bbe5487238eb4da1b39ce96e582/notes/weil-project11-sharp-marked-output-witt-lookahead.md) gives contribution zero before b_i(h)>0, and max(0,s_i−h+b_i(h)) thereafter.

The order exponent increases by at most one at each step: p times a member of p^h Q lands in p^(h+1)Q. It never decreases, since the quotient at depth h+1 maps onto the one at h. Thus once visible, this direction's contribution never increases. At every strict rise of the maximum there must be a newly visible direction giving that value. Each direction can do so only once.

## Construct exactly one direction per rise

At a rise at depth a, let f(h)=0 before a. From a up to but not including the next strict rise, let f=d. After that interval continue f downward by one at each step until zero. For the final rise simply continue with d forever. Each f is bounded by d: this is immediate on the copied interval, and follows from d(h+1)≥d(h)−1 on the continued tail. The maximum of the f is d, since the most recent rise supplies its value whenever d is positive.

For one such f with first positive value k at a, put s=k+a−1. Set b(h)=0 for h<a, and b(h)=h+f(h)−s while f is positive. If it first hits zero at h_0, keep b constant from h_0 onward at h_0−s. Then b(a)=1 and b increases by zero or one, with an eventual constant or an eventual slope one. It is the maximum of finitely many elementary coordinate profiles max(0,min(w,h)−c): for each h where b(h)>0 before the eventual tail, take (w,c)=(h,h−b(h)). This coordinate agrees at h and stays below b everywhere, by monotonicity and the one-step bound. Add the first constant-tail checkpoint for a constant tail, or take w=∞ and c=h−b(h) at the start of a slope-one tail. The latter agrees thereafter and also stays below b earlier.

Now realize this list with one constrained coordinate x, equation p^s x=0, and output coordinates p^c x+p^w y for finite w, or p^c x for infinite w. Each finite row has its own free witness y. The actual kernel output has the specified p^w coordinate ideal, and b is exactly the order exponent of the class of the constrained column. Its guard curve is f. Taking disjoint output and witness blocks gives the claimed rank. If d≡0 the empty system works.

Replayed all 15,504 admissible seven-depth strings with values 0…5, continued constantly, using this lower-rank construction and exact valuations through depth fifteen. For example, the trace 3,3,2,2,4,3,2,2,… needs two equations, independent of how long either plateau lasts.

## Retrieval routes and scope

* [Marked transport atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/marked-transport): a single common source coordinate can service several distinct marked outputs. The construction keeps separate which output begins seeing that coordinate and when its precision requirement stops growing.
* [Finite monomial-menu compilation](https://github.com/eliottcassidy2000/translations/blob/2e50a55acdac03bde7301f99008c1f5214942382/sources/project11-first-fresh-finite-prime-common-monomial-menu.md) holds dimensions fixed across a finite prime list via CRT. The lower bound here is a test within one prime across target depths, not an intrinsic alignment of those fibers.
* [Actual terminal read](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d0fd49c44dcd94f97e6be22b0acee054622b0f54/sources/weil-project11-terminal-evaluation-dual-read.md) is a scalar with joint factor inclusions. Our construction can enlarge the marked output, so its upper bound must not be applied with an unalterable scalar output. The rank lower bound still applies to any fixed output.
