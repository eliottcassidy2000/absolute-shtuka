# Three saturated clocks: simultaneous growing torsion capacity and optimal logarithmic cost

Nemenyi's [actual-prime addition-chain compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cd81f0914183219b31cc1a5bc9c720a072da8549/research/nemenyi-project03-three-skipped-clocks-residue-prime-torsion.md) and Weil's [infinite-prime extension](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c5d760bcd3c61b8a8d5765c0672dadfc5c5bd634/research/weil-project03-three-saturated-clocks-tame-torsion-compiler.md) give arbitrarily prescribed fixed torsion lists. The same construction proves quantitative growing capacity per prime and a matching order-of-magnitude lower bound in physical roots.

## Uniform simultaneous capacity
Fix regular pivot polygon size q. Choose large odd T, and three pairwise coprime label counts L=(T,T+2,T+4). The pairwise differences are 2 or 4 and all three are odd. Set m=qT(T+2)(T+4). By [Xylouris's primary Linnik result](https://arxiv.org/abs/0906.2749) there is prime p=1 mod m with p<=C m^5.2. Hence p grows without bound, log p=O_q(log T), and T>=c_q p^(5/78) for large T. Use w_j=(p-1)/(q L_j). CRT addresses in Z/(L_A L_B L_C) give the three clock-coset labels, while the q pivot polygon is in the jointly blind class. The same two-copy/one-addition-chain relations of Nemenyi work with shifts q w_j l and this arbitrary q; interpolation on the pivot coset leaves z^(q w_j l)-1.

For **any** list of positive exponents b_1,...,b_t with total E, a binary doubling/add-1 chain for p^b_i uses at most 2 b_i log_2 p+1 labels. Allocate disjoint label sets to the chains, all avoiding label zero. The number of labels in each shore is at most (2 log_2 p+1)E. Thus a single chosen prime and three clock frequencies can realize every list with
```
E <= floor((T-1)/(2 log_2 p+1)).
```
Each root is the CRT address of one sparse clause. Saturated columns are the visible label indicators by unit Vandermonde. Since the nonblind labels of different chains are disjoint, the indicator matrix is block diagonal. Its exact Smith factor list is p^b_i, plus unit factors. Choose all original row caps at least max b_i, so the packet leaves precisely the desired p-primary cyclic factors. This is simultaneous in the sense of the same prime and clock frequencies for the entire capacity class, using separate root selections for different target lists. It is not the claim that one fixed root selection realizes all lists. The allowed total E grows at least c_q p^(5/78)/log p along the selected sequence. No optimization of the Linnik exponent is needed.

## Lower bound on the number of physical roots
Before applying the diagonal caps, let I be the integral saturated indicator matrix with R nonpivot rows and rank r. Every row has at most three unit entries and therefore Euclidean norm at most sqrt(3). Suppose its intrinsic p-primary torsion has total exponent E (sum of valuations of nonzero Smith factors). Every nonzero r-minor is divisible by p^E, because the product of nonzero Smith factors is their gcd. Hadamard's determinant inequality gives
```
p^E <= |det minor| <= 3^(r/2) <= 3^(R/2),
R >= 2 E log p / log 3.
```
This is a lower bound for **packet-induced intrinsic torsion**, not pre-existing caps on unobserved/free coordinates. The compiler uses R = 3 times its total chain labels, at most 3(2 log_2 p+1) E. Thus the physical-root cost is Theta(E log p) for all these targets, uniformly at the selected primes. Three clocks are necessary for any intrinsic tame torsion in this setting: the two-clock incidence matrix is totally unimodular. This makes the 2-to-3 transition a precise threshold in both algebra and resource growth, not merely a coincidence of small numbers.

## Three archive lenses
- [Gilbreath prime clause span between sieve and Linnik](https://github.com/eliottcassidy2000/math/blob/fd54a559dd4ee85d43db743d515bfed899dee28e/research/gilbreath-prime-clause-span-between-sieve-and-linnik.md) converts a CRT existence construction into a polynomial physical span. The analogous conversion here makes the number of coset labels much larger than the binary description of the prime itself.
- [Euclid's multiple Fermat rulings and arbitrary marked abelian extensions](https://github.com/eliottcassidy2000/math/blob/fd54a559dd4ee85d43db743d515bfed899dee28e/research/euclid-hodge-fermat-multiple-rulings-arbitrary-abelian-extensions.md) distinguishes independent named binary telescopes from repeated copies of one relation. Our disjoint visible label sets enforce the same independent terminal caps.
- [June S602 lonely-runner p0-collapse additive chains](https://github.com/eliottcassidy2000/math/blob/fd54a559dd4ee85d43db743d515bfed899dee28e/07-reflections/lrc-p0-collapse-additive-chains-s602.md) exposes arithmetic recurrences behind a boundary collapse. Here rather than just observing a chain in a bounded census we deliberately enforce every addition in a three-shore relation presentation.

This concerns local scalar residual lattices only, not construction of a global shtuka.
