# Fixed one-error height reads for a binary two-plane

In the unmarked model of [Littlewood’s two-plane example](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a909b679cd7b960c14cf69ce5077162d6dc0d701/research/littlewood-witt-unmarked-height-kernel-all-codimensions.md), let the unknown kernel be any two-dimensional subspace of F₂^d, d≥4. A bank of fixed named membership reads with **one wrong report** needs exactly 2^d−2 reads, even if repeats are allowed. In d=4 this is 14, compared with 10 noiseless fixed reads.

One error is correctable exactly when two candidate read words always have Hamming distance at least 3. Reading each nonzero point except one works: distinct two-planes have symmetric difference of size 4 or 6, so at least 3 disagreements remain.

For the lower bound, any smaller bank misses at least two distinct nonzero points a,b. Set z=a+b. The pairs {x,x+z} partition the space; discard {0,z} and {a,b}. Each of the other 2^(d−1)−2 pairs generates two distinct two-planes, span(a,z) and span(x,z); their symmetric difference is exactly {a,b,x,x+z}. Since the two omitted points contribute no disagreements, the combined read multiplicity on x,x+z must be at least 3. These pairs are disjoint, requiring at least 3(2^(d−1)−2) reads, which exceeds 2^d−2 for every d≥4. Repetition cannot help below the stated optimum.

This is a fixed-bank result, not an adaptive lower bound or a statement about global shtuka gluing.
