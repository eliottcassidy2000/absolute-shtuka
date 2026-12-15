# Order five: sharp root-ratio period 120, but the full-field hypothesis can need 2520

For integer recurrences of order at most five, **120 is the least universal ultimate zero-set period**, the same as for [order at most four](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9d094f5a52b5810c84f0346dd46863653bdf3636/sources/fermat-project03-order-four-sharp-uniform-period-120.md). Unlike order four, the released stronger grouping premise that the period kill *every ambient* root of unity cannot use 120. The distinction is observable already in explicit fifth-order characteristic inputs.

## Only actual root ratios can affect the zero-set grouping

Let α,β be distinct nonzero characteristic roots and suppose ζ=α/β is torsion. If the roots are in one irreducible factor of degree at most four, its own splitting field kills the ratio at exponent 120 by the small-order field argument. If the factor is irreducible of degree five, the equivalence relation by torsion ratio is Galois invariant on a prime transitive root set. One pair in a class forces one whole size-five class, and the [odd-prime-degree binomial proof](https://github.com/eliottcassidy2000/absolute-shtuka/blob/670828dff45111a2a29f7f1cfccfd6ff8f846a01/sources/fermat-project03-grouped-field-no-height-penalty.md) shows the factor is X⁵−c, so its ratios have order five.

For roots in distinct factors, if one root is rational their ratio generates a subfield of degree at most four; again its order divides 120. The only remaining size pattern not already covered by degrees at most four is a quadratic root α and a cubic root β. Put E=Q(α,β). Its degree is at most six. The only extra possibilities for the order of ζ beyond those dividing 120 are 7,9,14,18 (all have totient six). In those cases E=Q(ζ) is cyclic sextic. The cubic subfield is unique and real, so conjugation fixes β. Consequently
```
conj(α)/α = conj(ζ)/ζ = ζ^(−2).
```
The left side is in the quadratic field Q(α), since quadratic fields are Galois; the right side still has degree six, having order 7 or 9. Contradiction.

It follows that raising to L=120 groups exactly the roots with torsion ratios and leaves a nondegenerate quotient. On each residue class a nontrivial grouped exponential polynomial has only finitely many zeros by the usual nondegenerate result, while an identically zero class is wholly zero. Hence 120 is an ultimate period. Order four already forces 8,5,3 via actual zero supports, so 120 is sharp even after adding order five.

## Ambient torsion is a stricter interface

An order-five characteristic polynomial can have as its splitting field Q(ζ7) or Q(ζ9): take the product of the minimal polynomial of ζ+ζ⁻¹ and that of a generator of the unique quadratic subfield. The cubic and quadratic together generate the sextic cyclotomic field, but the inter-factor ratios cannot see its primitive order 7 or 9 by the argument above.

For completeness, the tight uniform exponent for *all* ambient roots of unity in order-at-most-five splitting fields is 2520=lcm(120,7,9). An intransitive subgroup of S5 either is supported in S4, or is a subgroup of S3×S2, hence has group order at most 12 dividing 12. Totient 12 cannot occur as an abelian quotient of such a subgroup: the only possible subgroup of order 12 there is S3×S2 itself, whose abelianization has order four. Thus only even totients 2,4,6 can occur in the intransitive case. For a transitive subgroup of S5, a Sylow-5 subgroup has order five. If it is normal, conjugation embeds the quotient into C4 (the centralizer of a 5-cycle in S5 is just that cycle group), giving C5 or a Frobenius subgroup with abelianization dividing four. Otherwise the subgroup has six Sylow-5 subgroups (there are only six in S5), so its order is divisible by 30. The only possibilities are 30,60,120. Order 30 is impossible: its action on four left cosets in S5 would have kernel of order divisible by five, but any normal subgroup containing a 5-cycle contains A5, since 5-cycles generate A5 (they generate a nontrivial normal subgroup of the simple A5). The order-60 and order-120 cases are A5 and S5, with abelianizations of order 1 and 2. Thus no other cyclotomic degrees intervene. Tightness comes from fourth-order fields containing primitive 8th and 5th roots, the cubic period-3 example, and the two sextic fields described above.

## Source consequence

For order four the sharp 120 can be used directly in the full-torsion premise of [M75280's w525530](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M75280.lean). For order five, using 120 requires weakening that premise to kill only torsion **ratios of the actual marked input roots**, which is enough for the grouping argument; otherwise 2520 fits the unchanged premise. This is a proposed source-local specialization, not a new Lean build or a quantitative estimate for the transient.
