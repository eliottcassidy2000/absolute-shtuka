# A closed subspace formula for random marked Smith gluing

December 19, 2026. Combine the [fixed-frame lift density](https://github.com/eliottcassidy2000/absolute-shtuka/blob/456a2547d91d24c68c3fa0b69dbc007a2882fcf1/research/gauss-fixed-residue-smith-lift-exact-layer-rank-law.md) with [Riemann's variable-frame recursion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5cb67e7dcea6088d110fbd31c3feb31604352840/research/riemann-fixed-residue-frame-exact-gluing-probability.md). There is a closed formula with no column-by-column rank recursion. It gives both the chance that any lift exists and the (generally smaller) chance that a random compatible lift works.

In a target exponent layer let L be the number of earlier target rows and r the number in this layer. For block h, let d_h be its number of earlier columns and m_h its number in this layer. Assume the space of compatible residue frames is nonempty. Write [n k]_q for the number of k-dimensional subspaces of F_q^n, taken as zero for impossible k. For 0≤j≤r set
```
F(j) = Π_h [L+j−d_h, m_h]_q / [L+r−d_h, m_h]_q.
```
The joint same-level rank J has the exact probability
```
π(e)=P(J=e)
    =[r,e]_q Σ_(j=0)^e [e,j]_q (−1)^(e−j) q^binom(e−j,2) F(j).
```
This is one finite sum per desired rank and applies to arbitrary many named blocks.

## Why it works

Condition on every earlier column. The earlier span W_h of block h has dimension d_h and lies in the earlier-target space of dimension L. The new m_h independent columns, modulo W_h, span a uniform m_h-plane in a vector space of dimension L+r−d_h. Uniformity follows by counting ordered bases and their lifts, a constant for every such plane. Future completions also have constant count for every current span, as every future allowed column space contains the previous one. For any specified j-plane V in the r current target rows, all block h projected columns land in V iff that uniform m_h-plane is contained in the inverse image of V, of dimension L+j−d_h. The ratio of two Gaussian binomials is exactly that probability. Independence across blocks gives F(j), the probability that their joint projected span lies in a specified j-plane. This conditional probability is independent of the earlier frames.

Subspace-lattice Möbius inversion on an e-plane changes this containment probability to the probability of equality with that e-plane. The lattice Möbius value on codimension k is (−1)^k q^binom(k,2), by the q-binomial theorem applied to the defining zero-sum recursion. Multiplying by [r,e]_q gives π(e). Because the conditional law is unchanged by all previous columns, the joint ranks in different layers are independent.

## Two answers from the same distribution

Put D=Σ_h d_h−L. The chance the residue frames admit *some* compatible lift is the product over layers of Σ_(e≥r−D)π(e). The chance an independent uniform compatible lift of the chosen random frames works is instead the product of
```
Σ_e π(e) Π_(i=0)^(r−e−1) (1−q^(i−D)),
```
interpreting infeasible factors as zero. This follows from the fixed-frame formula and the just-proved independence; conditional on the frames all normalized free entries are independent.

The difference can be strict even when every frame works. Take one high column and one low column in each of two blocks with lists (0,2), and target (0,1). At target level zero the low columns of both frames lie in the same forced nonzero line, hence e=1. At level one there are no same-level columns but one usable older direction after the first row is accounted for. Thus every frame allows a lift, while a random lift succeeds with probability 1−1/q. For target (0,0), the same frames instead succeed iff their projected lines differ: both probabilities are q/(q+1), since the normalized residue is already wholly determined at level zero.

These are ordinary lattice counts over a finite residue field. The formulas do not pick Frobenius-compatible residue frames or imply the source's product inequality.
