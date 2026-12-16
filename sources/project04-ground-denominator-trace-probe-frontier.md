# Project 04: optimal denominators compressed by trace probes

This extends [Heraclitus's canonical ground-denominator calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/be7f2e13cc2a60304f8f0438720f234bf81ba069/sources/heraclitus_project04_exact_ground_denominator_ideal.md), which points to the original M95360 Lean lines. The question here is different: once scalar clearing is possible, how many *ground rational functions* must be retained to certify the optimal polynomial multiplier? This is a standalone finite-separable coefficient-chart result.

## One trace in characteristic zero

Let K/k be finite separable of degree d, A=k[T_1,...,T_n], F=Frac(A), n>=1, and g in K(T_1,...,T_n). In any k-basis of K write g = sum_i b_i g_i, g_i in F. Let C be the monic (for a fixed monomial order) lcm of the reduced denominators of the g_i. A k-basis is also an A-basis of K[T], so a polynomial a in A clears g iff it clears every g_i. Thus C is precisely the canonical polynomial multiplier, coordinate-independently. This argument requires finite extension; it also gives a simple alternative to enumerating upstairs branches in that setting.

For each distinct irreducible f|C, put e_f=v_f(C) and consider the nonzero vector
  u_f = (f^{e_f} g_i mod f)_i  in kappa_f^d, with kappa_f=Frac(A/(f)).
Every component has a well-defined residue in the DVR A_(f); at least one is nonzero. By trace duality all k-linear functionals are weights of the form x -> Tr_{K/k}(beta x). The ground rational function Tr(beta g) has the full pole exponent at f iff the coefficient row of that functional does not annihilate u_f. This condition reads the leading polar vector, not the total degree or an arbitrary coefficient of Cg. For a collection of rows the lcm of their trace denominators is C iff at every f at least one row has nonzero pairing.

If k is infinite, a single row suffices. For an explicit finite menu, try rows (1,t,...,t^{d-1}) for (d-1)s+1 distinct values t in k, where s is the number of irreducibles in C. At each f the bad t are roots of a nonzero polynomial over kappa_f of degree at most d-1. If k is a number field, the menu t=0,...,(d-1)s works. In the same basis the weight is the linear combination of the trace-dual basis with those coefficients. This selects a trace that reads *all* maximal exponents, not just a trace that reads one chosen pole. For s=0 no probes are required to certify the polynomial denominator 1.

## Sharp finite-field frontier

Suppose k=F_q and s>=1. Put [j]_q=(q^j-1)/(q-1). Over all g with s distinct denominator factors and fixed coefficient degree d, the worst-case minimum number of trace probes (chosen after seeing g) is exactly
  max {j in [1,d] : [j]_q <= s}.
Here probes are exact and may be linearly dependent; dependence cannot help.

For the upper bound with r<d and s<[r+1]_q, the bad coefficient rows at f form a proper k-subspace H_f of the dual of k^d. Choose a line L_f in its annihilator in k^d. If an r-dimensional probe space W fails at f, then W is contained in H_f, so W^perp contains L_f. A (d-r)-dimensional space avoiding all selected lines suffices. Choose a maximal vector subspace U avoiding them. Every line in k^d/U must contain the image of a selected line: otherwise its inverse image extends U without meeting the selected lines. If dim U<d-r there are at least [r+1]_q such quotient lines, a contradiction. If r=d every nonzero polar vector is captured by the full dual basis.

For sharpness pick an r-dimensional space E in k^d. For each of its [r]_q lines choose a nonzero representative u_f and assign a distinct irreducible f in k[T_1] (there are infinitely many). For surplus factors reuse a representative. Regard u_f as a constant in K and take g=sum_f u_f/f; there is no cancellation between the distinct ground factors, and its f-polar vector is exactly u_f in the chosen basis. The common kernel of r-1 probes has dimension >=d-r+1 and intersects E nontrivially. It contains one of the named lines, so at least that f is missed. This realizes the sharp projective blocking obstruction by an actual rational witness. The finite geometry argument is the classical [Bose–Burton bound](https://www.sciencedirect.com/science/article/pii/S0021980066800078); the identification and realization by polar vectors are the application.

Example: for F_4/F_2 with theta^2+theta+1=0, take 1/T + theta/(T+1) + (1+theta)/(T^2+T+1). The three independent *projective directions* are all three lines of F_2^2 (not three linearly independent vectors). Every single trace loses one factor and two recover all three.

## Source boundary

Exact divisorial certification, with no Frobenius action assumed. In the original characteristic-zero clearing step one can construct C in ground coordinates, and the selected trace is an independent one-function certificate of its optimality; it does not replace Cg as the polynomial witness in the later coefficient test. The coordinate scaling may depend on K and on C, so this still gives neither a uniform height bound nor an absolute shtuka. Reduction at a bad prime may merge ground factors or kill their polar vectors; the finite-field statement is for the actual reduced input, not an assertion that reduction commutes with the characteristic-zero certificate.
