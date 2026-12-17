# The optimal adaptive Artin envelope has an unavoidable endpoint correction

This extends the scalar adaptive-grid paragraph in [the source-traced Artin bin note](https://github.com/eliottcassidy2000/math/blob/7c194e107d01a5fd98f060cde785fb1ab7dbcc50/research/heraclitus-artin-bin-mesh-factor-and-sharp-envelope.md). The original [M53280.w386475](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M53280.lean#L12-L21) uses a uniform mesh. The result below optimizes its scalar left-bin envelope, not the underlying arithmetic correlation.

## Exact second term

Fix X>0 and a positive C² function f on [0,X]. Let K_R be the minimum of Σᵢ (xᵢ₊₁−xᵢ)² f(xᵢ) over R cells. Put g=√f and L=∫₀^X g. Then

    K_R = L²/R + [L²/(2R²)] log(f(0)/f(X)) + O_f,X(R⁻³).

Equidistributing ∫g attains this expansion, so it misses the true optimal cost by at most O(R⁻³). For the Artin f, which is strictly decreasing under the source hypotheses, the second coefficient is strictly positive. Multiply by 730/c₁² for the original envelope normalization. This result fixes all outer parameters. It is not an error term uniform in those parameters.

## Proof

Allow repeated cuts to get a compact simplex. A minimum cannot have a zero cell: remove it and split a nonzero cell at a length ratio sufficiently close to its right endpoint. For an original cell of width h, shortening the first piece by t reduces its cost by (2ht−t²)f(a), while the added piece costs at most t² max f.

In any minimizing mesh the largest cell has width O(1/R). Indeed, some pair of adjacent cells disjoint from the largest has combined width O(X/R): among the disjoint neighboring pairs there are at least floor(R/2)−1 that miss it. Merge this pair and split the largest cell a fixed small proportion before its right end. Writing α=min f, β=max f, choosing t/h=α/(α+β) saves at least α²h²/(α+β) on that cell, whereas merging costs at most β times the squared combined width. Minimality gives the asserted mesh bound. The equal-mass mesh also has this bound since g is bounded below.

Use coordinate y(x)=∫₀ˣ g and write yᵢ=y(xᵢ), dᵢ=yᵢ₊₁−yᵢ, m=L/R and V=Σ(dᵢ−m)². Taylor expansion of x(y) gives, uniformly for h=x(y+d)−x(y),

    h² f(x(y)) = d² + k(y)d³ + O(d⁴),
    k(y) = −g′(x(y))/g(x(y))².

For either of the two meshes above, the quartic errors sum to O(R⁻³). Also Σdᵢ²=L²/R+V, and

    Σ k(yᵢ)dᵢ³ = m² ∫₀ᴸ k(y)dy + O(R⁻³ + R⁻³ᐟ²√V).

To see this, the weighted left sum Σk(yᵢ)dᵢ approximates ∫k to O(1/R) by Lipschitz continuity. Subtract m²dᵢ from dᵢ³ and use dᵢ(dᵢ+m)=O(R⁻²) and Σ|dᵢ−m|≤√(RV). The integral of k is log(g(0)/g(X)) by change of variables. The equal-mass mesh has V=0. For the minimizer, V−O(R⁻³ᐟ²√V) is bounded below by −O(R⁻³) by completing the square. These upper and lower bounds prove the expansion. In fact the same comparison shows V=O(R⁻³) at any minimum.

## Exact check and scope

For f(x)=(1+x)⁻², y=log(1+x), and one cell costs exactly (exp(d)−1)². Jensen proves the equal-mass mesh is the exact optimizer: K_R=R(exp(L/R)−1)². The cubic power of L in its R⁻² term agrees with the endpoint formula.

The source uses Δ=1/m in its integer-part identity and a common B in its correlation normalization. An adaptive arithmetic partition would need replacement identities and joint error estimates for both. The calculation here neither gives those identities nor recovers a global shtuka.

Three structural archive connections, not identifications:
- [Mondrian slicing](https://github.com/eliottcassidy2000/abstract-structures/blob/2f0a3a016113faf1dd0d3ff14baa782daeff3509/research/mondrian-width-bank-complete-census-through-four-panels-two-strips.md): a change of coordinates reduces a global geometry problem to a one-dimensional bank with a residual endpoint/denominator check. Unlike integral Mondrian coordinates, the adaptive cuts here may be arbitrary reals.
- [Gilbreath live blocks](https://github.com/eliottcassidy2000/abstract-structures/blob/30b5b363e0dc06ec0ca685b8eb91661caf68d43e/research/gilbreath-cap-five-one-extra-prime-exact-live-block-horizon.md): a reanchored coordinate straightens the advance without killing seam constraints. Here reanchoring by cumulative √f straightens the leading optimization but retains a nonzero endpoint penalty.
- [Collatz terminal spill](https://github.com/eliottcassidy2000/abstract-structures/blob/38469771629dff8dbf394fbcaf047a9ca97dd9bd/research/collatz-terminal-guard-sharp-integer-valued-polynomial-degree.md): a sharp relaxed-model bound is useful only with the realization caveat attached. Integer-valued readouts may not be legal inverse tapes, just as adaptive scalar cuts may not be legal Artin bins.
