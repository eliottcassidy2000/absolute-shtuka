# Select the orientation row without changing the membership comparison

Use the [two candidate rows](https://github.com/eliottcassidy2000/math/blob/bc7564f44ee800d3c44c5dc59427fa058400c9c3/research/project11-marked-three-coset-optimal-order-bank.md) for p≥7: L2=N2+2N3 and L3=N2+3N3. Let a=S/3 be the mean of the known unordered names, d their smallest pairwise collision depth, and t_i=(N_i−a)/p^d. The choice uses just the symmetric mark

    V = ∏ t_i.

If V=0 mod p choose L3; otherwise choose L2. In fact L2 can miss a 3-cycle among distinct residues exactly when the three residues form an arithmetic progression up to order: two coordinates of the cyclic differences must agree. Centering means an arithmetic progression is equivalent to one centered residue being zero (as p>3). For a repeated residue among the normalized t_i, both rows work by the cited argument, so this rule remains valid. The mark V comes from the unordered cubic directly:

    V = (P − aE + 2a³)/p^(3d).

It must be evaluated with its actual lifted marks or certified residues after division. Hence the selector can be computed from the preexisting unordered answer; it does not use an observed order. Add the chosen output row *after* the shared membership equalizer, making no changes to the factors or their membership coordinates. Equivalently on the normalized residue chart one may use L2 + (1−V^(p−1))N3, with the selector bit lifted as a coefficient when taking the higher precision read. This last expression is not an integral polynomial in the unnormalized original names across all collision depths.

## Why the normalization cannot be eliminated by a universal polynomial

Let F(N1,N2,N3) be any fixed polynomial with p-integral coefficients, even if nonlinear. Set N_i=a+p^d t_i with d≥1. Mod p^(d+1), F depends on their order only by the linear row ∇F(a,a,a)·t times p^d; the constant is independent of order and all quadratic errors are divisible by p^(2d). Any fixed linear row fails for some triple of distinct t residues: if two gradient coefficients agree it misses a transposition; otherwise the orthogonal direction in the sum-zero plane has three nonzero entries and is the direction of a 3-cycle on some distinct residue triple. Choosing the common center to be a unit gives three legal unit names. Thus no fixed integral polynomial on the named unnormalized names works universally at the sharp first digit on every equidistant collision. This is a sharp obstruction for a *single universal polynomial*, not for a choice based on the unordered coefficients.

The member equations remain the same because the selection is downstream of membership. This establishes a marked comparison in the split coset fixture. It does not establish that the intact Project 11 evaluation grants the unordered coefficient to the required precision or exposes the selected extra output.