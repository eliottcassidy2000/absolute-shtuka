# Keeping the Roth output fixed trades the cap shift for one pole along the form

**Status.** A second exact local comparison to the [all-depth bounded graph transport](https://github.com/eliottcassidy2000/math/blob/9cea62b27c13ba40dd456decc56ee6eb65b2ef1d/research/absolute_shtuka_roth_all_depth_graph_derivative_bounded_membership_transport_20261215.md). That construction moves Z and has a small polynomial cap shift. This construction leaves Z fixed and has zero *rational* weight shift off the form divisor, with a sharp denominator cost when brought back to polynomials. It is not a free bounded-row operation.

## Normalized source-coordinate tangent

Let F be a binary form of degree d and f its reduction at a prime p>d. Assume f squarefree with no coordinate-axis factor. Use the [released Witt graph](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M75506.lean#L99-L116) and localize the input-coordinate ring at f(x₀,y₀). Then W=F(X,Y) is a Witt unit (its head is a unit). Over dual numbers define
```
X ↦ X + [ε] X · Y F_Y(X,Y)/(dW),
Y ↦ Y − [ε] Y · X F_X(X,Y)/(dW),
Z ↦ Z .
```
All operations except ε are in the finite Witt ring, and [ε]^2=0. The two first-order changes cancel in F exactly, so this fixes the whole Witt difference Z−F(X,Y), not just its zero scheme. They preserve the named raw/head axis ideals and kill powered-head monomials in characteristic p. On the unit projective chart write t=x₀/y₀. The induced derivation D has D(t)=t by Euler's identity. It does not shift either marked output register, and it is regular at any chosen residue evaluation with f nonzero.

If q_i denotes the first-order translation coefficient from the all-depth transport, the coordinate coefficients are
```
D x_i = [x₀ y₀ f_y/(d f)] q_i(x),
D y_i = −[y₀ x₀ f_x/(d f)] q_i(y),
D z_i = 0.
```
Giving f its homogeneous degree d, D has zero ordinary and balanced discounted *rational* degree shift: each input multiplier has degree one and q_i has degree p^i−1 in raw head units. This does not make the numerators cheap. With N=fD the polynomial input degree shift is d/p^(n−1) in normalized units, and the same for discounted weight when the input weights are balanced (multiply by λ if the balanced input weight is λ). The output shift remains zero and the graph difference is still fixed. Since Df=0,
```
N^j = f^j D^j.
```
Thus repeated differentiation grows no extra denominator beyond f per step. The factorial normalization for j<p is a unit and has identical costs. In a rationally localized version of the bounded branch recursion Leibniz preserves the marked generators; turning this identity into a polynomial statement recovers a different, degree-shifted recursion, not the released filtration for free.

## Sharpness and a test for a specified marked monomial

At the head level, any axis-preserving polynomial fixed-output derivation has δx=xA, δy=yB and equation A x f_x+B y f_y=0. The two displayed factors x f_x and y f_y are coprime: a common prime factor would divide d f by Euler, and on every simple nonaxis linear factor of f neither factor vanishes identically. Thus
```
(A,B) = h·(y f_y, −x f_x)
```
with h polynomial. Its logarithmic slope speed A−B is d f h. A nonzero solution costs at least degree d in the multipliers. Unit speed has the unique rational coefficients above and needs one pole; an unlocalized polynomial fixed-output tangent cannot have unit logarithmic speed. This is a restricted fixed-output rigidity result, not a lower bound for transports that move Z.

For iterates, choose any simple nonaxis branch over a splitting field, x₀=a y₀. N preserves it and induces c y₀^(d+1)∂_(y₀) with c=−a f_t(a,1)/d≠0. Consequently for the named head monomial x₀^m y₀^n the reduction of N^j is
```
a^m c^j · product_(i=0,…,j−1)(m+n+i d) · y₀^(m+n+j d).
```
For 1≤j<p choose m+n outside the j excluded residue classes; this exhibits a polynomial on which D^j has pole order exactly j. Hence the universal denominator f^j is sharp at every simple branch. Conversely for this named monomial, if the displayed arithmetic product vanishes mod p, the numerator N^j reduces to zero along *every* branch, and squarefreeness cancels at least one entire factor of f. This exact test distinguishes universal transport and the degree class of a specified read. For read factors with both exponents divisible by p, the derivation already vanishes identically.

At a marked nonroot p can evaluate each localized derivative without the denominator vanishing. At a root, clearing the pole can kill the marked value; geometric slope recovery alone still does not prove terminal nonvanishing.

## Cross-checks

* [Pure-head diagonal correction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7e22a73795eda3c2bf9746715c36108c39963b1f/notes/roth-diagonal-pure-head-witt-jet-mod-powered-heads.md) removes an unnecessary tail index for a local algebra. The new calculation concerns graph-preserving transport of a polynomial space, a different requirement.
* [Two-branch congruence](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e1c42e5495cc765bed990df86c99232b3fcf4e87/sources/project11-roth-fixed-frame-jet-two-branch-congruence.md) has a pole at branch contact when using a common interpolation. Here the divisor pole is necessary already for a single form when all output registers must remain fixed.
* [Component derivative budgets](https://github.com/eliottcassidy2000/abstract-structures/blob/6a0f9eab86763b99a137249ea9eef88d1c902878/abstract-concepts/witt-derivative-component-profile.md) distinguish index from output weight. Clearing the normalized tangent purchases input degree even when the output coordinates themselves stay unchanged.
