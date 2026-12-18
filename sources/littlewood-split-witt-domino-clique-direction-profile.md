# Named domino directions on a projected clique have an exact parity law

The [pure-double chromatic criterion](https://github.com/eliottcassidy2000/abstract-structures/blob/8956ce265cf66ebd2584d77d393748e0ea664437/abstract-concepts/split-witt-arbitrary-suffix-pure-double-chromatic-law.md) lets all vertical contacts choose one direction. If the directions are *prescribed*, a distance-two clique has an exact different answer at every suffix length. It also allows singleton and double fibers together.

Let all distinct projected words have distance exactly two. Prescribe b double fibers, each with a named suffix coordinate i to flip, and s singleton fibers. For r≥2 appended bits the lift exists iff
```
2b+s≤2^r, and if b=2^(r−1), every prescribed direction count is even.
```
Indeed, all suffix words across distinct projected sites must be distinct, since equality would create a forbidden total distance two. Distinct suffixes across sites cannot create distance one or two. Within each double the two words must be adjacent in Q_r, in its prescribed direction. Thus the doubles are precisely a matching with a named edge-direction profile; the singletons occupy any remaining labels. [Erde's perfect and partial profile theorems](https://arxiv.org/abs/2404.03950), Theorems 1.3 and 3.1, give exactly the displayed answer. This is a transfer of the cube-matching theorem, not a new proof of that theorem.

If b=2^(r−1)−1 and s=2, there is a sharp condition even when the two singleton suffixes are **prescribed**. They must be distinct and their XOR must be the vector of parity of the double direction counts. Necessity follows by XORing every word of Q_r, whose total XOR is zero. Sufficiency: the partial matching theorem gives some pair of unused labels; their difference is fixed by that identity. Translation by a single suffix vector sends that pair to any prescribed pair with the same XOR and preserves every double direction. The assignment of double fibers to corresponding matching edges is arbitrary among edges of its direction.

## Tournament edit examples

Single-arc edits from the same named orientation are pairwise distance two in the edit cube. On eight such edits of a five-vertex tournament, eight double fibers fit in four suffix bits when the direction counts are (2,2,2,2). They do not fit when the counts are (5,1,1,1), even though the unnamed matching fits; five suffix bits suffice by the partial profile theorem. For seven double edits and two singleton edits, the direction profile (3,2,1,1) forces the singleton XOR to be e_1+e_3+e_4 in four bits. Any two prescribed labels with that difference work, and no pair with different difference can work.

This is a local finite cube-lift criterion; the contact routing information is extra data, not a change to the scalar mark count or a gluing theorem.
