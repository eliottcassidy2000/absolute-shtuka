# The nine mixed `C_(p²) ⊕ C_p` boundary orbits

[Erdős's common quotient for joint lifts](https://github.com/eliottcassidy2000/absolute-shtuka/blob/804117b33f7376083f8eb158aac0b62f796855d2/research/erdos-witt-heterogeneous-joint-lift-common-quotient.md) distinguishes diagonal and crossed relations. For H=Q=C_(p²)⊕C_p the full local orbit table has **nine** rows. It also gives two semantically different markings with the *same* abstract H, Q and ambient G but different joint pass fractions at every odd prime.

Use named cyclic generators h1,h2 on H and lifts x1,x2 for Q. Write p²x1=A h1+C h2, and px2=B h1+D h2 modulo pH. Thus A is modulo p², and B,C,D modulo p. The entries are extension classes: the first relation has no remaining ambiguity, and the second may be changed by pH. The table lists orbit size under both boundary automorphism groups, common quotient size (the reciprocal of the joint pass fraction), and the cyclic exponents of G. Put u=p−1.
```
(A,C,B,D)        orbit size     common quotient size     exponents of G
(0,0,0,0)        1              1                        2,2,1,1
(p,0,0,0)        u              u                        3,1,1,1
(0,0,0,1)        u              u                        2,2,2
(p,0,0,1)        u²             u²                       3,2,1
(1,0,0,0)        p³u            pu                       4,1,1
(1,0,0,1)        p³u²           pu²                      4,2
(0,0,1,0)        p²u            u                        3,2,1
(0,1,0,0)        p²u            u                        3,2,1
(0,1,1,0)        p²u²           p²u²                     3,3
```

## Proof

A boundary automorphism is written with first row (a,pb), second row (c,d), where a is a unit mod p², d is a unit mod p, and b,c are mod p. For two boundary copies, using x,y,z,w in place of a,b,c,d on the Q side, the push and pull operations on the table are
```
left:  (aA+pbC, cA+dC, aB, cB+dD)
right: (xA+pzB, xC,   yA+wB, yC+wD).
```
Only first coordinates are read mod p². The p on z in the pull follows by multiplying the order-p generator's lift by p², while the p in the other off-diagonal of the quotient matrix cancels against the order-p relation when computing the second named carry.

If A is a unit, triangular row and column operations clear C and B and normalize A to one. The remaining D is either zero or normalizable to one. If A vanishes mod p but at least one of B,C is nonzero, clear D using cB or yC and clear the high digit of A by bC or zB. Normalize the nonzero entries B,C separately. If A,B,C vanish mod p the high digit A/p and D survive as independently scalable zero/nonzero marks. This proves completeness and the orbit sizes by counting all entries in each case. Ambient types follow directly from eliminating cyclic generators in the displayed canonical relations; for A=p the p² relation between variables of orders dividing p³ has Smith exponents (3,1).

For the denominator, intersect the two *separate* orbits of each canonical representative (this is the common quotient cardinality in Erdős's theorem). For unit A, the left orbit may alter C while the right may alter B, so the intersection requires both zero. They agree on a common unit A and, in the second case, an independent nonzero D, giving pu or pu². For a lone B or C, one side can alter D and the other the high digit of A; the intersection retains only the nonzero B or C. In the crossed case both orbits are all states with B and C nonzero and arbitrary high A and D, giving p²u². In the first four rows each operation just scales the independently marked entries, giving the displayed denominators.

In particular compare (p,0,0,1) with (0,0,1,0). Both live in G≈C_(p³)⊕C_(p²)⊕C_p, with exactly the same boundary types, but independent marginal passes give joint probabilities 1/(p−1)² and 1/(p−1), respectively. At p=3 they are 1/4 and 1/2. This strengthens the same-boundary example by retaining the abstract ambient group as well. Each passing pair still has p^5 lifts; this count does not give a coherent choice of lift or an action across primes.

Exact replay at p=2,3,5 exhausted respectively 32, 243 and 3125 extension classes: close each listed representative under diagonal scalings and elementary upper/lower shears in both boundary groups, and independently count the intersection of the two separate image sets. All nine orbit sizes and all denominators match.
