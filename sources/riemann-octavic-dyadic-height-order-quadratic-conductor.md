# Below its dyadic conductor the octavic height order is literally quadratic

Keep a nonzero even integer beta, b=v_2(beta), the maximal dyadic quartic order O, and the height order B=Z_2[x] with x=R(z)−beta+4 from the [exact maximal-basis and Smith calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e77cf14ec191839d6c7d40791948bd40acd2df7e/sources/riemann-octavic-dyadic-maximal-basis-and-height-order-smith.md). The conductor of B in O is **2^(b+1) O**. Moreover
```
  B / 2^(b+1) O  ≅  (Z/2^(b+1))[X] / (X²+beta X−18),
```
via X↦x. Thus the two equal Smith losses are not just a count: at and below that digit cutoff, the height order actually presents as a quadratic Eisenstein algebra, whereas the signed carrier generates a quartic field.

## The conductor is forced by the two equal slots

The computed cokernel O/B=(Z/2^(b+1))² shows 2^(b+1)O is contained in B. Let C be the conductor, the largest O-ideal contained in B. Since O is a DVR with uniformizer pi=t³/4, the only possible larger conductor must contain pi^(4b+3) O, the next larger ideal. The element 2^b t has valuation b+3/4 and lies in this latter ideal. But it does not lie in B.

For an explicit check, use the maximal basis 1,t,e_2=t²/2,e_3=t³/4. After clearing constants the three nonscalar height generators have columns
```
  (beta−1,−3,2),   (−beta,beta,0),   (2 beta(beta−3),0,0).
```
To express 2^b t, the e_3 coordinate first forces the coefficient of the first column to be zero; the e_2 coordinate then forces the coefficient of the second to be zero. The last generator would require division by 2 beta(beta−3), of valuation b+1. This proves C=2^(b+1)O exactly.

For comparison, the **joint** order Z_2[z,x] has conductor pi² O: it contains the full valuation-two part of O by the displayed maximal basis and its only missing residue is in degree one (pi itself). So retaining the signed generator genuinely lowers the depth of the blind part.

## Quadratic presentation at the conductor

The height generators modulo C are generated as a module by 1 and x: the third column above vanishes at precision b+1, and the second column is beta times the first modulo 2^(b+1), since their difference is even after dividing by beta. Equivalently x is primitive on the t and e_2 coordinates and O/B has two equal slots, so this is a free rank-two module over Z/2^(b+1).

From the explicit maximal-basis formula,
```
 x = 2e_3−3e_2+(beta−1)t−(beta−2),
 x² = beta(e_2−t)+beta²−8 beta+18.
```
The element e_2−t+x is divisible by 2 in O, and beta²−8 beta is divisible by 2^(b+1). Thus x²+beta x−18 vanishes at the conductor. The monic quadratic quotient has the same order of magnitude (exactly 2^(2b+2) elements) as the free module just identified, so the induced surjection is an isomorphism. Since beta is even and 18 has valuation one, this is the reduction of an Eisenstein quadratic.

This statement is about the finite height read in the named dyadic chart. It is not a new power-lift criterion, a Lean verification, or a global shtuka comparison.
