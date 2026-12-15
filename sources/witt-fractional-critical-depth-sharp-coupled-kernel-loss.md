# At fractional critical depth, the sharp column loss grows with kernel rank

The [single-Smith-loss theorem at integer critical depth](https://github.com/eliottcassidy2000/math/blob/fd356cb7b1dc48c7a6df6ebda1ee78dbc6b6f96c/research/witt-ramified-critical-kernel-single-smith-loss_20261215.md) splits the normalized fixed projector integrally. At the top integer depth below a fractional threshold, its denominators can couple across different kernel generators. The [Smith spectrum of fixed-column marks](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ed2f12e09a07d55cd6087b069342519b9a35f8d3/sources/witt-fixed-column-smith-spectrum-and-frame-counts.md) measures that coupling.

Let R be a mixed characteristic complete DVR as in the critical-depth setting, with residue characteristic p and uniformizer π. Write e=v_π(p)=(p−1)a+r with a≥1 and 0≤r<p−1. Supposing a finite semilinear clock group has coefficient kernel K contained in I+π^a End_R(L), that kernel is elementary abelian; write b for its rank. If b≥1, any column fixed modulo π^k by the whole group admits an exact repair preserving max(0,k−a−br) digits. **The largest nonzero Smith exponent of the stacked linear kernel defects is at most a+br, and that bound is sharp for every b.** The unramified coefficient quotient adds no loss. The case r=0 recovers the preceding single-depth bound; r>0 already splits the spectrum in small examples.

## A projection bound with a remainder at each generator

Since 2a>a+r/(p−1), any finite-order commutator at depth 2a is trivial by the ramified torsion-free gate. Likewise u^p−I lies above that gate whenever u≡1 mod π^a: the binomial lower bound is min(e+a,pa), which exceeds a+r/(p−1). So K is elementary abelian. For b chosen generators, put X_i=(u_i−I)/π^a and set
```
F(T)=((1+π^a T)^p−1)/π^(pa)=T G(T).
```
This is an integral monic polynomial, with G(0)=p/π^((p−1)a), a unit times π^r. Indeed each intermediate binomial coefficient is divisible by p, and normalizing only subtracts (p−j)a from the coefficient at T^j. The X_i commute and satisfy F(X_i)=0. On the fraction-field module, G(X_i)/G(0) is the projector to its fixed space: it is identity on the trivial eigenvalue, zero on every other one. Their product P is the canonical projector onto the common kernel invariants, so it is equivariant under the original semilinear group, which normalizes K.

If every (u_i−I)v is divisible by π^k and k≥a+br, expand ∏G(X_i)−G(0)^b. Every term contains some X_i, so its application to v is integral and divisible by π^(k−a). Dividing by G(0)^b gives Pv−v divisible by π^(k−a−br), and Pv is integral. This also bounds the nonzero Smith exponents, since for the stacked defect matrix any nonzero exponent s would otherwise supply a primitive non-invariant direction fixed modulo π^s. The image Pv is still fixed modulo π^(k−a−br) by the quotient action: it differs from v at only that precision and already lies in the saturated kernel-invariant lattice. The quotient is unramified, so a trace-one scalar projector makes it exactly fixed without spending another digit. For k<a+br, the zero-column repair asserts no precision.

## A coupled tensor attains the bound

Let
```
A = tensor_(i=1)^b R[T_i]/(T_i G(T_i)),
w = product_(i=1)^b G(T_i),
L0 = A/Rw.
```
The b generators act by multiplication by 1+π^a T_i. They have exact order p, and w is fixed by all. The vector w is primitive since the monomial ∏T_i^(p−1) has coefficient one. Thus L0 is free, of rank p^b−1. Over a splitting field A has the independent full root sets of the b order-p operators, and w spans the unique simultaneous trivial character, so L0 and its dual have no exact fixed part. The quotient and dual representations have determinant one: each generator on A has pth roots with equal multiplicity, whose product is one for odd p; in the binary case with b≥2 it also has determinant one. Determinant one is not needed for the bound.

The image ideal ΣT_i A is exactly the span of the nonconstant monomials: reducing a monic relation with zero constant cannot produce a constant, and each such basis monomial is divisible by a T_i. Thus the linear coinvariant group of L0 is
```
A/(Rw+π^a ΣT_i A)
 = [R e_0 ⊕ (R/π^a)^(p^b−1)] / (G(0)^b e_0 + w_nonconstant).
```
The nonconstant part of the relation has a unit coordinate. Eliminating that coordinate leaves one factor R/π^(a+br) and p^b−2 factors R/π^a. The stacked defect on the dual L=L0^∨ has the same nonzero Smith factors by transposition: the dual generators use inverses, which only multiply each original generator difference by an invertible map. This gives exact sharpness and exhibits why the tensor axes must be coupled by removing the *one* common trivial character. Treating all generators separately misses the accumulated br. Over any totally ramified cubic extension of Q₃, for example, a=r=1. Two generators produce rank eight and Smith valuations (1,1,1,1,1,1,1,3), not just ones or a worst exponent two. One may add an unramified coefficient clock by letting it act only on scalars of a model defined over the fixed ring.

This is a sharp finite local comparison for unchanged clocks. The [pinned Witt frame completion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/06e6ea0ce2b6e4e569b9029e5fe0baa0845c88aa/sources/heraclitus-witt-frame-marked-frobenius-overlap-digit-gate-20261215.md) assumes neither this kernel nor an arithmetic comparison carrying it across primes.
