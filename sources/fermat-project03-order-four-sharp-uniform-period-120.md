# Project 03: order four has sharp uniform period 120

The small-order specialization extends the [period-12 result for order at most three](https://github.com/eliottcassidy2000/absolute-shtuka/blob/0647aeaef3c3baa122546b1db44acf451885cbd3/sources/fermat-project03-order-three-sharp-uniform-period-12.md). For **order at most four**, 120 kills all roots of unity in the original splitting field, and is **the least common ultimate zero-set period** for all integer recurrences of this order. No fourth-order zero-bound estimate is being replaced here.

## Upper bound at the marked root-action interface

The splitting group G is a subgroup of S4. Its abelianization has order in {1,2,3,4}: subgroups of order at most four are immediate; a subgroup of order six is S3 (there is no element of order six in S4); one of order eight is dihedral Sylow 2; one of order twelve is A4; and the order-24 case is S4. For the order-twelve assertion, an index-two subgroup is the kernel of a homomorphism to C2, and all transpositions are conjugate and generate S4, so the only nontrivial homomorphism is sign.

If K contains a primitive mth root of unity, φ(m) divides |G^ab|. Hence m is one of 1,2,3,4,5,6,8,10,12, all dividing 120. As with the cubic case, this uses the actual splitting-root premise at [M50225](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M50225.lean), and fits the existing torsion hypothesis in the grouping declaration after parameterizing the universal period.

## Why eight really survives at order four

Fix ζ=e^(2πi/8). The integer trace sequence of 1+ζ has characteristic polynomial (X−1)^4+1. Its four roots are 1+ζ^j for j=1,3,5,7. Group them in conjugate pairs. For j=1 and j=3,
```
(1+ζ^j)^n+(1+ζ^(−j))^n = (1+ζ^j)^n (1+ζ^(−jn)).
```
Both pairs vanish for n≡4 mod 8. On every other residue class, the coefficient on the j=1 pair is bounded below in modulus by a fixed positive number, while |1+ζ|>|1+ζ³|. Thus for all sufficiently large n outside n≡4 mod 8 the trace is nonzero, by dominance. Its eventual zero support is exactly one residue class mod eight, forcing eight to divide any eventual period. Each term is integral because it is the trace of an algebraic integer.

## Why five and three are also necessary

The integer periodic word (0,1,−1,2,−2), repeated with period five, has sum zero over any five consecutive positions. Therefore it satisfies the order-four recurrence with characteristic polynomial Φ5=X⁴+X³+X²+X+1; only positions 0 mod 5 are zeros. The cubic sequence 2−ζ₃^n−ζ₃^(−n) forces period three as before. Thus any common eventual period must be divisible by lcm(8,5,3)=120. In each example the zeros are verified directly, rather than inferred from the mere presence of torsion ratios.
