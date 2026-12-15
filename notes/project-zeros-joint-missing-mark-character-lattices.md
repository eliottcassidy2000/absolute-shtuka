# Joint missing marks in the elementary-abelian rational character order

Extend the [one-omitted-mark calculation](https://github.com/eliottcassidy2000/math/blob/6f107c2db8a953e3b65039e28505a11b70874f96/research/ramanujan_project_zeros_elementary_abelian_character_mark_gluing.md). Fix the identity value and the visible projective line marks of G=(C_p)^r, and assume at least one integral character completion exists. The difference lattice of completions depends on the geometry of the omitted set, even though the rational Adams operations all see the same element order p.

## Small sets: one shared digit instead of independent p^r constraints

Let S be a set of m omitted marks, 1≤m≤p+1, in ambient rank r≥2. For the changes b_i in those line values, the exact lattice is
```
each b_i is divisible by p^(r−1);
Σ b_i is divisible by p^r.
```
Thus the Smith factors for inclusion in the m-coordinate integer lattice are p^(r−1) repeated m−1 times and one p^r. At p=3,r=2, losing two of the four line marks creates correlated mod-9 choices, not two independent mod-9 rigidities.

To prove this write b_i=p x_i (the sign convention for x is immaterial). The source's inverse incidence formula requires, for every hyperplane H,
```
Σ x_i − p Σ_(i in H) x_i ≡ 0 mod p^(r−1).
```
If one hyperplane avoids S and each point of S has a hyperplane that isolates it, the stated conditions follow immediately; they also imply all the congruences. For isolation, choose a linear functional vanishing at that point while avoiding the at most p other forbidden hyperplanes in the space of such functionals. At most p proper linear subspaces cannot cover a finite vector space: their union has size at most 1+p(p^(d−1)−1)<p^d for dimension d≥1. The only case when p+1 distinct forbidden hyperplanes cover the full dual is a pencil. Indeed the portions outside the first hyperplane of the other p have the same sizes and must be pairwise disjoint. Their pairwise intersections must then be the same codimension-two subspace in that first hyperplane. So the exceptional set S is exactly the full projective line. Every hyperplane sees either one or all of its points. Subtract the single-point equations to get all x_i equal mod p^(r−2). Their common residue is zero by a single-point equation reduced mod p^(r−2), since p+1≡1 mod p. The sum condition then follows. This proves the same lattice for the exceptional set too.

## Omit a whole subspace: exact induction law

Let the omitted marks be all nonzero lines of an s-dimensional subspace U. Then the difference lattice is exactly p^(r−s) times the rank-s rational character lattice with identity value zero, embedded by zero outside U. The forward inclusion is ordinary induction from U. For the converse, the complex character coefficients of a virtual character supported on U are constant on fibers of restriction of the dual group to U: its Fourier inner product uses only U. These integer constants give complex coefficients for a virtual character of U. They are invariant under the Galois action (restriction is equivariant), and each rational orbit sum is realized over Q by the cyclotomic representation of a quotient. Thus this character is rational, and its induction is the original difference. The same argument works for any subset contained in U if the remaining U marks are also held fixed.

In dimension s=3 the exact Smith factors in the ambient r are:
```
p^(r−2)    p(p+1)/2 times
p^(r−1)    p(p+1)/2 times
p^r        once.
```
In particular omitting the Fano plane in r=3 gives 2,2,2,4,4,4,8. For the calculation use the rank-three nonincidence matrix A. Its p-rank equals the dimension p(p+1)/2 of the homogeneous forms of degree p−1 in three variables: each column is evaluation of a (p−1)-st power of a linear form. Those powers span the forms by polarization, since all involved factorials of integers <p are units. Evaluation on projective points is injective, because vanishing there gives zero on all affine vectors and each exponent is <p. The inverse formula gives maximum Smith exponent 2 for A, and its determinant is p^((n+3)/2) for n=p²+p+1. These facts leave p(p+1)/2 factors of exponent zero, the same number of exponent one, and one of exponent two. Multiply by p for line-value changes and by p^(r−3) for induction.

The second result shows a genuine geometry effect: whole-plane erasure releases a lower digit that cannot appear with at most p+1 omitted marks. The computation is about the integral scalar character carrier, not a lift of the projective Lean adapter.
