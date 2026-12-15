# Triangular torus sharing: exact axial and full translation costs

Compare the [square King torus](https://github.com/eliottcassidy2000/math/commit/79c15b7f0b8bc7b5940cac8ef0fbdc2b5de89ce8) and its [one-axis orbit formula](https://github.com/eliottcassidy2000/absolute-shtuka/commit/1dbd0b72a7145a7f157b3d5473451919f48e8c5c). On Z_n x Z_m, take the two triangles of each unit square cut by the same northeast diagonal, and tag each triangle at coefficient cap one. The forbidden equal-color differences are ±(1,0), ±(0,1), ±(1,1). This differs from square tags by dropping one family of diagonals. Assume n,m>=3.

## One horizontal translation

Let p be the least prime divisor of n, b the least divisor of n at least three, and c_m the least divisor d of n satisfying d>=4 or d=3 with 3|m. Missing divisors count as infinity. The exact minimum number of classes preserved as a partition by horizontal rotation is:
```
m even:  min(2p, c_m).
m odd:   min(3p, p+b, c_m).
```
The horizontal generator permutes color classes. Each row traverses one permutation orbit, of length d>=2 dividing n. Different color orbits cannot conflict between neighboring rows. On the same orbit an upward row step must have phase increment outside {0,1}; reversing the diagonal merely reverses the sign convention. For d=2 there is no such step, for d=3 the only step is 2 and closes precisely when 3|m, and for every d>=4 there is a directed closed walk of each length m>=3. Indeed there is a 2-cycle by taking steps 2 and d−2, and a 3-cycle by taking (2,3,3) for d=4, (2,4,4) for d=5, and (2,2,d−4) for d>=6. All m>=3 are sums of twos and threes.

Two distinct color orbits suffice by alternation on an even row cycle. On an odd row cycle they require at least one same-orbit adjacency, hence one orbit of size at least b; a single permissible same-orbit step followed by alternation achieves p+b. Three smallest orbits always suffice by a 3-coloring of the row cycle. This proves optimality, because any coloring uses one, two or at least three distinct orbits.

## Full translation

The exact minimum is
```
min(least_prime_factor(n)*least_prime_factor(m),
    min { a : a|n, a>=3, gcd(a,m)>1 }).
```
A translation-invariant coloring partition is a coset partition. A preimage lattice has Hermite basis (a,0),(b,c), 0<=b<a, with a|n, c|m, and a|b(m/c); the class count is ac. If c>=2, only a>=2 is needed to exclude the forbidden horizontal step. If c=1, b cannot be 0 or 1 modulo a; the allowed multiples of a/gcd(a,m) contain such a b precisely when a>=3 and gcd(a,m)>1 (choose b=2 when the step is one). This proves the formula.

The square requires a>=4 in its corresponding one-orbit and full-lattice tests. In particular the square and triangular models already differ on a 3x3 torus: the triangular full translation price is 3 (the map i+j mod 3), whereas the square requires 9. For 5x8, preserving order-5 horizontal translation costs 5 in both models. Preserving order-8 translation costs 4 in the triangular model (a four-phase orbit closes in five steps) but 6 in the square model. Full translation symmetry still costs 10 in both models. No equivalence to an unrestricted plane coloring or a global selector envelope is asserted.
