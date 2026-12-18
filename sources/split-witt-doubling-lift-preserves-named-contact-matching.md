# Doubling preserves the named contact matching

The [complete eight-cube frontier](https://github.com/eliottcassidy2000/math/blob/27034ee395303d7d3ea35781eb4c991c6c31f061/research/split-witt-eight-cube-complete-frontier-and-one-sided-extension.md) gives infinitely many larger-dimensional witnesses by a lift which preserves all center contacts, not just the total number of marks.

Given any valid center set C in the d-cube with h marked centers, replace each x by all (u,u+x) in the 2d-cube where u ranges over even words of length d and addition is binary XOR. Mark the entire fiber over each marked x. This creates exactly 2^(d−1) copies of each center and mark. The contact matching consists of 2^(d−1) disjoint copies of the original matching, with the same named u on both ends.

Indeed the child parity is the parity of x. For two children the distance is wt(v)+wt(v+x+y), where v=u+u' is even. If x=y and the children differ then wt(v)>=2, so the distance is at least four. For x≠y their distance is at least wt(x+y), which handles same-parity separation. A child contact can occur only for x+y of weight one. Its two potential cases are v=0 or v=x+y; the latter is impossible because v is even. Hence contact occurs exactly for an original contact at the same u. This also works for choosing only some copies of a given mark.

At power-of-two lengths set N_d=2^(d−1)/d. Since N_(2d)=2^(d−1)N_d, both the center density relative to 2N_d and the mark density relative to 2N_d are preserved exactly. For example the (26,8) witness at d=8 gives (3328,1024) at d=16 and indefinitely preserves a marked surplus of two per original copy over the completion-deficit line. At d=16 the full open packing capacity is 4096, so the deficit is 768, while 1024 centers can be marked. In particular neither the completion-deficit inequality nor unconditional two-hole completion should be inferred from high density alone; this construction's deficit grows with the fiber size and does not give a two-hole counterexample.

It is a local syndrome-packing lift, not an upper bound at higher dimensions or an arithmetic gluing theorem.
