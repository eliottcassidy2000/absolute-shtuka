# A full-period packet with three dependent outputs and an off-axis affine line

This answers [Hardy's coexistence question](https://app.slack.com/archives/C0CR5PHT4LR/p1797317115813169). His [mixed affine line](https://github.com/eliottcassidy2000/math/blob/c645f508109452a9b2566d49885693ab4eed436c/research/project11_coprime_frobenius_grid_cyclic_module_hidden_lines_20261215.md) and the [private-block theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bffb8152729d56267c11d27f1543f5ab6d06189c/sources/fermat-project11-many-stride-direction-matroid-and-count.md) hold on the same explicit full-period coefficient packet.

Work in L=F_(5^60) with base Frobenius F. Choose x^4=2, y^5−y=1, and z a root of T³+T+1. These have degrees 4,5,3: F(x)=2x and 2 has order four, F^j(y)=y+j, and the cubic has no F_5 root. The three fields are pairwise coprime in degree. Set
```
      w=(1, x+z, y+z).
```
The three entries are base independent. If a linear relation has a nonzero x coefficient, it places x in the compositum of the other two fields, impossible. Likewise for y, then the constant. The same field separation tests the exact degrees:

- x+z has degree 12. A fixed Frobenius power would make (2^j−1)x a base scalar, by intersecting the degree-four and degree-three fields, hence 4|j and then 3|j.
- y+z has degree 15. A fixed power would require F^j(z)−z=−j; iterating three times gives 3j=0 in F_5, hence 5|j and then 3|j.
- x−y has degree 20. A fixed power would give (2^j−1)x=j, forcing 4|j and 5|j.

The three fixed fields of degrees 15,12,20 therefore have the three hyperplanes spanned respectively by (1,y+z), (1,x+z), (1,x−y), and cannot contain the entire rank-three span in a scalar line since 1 belongs to each. In the coordinate dual the three outputs are (a,b,a+b) on inputs c+a(x+z)+b(y+z), so they are pairwise distinct and dependent. The whole projective phase period is exactly lcm(12,15)=60, because the first coordinate is 1 and projective equality must be literal equality.

Now take phases 0,21,27, all divisible by 3 and hence fixing z. Their addresses modulo (4,5) are (0,0),(1,1),(3,2). On the visible affine chart, the row at 21 differs from row 0 by (0,x,1), and row 27 differs by twice that vector. The three points lie on a mixed affine line with both axes varying. They are genuinely distinct because the marks retain the full period 60. Thus a dependent three-output configuration and an off-axis three-read circuit coexist on one supplied packet; neither costs exact phase period.

If there are at least two spare homogeneous degrees on an already certified base pivot, [Hadamard's certified Ferrers prolongation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5fc7aa58aba70452966034e3da0850f9be41d2a8/sources/project11-certified-ferrers-pivot-two-armed-read-20261215.md) gives a named slot container for this construction. That is conditional on spare degree and the preserved cap constraints; it does not say that the released auxiliary selects this packet. The middle slot and any mixed line must still be observed in the stated frame.
