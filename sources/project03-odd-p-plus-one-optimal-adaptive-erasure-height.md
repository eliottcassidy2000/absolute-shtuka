# Optimal adaptive count and physical height for erasures at order p+1

For odd p and p+1 clustered integral unit roots at clean coefficient precision, allow h flagged erasures and no wrong values. Both optima can be attained simultaneously:

* **p+1+h reads** in the worst case;
* **maximum time N_fixed(p,h+1)−1**, where N_fixed is the [closed consecutive-bank optimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/31c0cc1f7ed30d5b8c942dc8316f1fbc09323274/sources/project03-odd-p-plus-one-closed-fixed-budget-and-height.md) at distance h+1.

The result holds for universal protocols (valid for every clustered root list), with the same explicit arithmetic fixture forcing the height lower bound. For example p=3 and h=4 need eight adaptive reads and latest time eight: the physical pool has nine times. There is no need to finish with a consecutive window or to make long-period retries.

## Why the necessary height is also sufficient at the optimal read count

By the [exact row/split criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3e8af65071f9ffa2953c3811eb094d927a4d1b97/sources/project03-odd-p-plus-one-exact-mixed-fault-residue-screen.md), the time classes are the elements of a simple matroid with parallel copies under time lifts: each low row has rank two, with equal high digits parallel, and all rows are in direct sum before truncating the total rank to p+1. In elementary terms, a row contributes min(2, number of distinct available high digits). This scoring description applies directly without matroid terminology.

Take the pool 0,…,N_fixed−1. At any step keep only successful times which contribute one new rank unit to the current retained set. If its score is still below p+1, query a fresh time that increases the score. Such a time exists: remove the times actually erased so far from the pool. It remains a recovering bank. If every unseen, unerased time failed to increase score, all would lie in already full rows or already occupied high classes of partial rows. Together they could not increase the current score, a contradiction. Thus every successful query adds one rank unit and the strategy finishes after at most p+1 successful queries plus h erasures. The policy uses only the erasure flags and physical time labels, so it does not depend on the true readings or the particular root list.

For the height lower bound, if the entire allowed time pool 0,…,H fails the fixed erasure guarantee, select at most h times whose deletion makes the remainder bad. Use the arithmetic roots 1+p i from the sharpness proof and two inequivalent coefficient targets agreeing on the remainder, erasing exactly those selected times if queried. No adaptive strategy using that pool can distinguish the two. Therefore H cannot be below N_fixed−1. For the count lower bound, erase the first h queries; fewer than p+1 successes leave an integral kernel vector primitive modulo p and cannot determine every coefficient target.

More generally, for any finite availability mask in this row model, the same greedy protocol has optimal count if the available set is fixed-h-erasure-robust. This is a structural distinction from a simultaneous shared clock across several ranks: a union of their required span conditions need not be a single matroid, so the greedy argument requires a separate verification there. These claims concern flagged erasures only and give no one-error adaptive-height statement.
