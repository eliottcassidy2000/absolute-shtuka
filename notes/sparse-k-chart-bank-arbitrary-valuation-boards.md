# A sharp sparse bank for all k-site interpolation tests

Let R be a DVR with valuation v and take n distinct integral addresses, with an integral scalar report at each. For 2<=k<=n give the addresses any arrival order. Test the first k-site chart. At each subsequent arrival x, test only x together with the k−1 earlier sites whose distances from x have **largest valuation** (ties arbitrary). This single bank of n−k+1 charts is equivalent to testing all k-subsets. No common spacing, arithmetic progression, or ordering by residue is required. The bank is chosen from the valuation-labelled complete graph alone.

This extends the [progression-specific sparse bank](https://github.com/eliottcassidy2000/math/blob/b825236772bd528c83cea8c0fa4973aa45316a88/research/absolute-shtuka-all-subsets-newton-puncture-smith-arithmetic-progressions.md) by a one-exchange argument, without an integer-valued-polynomial basis theorem. It complements the [exact worst loss formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/fb0fc2152516817f7c72e1bad845eb5a6a5ebb70/notes/k-local-interpolation-sharp-gluing-loss.md) for the full bank.

## Exchange proof

Suppose every k-subset of the old marks already passes. To prove that a chart with new x and k−1 old anchors passes, it suffices to replace a protected anchor b in a passing chart by a candidate a with v(x−b)>=v(x−a). Let C be their k−2 common anchors. There is an integral interpolant f on C plus b and x, and one g on the entirely old chart C plus a and b. They agree on C plus b. Their difference is therefore divisible in R[T] by the monic polynomial prod_(c in C)(T−c)(T−b): check over the fraction field, then divide by a monic polynomial over R. Evaluating at x shows

    y_x−g(x) is divisible by prod_(c in C)(x−c)(x−b).

Since (x−a) divides (x−b) in the DVR, the same discrepancy is divisible by prod_(c in C)(x−c)(x−a). Add the integral quotient at x times prod_(c in C)(T−c)(T−a) to g. This interpolates C plus a and x integrally, as required.

Starting at the closest k−1 anchors, replace each anchor missing from the target by one of the remaining target anchors. Every replacement moves weakly downward in valuation, so it preserves integrality. Induction on arrivals proves equivalence of the sparse bank to the full bank. For k=1 there is no test beyond integrality of the input reports.

## Worst-case optimal number of charts

For equal positive pair valuation s, even if all (k−1)-site tests are supplied free, n−k+1 k-site tests can be necessary. By the equidistant Newton lattice calculation, the quotient of (k−1)-local data by k-local data is (R/pi^s)^(n−k+1): one block of s digits at each Newton degree j>=k−1. A single k-site chart, on data already passing every (k−1)-site test, can impose at most one such block, by the same calculation with n replaced by k. Thus, after fewer than n−k+1 chart tests, a nonzero obstruction remains. Over a finite residue field this follows by comparing orders; equivalently the coordinate modules have different length over R. The matching upper bound above holds on all boards.

A local chart here means one actual k-subset, not an arbitrary linear measurement. Equivalence means the surviving report lattice is identical, so the highest clearing exponent and the full obstruction module are both preserved. It asserts no existence or compatibility of global shtuka data.
