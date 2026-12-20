# The finite-field Witt comparison splits at all cutoffs

[Euclid's presentation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5615470f389aafb555136956bca453f7925612b0/research/euclid-project11-finite-field-witt-translation-algebra.md) makes a relative construction possible. Fix f|g, put both coefficient algebras over F_(p^g), and write A_f(N)⊂A_g(N) for the span of translations whose parameters lie respectively in F_(p^f) and F_(p^g). The inclusion admits a weight-filtered algebra retraction, with the same rule at every cutoff N. This retraction cannot generally send individual large-field translations to individual small-field translations. This is a finite characteristic-p comparison, not an integral descent construction.

## Keep the lower leading terms, replace their representatives

Use Euclid's reduced operators E_I^(f), including his generator G_(l,r)^(f)=E_(p^r e_(l,0))^(f). With f|g, reduction of polynomial functions first at g and then at f equals direct reduction at f. Thus inside A_g(N),

    E_I^(f) = sum_(red_f J=I, each J_i<p^g, wt J<N) E_J^(g).

The non-leading terms have weight strictly above wt I. Present A_g(N) using the actual subfield generators G^(f) at r<f, and Euclid's original G^(g) at r≥f (omitting inactive weights in both cases). The new generators have the same leading terms as the old generators, and each satisfies the same p^depth nilpotence: the old upper generators do by Euclid's theorem, and the lower generators do in the subalgebra. All monomials of weight ≥N vanish by multiplicativity of the filtration. These relations give a map from the same truncated polynomial presentation of A_g(N). In each weight the associated graded map is the identity on the original generator monomials, so it is an isomorphism. Setting the upper generators equal to zero now defines a retraction. Its kernel is exactly the ideal they generate in these mixed coordinates. In the universal coefficient formula, raising the cutoff merely restores the omitted terms; lowering the cutoff commutes with both the change of generators and this projection.

This retains exactly the correct lower-field representatives, not just the terms carrying the right lowest weight. No compatibility between different intermediate subfields is needed for this pairwise splitting.

## Why this is not a projection of translation points

Already with one lane of depth one and 1<N≤p, write the coefficient weight as one. If a unital F_(p^g)-linear retraction sent every T_y to a genuine T_z with z∈F_(p^f), compare the coefficient of the degree-one translation operator. In particular at cutoff N=2, T_y=1+yD_1, and the retraction fixes D_1=T_1−1. It must send T_y to 1+yD_1, which is not a small-field translation for y outside the subfield. Splitting the linear span is therefore strictly weaker than splitting the chosen geometric points, even compatibly with every cutoff.
