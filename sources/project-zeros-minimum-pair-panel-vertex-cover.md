# Finding the smallest exact pair panel is NP-complete

The [prime-power cycle and reconstruction theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4a36c1947f86dbd9034b963d92ac2ced3a7fefe8/sources/project-zeros-oriented-cubic-prime-power-cycle-tests.md) checks a given pair panel by connectivity on the base layer and each nonempty prime-power layer. Optimization is different: given factored widths and an edge budget, deciding whether any panel of that size gives unique reconstruction (up to common translation) is NP-complete. This holds even for squarefree widths with each prime dividing at most three widths, and every pair available.

Let H be a simple graph on n≥1 vertices, the input to Vertex Cover. Use an extra anchor o. For each edge ij in H introduce two distinct fresh primes p_ij and q_ij. Put p_ij on widths i,j and q_ij on widths o,i,j. For each isolated i introduce another fresh prime on o,i. A width is the product of its assigned primes; the empty product is one. The primes can be chosen among the first O(n²) primes, whose values and products have polynomial bit length and can be found by a polynomial-size sieve.

Every H edge ij is forced by its two-vertex p-layer. The q-layer then connects iff at least one of oi,oj is selected: the chosen spokes at nonisolated vertices are exactly a vertex cover of the nonisolated part of H. The isolated spokes are independently forced. These choices also guarantee base connectivity, since each nontrivial component of H has an edge and thus a selected spoke. Extra edges neither replace forced edges nor repair a missing q-layer spoke. Conversely a vertex cover and the forced edges suffice. Consequently the exact minimum is
```
|E(H)| + (# isolated vertices of H) + τ(H),
```
where τ is the vertex-cover number. The proposed panel is verified in polynomial time by the stated connectivity tests, proving NP-completeness.

Example: H=K3 gives three forced side comparisons and an optimal choice of two spokes, for five comparisons total. This turns a local triangle into an OR constraint *only after* its opposite edge has been pinned by a separate two-chart layer. It clarifies the sense in which checking triangle consistency and choosing a minimum sufficient system of comparisons are different; it is not a result about cross-prime analytic existence or unrelativized PH noncollapse.
