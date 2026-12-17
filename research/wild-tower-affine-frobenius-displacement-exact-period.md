# An integral affine Frobenius displacement gives exact orbit and field-descent periods

The [central wild tower analysis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a70740bbe9564ef3965e9103dc064f775099e26c/research/wild-cyclic-tower-finite-repair-versus-coherent-descent.md) assumes the unit character is fixed by Frobenius. Here is a second obstruction, visible **before** the central carry: an integral displacement in the kernel of the unit trace. It gives exact relative descent periods in real unramified local extensions.

Take F=Q_p for p odd and E/F unramified of degree h, with arithmetic Frobenius σ. Set ℓ(u)=log(u/ω(u))/p∈O_E, with ω the Teichmüller lift. The map from principal units to O_E is an isomorphism. Fix A∈O_E and z∈Z_p and consider the character
```
χ_A(u p^n)=Tr_(E/Q_p)(A ℓ(u))+n z.
```
If A is a unit, this is surjective on units: multiplication by A is an automorphism and the unramified trace is onto. Reducing mod p^r gives an actual totally ramified cyclic degree-p^r field by local reciprocity. Marking the character (rather than its kernel) makes its Frobenius period exactly the least d|h such that σ^d A=A mod p^r, by the perfect unramified trace pairing. Forgetting the marking changes that test to σ^d A=u A mod p^r for some unit scalar u, together with u z=z mod p^r.

## One perturbation family where forgetting the mark does not help

Take A=1+p^b B (b≥1), where B is an integral normal-basis generator chosen by lifting a normal-basis element in the residue field. Suppose p does not divide h. At depths r≤b every field descends to F uniquely. At every r>b, **even its unmarked field has full Frobenius orbit h**, so it descends to no proper intermediate unramified base. These statements also hold for their full tower in the sense that no smaller base supports it.

At r≤b the unit coefficient 1 is the trace from E, and the uniformizer coordinate descends uniquely since h is a unit mod p^r. At r>b, assume the unmarked multiplier test holds and reduce it mod p^(b+1). Since A≡1 mod p^b, the scalar satisfies u≡1 mod p^b. The test then says that σ^d bar B−bar B is a constant in F_p. Its trace is zero, but the trace of a constant is h times that constant, so it must be zero. A normal-basis generator has a full orbit; hence d=h. This argument on the single first visible grade rules out all higher-level descents, regardless of the central coordinate z.

## A finite test when the displacement is absent

For any A and any fixed d|h, the marked period test is exactly the valuation of σ^d A−A in O_E. If it vanishes at depth r, the marked unit chart descends mod p^r to the degree-d base: the invariant coefficients in the residue ring are precisely O_{F_d}/p^r under reduction (this follows by lifting invariant Witt digits, or from the unramified normal basis), and the trace factors in the tower. Only then ask for the scalar uniformizer coordinate w; its equation is (h/d)w=z mod p^r. This independently exposes the central carry of the earlier theorem. The proof uses the usual [local reciprocity and norm compatibility](https://kskedlaya.org/cft/sec_localrecip.html), plus finite-field normal bases and the unramified trace pairing.

For example E/Q₇ unramified of degree six, b=2, z=0 gives marked and unmarked descent at degrees 7 and 49, but six conjugate field classes first at degree 343. This is not the central dying-forms phenomenon: here a lower field still has a unique Q₇-form, but the next object is not even Frobenius-fixed.

The [gluing atlas A05/A11](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) distinguishes a surviving extension from its scalar approximation, and the [central carry note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bc6c799fbb7479fbd5dcb7170fd7d8fcfe02d171/research/wild-prime-degree-descending-intermediate-fields-and-killing-carry.md) separates the subsequent obstruction once the chart returns. The present claim is local and does not construct absolute shtukas.
