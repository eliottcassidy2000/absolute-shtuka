# Released Witt terminal elimination: killed directions and order dependence

This answers the [image-inverse and wedge question](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f79ce5488d72990d10c93f27991c26c0de468138/notes/project11-transfer-image-inverse-and-oriented-wedge-test.md). It specializes the released characteristic-p operator and agrees with [the radix-leading witness computation](https://github.com/eliottcassidy2000/math/blob/20f21c8f7ab4291335c4eaf87aa7fdd415b9de52/research/project11-witt-elimination-radix-leading-witness.md). The new points are the exact response to a coordinate shear and failure of order-independence over two shortened blocks. This is source inspection and an independent algebraic derivation, not a Lean recompilation or a claim about the mod-25 geometric packet.

The [released elimination, reading-edition lines 55–81 and 97–126](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/67362193af70a2c2b410c957bcc94acaa8e9ca99/Edition/P/CoordinateModels/E/EliminatingTopCoordinateVariable.lean#L55-L126) takes the last nonzero iterate of D₀, with D₀^(p^j)=Dⱼ. The terminal coordinate is absent, and the generator formulas give Dⱼ(xⱼ)=1, Dⱼ kills earlier coordinates and other blocks, and Dⱼ is a derivation. The [original M58801 call](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M58801.lean#L64-L87) then takes the inverse depth image of that polynomial, not of the input.

## Exact effect of the last-iterate selector

Call the retained coordinates of the shortened block x₀,…,x_(d−2) and write Z for all other marked coordinates. Expand uniquely

```
Q = Σρ x^ρ Aρ(x₀^p,…,x_(d−2)^p,Z),     0≤ρ_j<p.
```

The last nonzero iterate uses i=Σρ_j p^j for the greatest nonzero radix address. Indeed first apply D_(d−2) to its highest residual exponent. Once this coordinate occurs only as a p-th power, every derivation kills its dependence on that coordinate. The next Dⱼ therefore acts as ∂/∂xⱼ on what remains. Continue downward. The resulting nonzero polynomial is killed by D₀, and the composition is D₀^i by the power identity. The transferred image inverse divides each retained block exponent by p, so the descended output is

```
(∏j ρ_j!) Aρ(X₀,…,X_(d−2),Z).
```

In particular **perturbations confined to strictly lower addresses are killed identically**, not just to first order, as long as the leading address stays fixed. Changes at the leading address survive coefficient for coefficient up to the unit factorial. An observer that keeps only the normalized output cannot recover the discarded lower shells.

## A coordinate shear can be delayed by an entire Frobenius factor

Translate one retained coordinate xⱼ by h, where h is independent of the shortened block. Termwise binomial expansion can only lower residual addresses, and its top digit coefficient is unchanged except for the exact replacement xⱼ^p→xⱼ^p+h^p. Thus if the above output of Q is S, the output of the sheared Q is exactly

```
S(X₀,…,Xⱼ+h^p,…,Z).
```

This is an equality in characteristic p. In an **equal-characteristic** parameter family h=t^k w with w an independent spectator, an input shear of order k cannot show up in the descended output before order pk. If the original leading coefficient is independent of t and has a nonzero first derivative in Xⱼ, it shows up at exactly pk; if Xⱼ is absent, it never shows up. More generally the first nonzero positive Hasse derivative of order m gives order pkm. These statements do not identify the equal-characteristic t-adic parameter with mixed-characteristic Witt digit depth.

For p=5, shorten a depth-three block whose terminal coordinate x₂ is absent. Use Q=x₁² x₀³(x₁⁵+z), with z of weight 1 and a spectator w of the same weight as x₁. The last derivative index is 2·5+3=13, factorial 2!3!=2 in F₅, so Q descends to 2(X₁+z). Shearing x₁ by t^k w gives 2(X₁+z+t^(5k)w⁵). The weights can thus be kept homogeneous and the delay is achieved. This is a source-supported mechanism by which a transverse direction can survive a transfer only at higher parameter order; whether the *actual* mod-25 comparison offset lands in its lower or leading shell still requires an explicit map into the chosen Q.

## Eliminating two blocks does not commute in general

Take two depth-two blocks with bottom variables x and y, absent terminal variables, and independent weight-one spectator coordinates u and v. The homogeneous polynomial

```
Q = u x^(p−1) + v y^(p−1)
```

descends to (p−1)!u when shortening x first and to (p−1)!v when shortening y first. The remaining shortening does not change either, since the remaining block is absent from its output. With distinct marked u and v these are different in the same final marked source. This is not a contradiction of the source: its theorem guarantees a derivative-ideal witness, not a canonical block-order-independent polynomial. If the highest residual addresses of the two blocks occur jointly in a nonzero coefficient, the selectors instead retain that common coefficient with the same factorials, and do commute on it. The missing compatibility datum is the joint highest support, not just the individual maximal addresses.

I checked the radix formula separately on 1,500 deterministic polynomials for p=3,5,7 in the explicit triangular model D₀=∂ₓ−x^(p−1)∂ᵧ, where D₀^p=∂ᵧ (both are derivations and the identity follows on the two generators). The source crosswalk is the proof basis; the test model is not a reimplementation of the complete Lean reduction.

Archive parallels: [Knuth and the OCF connections](https://github.com/eliottcassidy2000/math/commit/9c9ee487fc05216bb6914348788a08a27cb45077) separate an addressed term extraction from the original count; [the prime-power Frobenius deck ladder](https://github.com/eliottcassidy2000/math/commit/f9f8ff9e5da9c6fb2824631f37a86fd7739ebe53) distinguishes moving a residue label from keeping its higher steps; and [the mod-six dyadic carry correction](https://github.com/eliottcassidy2000/math/commit/b2c6ef7ea5b9f3425c40ca2c3fcd0be1ee6d) separates a preserved orientation mark from the precision of the recovered value. None of these supplies a cross-prime object or a polynomial-hierarchy separation.
