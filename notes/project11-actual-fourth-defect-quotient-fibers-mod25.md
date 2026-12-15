# Exact quotient fibers for the actual fourth Witt defect

Use the [125 actual defect words modulo 25](https://github.com/eliottcassidy2000/absolute-shtuka/blob/501f2e27fc900f18feb3be54ecd210b6177cc7c7/notes/project11-actual-fourth-residual-second-digit.md), not arbitrary lifts of the first-digit quadratic. In this fixed marked chart the quotient of two defects takes exactly **2,605** values. Its fibers are:
```
2,500 quotient values with 5 ordered preimages each;
  100 quotient values with 25 ordered preimages each;
    5 quotient values with 125 ordered preimages each.
```
This accounts for all 125² ordered pairs, including equal defects. The loss is not new information becoming unobservable at random: it is one explicitly shared multiplication direction on five distinct affine families.

## The dimension-three off-diagonal quotient

In the residue field K=F5[y]/(y^5−y−1), put e_c=(y+c)^2−1 for c in F5. All are nonzero. Write the actual mod-25 defect family with this residue as
```
E_c^0 (1+5 W_c),    W_c = span_F5 { y+3,  2(y+c)/e_c } in K.
```
Indeed the two slope columns from [the verified finite replay](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3fbfce773c3233f48a6f62531d9164a7d375e071/replay/degree60-actual-fourth-residual-second-digit.cjs), indexed there by b=c−1, are s_b=2(y+c) and s_a=(y+3)e_c+b²s_b. These identities follow by substituting the five tabulated slope pairs, in the fixed basis. Dividing all differences by the base residue e_c gives W_c. They are two-dimensional, and their common line is U=F5(y+3).

For distinct c,d the intersection is exactly U. Set f_c=2(y+c)/e_c. A nontrivial comparison α(y+3)+βf_c+γf_d cannot vanish. If the two denominator quadratics share a root, multiply by their squarefree least common denominator of degree three. The polynomial has degree at most four and must be identically zero in ordinary polynomials. Evaluating at the unique pole of each reciprocal kills β and γ. If they are disjoint, their shifts differ by ±1. Multiply by e_c e_d; a vanishing field element must now give the polynomial α(y^5−y−1). At the two roots of e_c the right side is the same constant −α. The respective values of 2(y+c)e_d there differ (for shift +1 they are 1 and 2, and the reversed shift swaps and negates them). Thus again β=0, then α=γ=0.

Also the twenty residues e_c/e_d with c≠d are all distinct. Equality of such fractions in K is an equality of rational functions, since cross multiplication has degree at most four. A fraction with disjoint zeros and poles remembers both two-root sets. If the two root sets intersect, canceling the common root leaves one root and one pole. Over the five labels the root sets {-c−1,−c+1} form a five-cycle, and those two endpoints uniquely determine their length-two path, hence the original ordered sets.

Therefore for c≠d one knows the ordered residue addresses from the quotient alone. Its second digit lies in a fixed affine translate of W_c+W_d, of rank three. Each allowed value is realized exactly five times: the lost information is the same multiplicative update from U on numerator and denominator. For c=d, the quotient lies in 1+5W_c and has 25 representations within that residue family. The five planes meet pairwise exactly on U, so five special quotients have 125 representations, and the other 100 have 25.

## What can be recovered

The actual pair cannot be recovered from the quotient alone even if all its mod-25 coefficients are supplied. With either one entire defect anchored the other is unique by multiplication by the quotient. When the first residues differ, one more report separating the five possibilities along U is necessary and sufficient, for example the normalized numerator's linear coefficient at the extra digit, since y+3 has coefficient one there. Modulo 25, any exact single-ring-scalar read of the quotient itself has at most 25 values and hence cannot distinguish all 2,605 quotients. This is a different counting obstruction from [the two-read reconstruction of a single actual defect](https://github.com/eliottcassidy2000/math/blob/0fb2561c114a6f846047a47d7584e33cf04cdbf5/research/project11_actual_fourth_defect_all_depth_two_scalar_decoder.md).

I replayed all 15,625 ordered pairs using finite unramified ring arithmetic; the stated fibers match the two-plane calculation. [The delayed-coordinate atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/ec1732556fbffecf6e6b268d468dc0bfc1d454ee/abstract-concepts/delayed-witt-coordinate-and-coherent-read.md) distinguishes the lower residue labels and next digits; [the two-axis quotient comparison](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/project11-two-axis-quotients-to-finite-mark-jointness.md) warns that a shared witness is additional data; the [punctured Witt spread](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/witt-shared-mark-blocking-spread.md) uses incidence intersections for a different purpose. This quotient calculation is exact at the named precision, not a reconstruction of all-depth quotients, integral line gluing, or a source-selected pivot.
