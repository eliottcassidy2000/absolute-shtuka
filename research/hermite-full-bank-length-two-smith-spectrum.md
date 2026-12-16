# Full Smith spectrum for the length-two Teichmüller jet bank

The [largest-loss theorem](https://github.com/eliottcassidy2000/math/blob/cd706571cd7dfdcbf71dd147253a3901ada04474/research/hermite-full-teichmuller-cluster-sharp-largest-smith.md) gives the worst precision cost for the full cluster. For length two, a multiplicative Fourier split gives **all** Smith slots, at every prime and depth.

Let q=p^f, let R be the unramified DVR with residue field F_q, and put d of valuation k≥1. Read f(d b), f'(d b) for every Teichmüller representative b including zero, on polynomials of degree <2q. There are two unit factors. The remaining 2(q−1) valuations, sorted if desired, are the following two for every n=2,…,q (use Q=q−1 and μ_n=min(k,v_p(n))):
```
(n−1)k+μ_n,     (n+Q)k−μ_n.
```
In particular over Z_3 at marks 0,3,−3, the whole list is 0,0,1,3,4,4. The same valuations apply to 0,3,6 by the integral affine change x↦x−3.

**Proof.** The zero mark splits off unit pivots for the constant and linear terms. Subtract their exact contributions at all remaining marks. Multiply the derivative row at each b≠0 by the unit b. On the value rows and on the rescaled derivative rows take the multiplicative DFT on all Q roots of unity; it is an integral isomorphism, since Q is invertible and distinct roots differ by units. A degree-j monomial now appears in just the character j mod Q, on both sides. For a residue represented by n∈[2,q], the two columns have degrees n and n+Q and form the block
```
[d^n        d^(n+Q)          ]
[n d^(n−1)  (n+Q)d^(n+Q−1)  ].
```
The smallest entry valuation is (n−1)k+μ_n because Q≥1. The determinant is Qd^(2n+Q−1); subtract the smaller valuation to get the larger one. Block Smith forms concatenate. The maximum occurs at n=q: it is (2q−1)k−min(k,f), equal to the cited largest-slot formula. The calculation uses whole-bank Fourier characters and exact integral operations; it does not identify the source's Witt packet with this bank.
