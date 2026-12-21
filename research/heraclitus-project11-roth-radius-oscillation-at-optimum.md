# The optimum of the source Roth height keeps its radius oscillation

Fix the degree (d\ge3), preserve the source approximation exponent (2+11/(12T)), and optimize the concrete, **unrounded** height multiplier (C_0) over admissible dimension and step. Let
```
c = 4(12/11)^2 ln d,   N = cT^2,   L = log_2 N,
A = 2·45050·600·1680 = 90820800000,
Z(T) = sqrt(L) [ min(log_2 C_0)/(A N^3 L^2) - 1 ].
```
Then the set of subsequential limits of (Z(T)) is exactly **[1,3]**, and its limiting distribution under logarithmic sampling of the positive integer (T) is uniform on [1,3]. In particular there is no constant second coefficient, even after optimizing both registers. This is a statement about one explicit source-bound family, not a lower bound on the true effective Roth height.

## Source ledger

* [Original threshold, M00090:25–73,98–109](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M00090.lean#L25-L109) uses `w761092 w257939 3 2` and its auxiliary height, not the separate generic bound in the index alone. The matching [reading-edition layers](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/PrimeSelection/L/LiftBoundReductionStatements.lean#L12-L19) spell out `logRadius`, `auxiliaryHeight`, and `enlargeGrowth`; [explicitGrowth](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/f43740422600d2ee86e973ff98fc44bd437d142e/Edition/P/PrimeSelection/T/TowerBoundAssembly.lean#L8-L11) supplies the factor (600\log_2 x) and outer scale (45050n+O(1)). The reading-edition head was unchanged at the inspected revision.
* The [concrete leading-term calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/547b2e683e1257e33e3d141f491aa1f4fa5fbc36/research/heraclitus-project11-roth-concrete-height-constant-leading-term.md) records the full expression; the [admissibility and selector reconstruction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/22b40ef2277425984abcbba6dfa1e5c24bad3b26/research/heraclitus-project11-roth-optimal-step-logarithmic-asymptotic.md) gives the uniform dimension and index bounds. The integer register here is from the original height, separate from the selector index.

## Two-sided comparison

Put (b=\log_2 n) and (u(n)=\sqrt{\log_2(1260n)+1}). For real (x\ge0), `floor(sqrt(floor(x))) = floor(sqrt(x))` by comparison with integer squares. Thus the radius is exactly
```
rho(n) = 2 floor(u(n)) + 3
       = 2 u(n) + 3 - 2 {u(n)}.
```
Its square is (4b+4\sqrt b(3-2\{u(n)\})+O(1)). The dominant term in the source log multiplier is
```
P(n) = 2·45050·600·2·210 · n^3 (floor(log_2 n)+2) rho(n)^2.
```
For every admissible index this is a lower bound: retain only the explicit power of two in the auxiliary height, the square of that height in the input to `explicitGrowth`, its factor 600, the lower bound (45050n) for the outer exponent, and the final square. At any competitor with (n\sim N) and (\log_2 k=O(n\log n)), the terms dropped total (O_d(n^3\log n)). Indeed the product part of the auxiliary-height log is (O(n\log k+n\log n)); the amplification log is (O(n\log k)); the 3-power in the frame contributes (O(n^3)), and the (O(1)) correction to the outer exponent costs (O(n^2\log^2 n)). Additive terms inside the large positive products cause at most bounded log errors at their respective levels.

Every admissible dimension is at least (N(1-O_d(1/T))). Take an integer (n_-) at that bound, and take (n_+) to be the first admissible dimension with step (m=\lceil T(\ln T)^2\rceil) for large (T). The pinned frontier gives (n_+=N(1+O_d(L^{-2}))) and the selector gives (\log_2 k=O_d(n_+\log n_+)). By monotonicity of (P) in (n), the actual optimum lies between (P(n_-)) and (P(n_+)+O_d(N^3 L)). At both ends,
```
sqrt(L) [ P(n)/(A N^3 L^2) - 1 ] = 3 - 2 {u(n)} + O_d(L^(-1/2)).
```
In particular the factor (\lfloor\log_2 n\rfloor+2) leaves a smaller-order error than the radius register. Moreover (u(n_\pm)-u(N)=O_d(L^{-5/2})). Away from that sized neighborhood of integer phases, the two ends therefore agree to (o(1)): the optimum is (3-2\{u(N)\}+o(1)) in the normalized register.

## Which phases occur?

The increasing unrounded phase (u(N)=\sqrt{2\log_2 T+\log_2(1260c)+1}) tends to infinity and its increments on the integer (T)-grid tend to zero. It crosses every fixed fractional target strictly between 0 and 1 arbitrarily closely at large (T). This gives every limit strictly between 1 and 3; a diagonal sequence gives both endpoints. The uniform bounds from the two envelopes rule out any other limits, including along the jump strips.

For logarithmic sampling, use weights (1/T) divided by the harmonic sum up to (X). Under (v=\ln T) the phase is (u=\sqrt{a v+b_0}), (a=2/\ln2). The weight on a phase subinterval of ([j,j+1]) is proportional to the integral of (u\,du), so a fixed fractional interval gets its length fraction plus (O(1/j)) in each complete period. Incomplete end periods have relative mass (O(1/u(X))). Integer sampling gives the same limit: for a fixed fractional interval each continuous preimage interval in (T) has harmonic-versus-integral error (O(1/T_{\rm left})), summable over the periods with exponentially growing left endpoints. The small jump strips have vanishing logarithmic mass (first majorize by any fixed interval around the endpoints, then shrink that interval). Thus the affine read (3-2\{u\}) has the claimed uniform law. This does not assert a uniform law for unweighted sampling or a result for the rounded published multiplier.

No modified Lean build, arithmetic transfer beyond the stated source-bound family, or absolute-shtuka definition is claimed. The concrete dependency is a square-index carry in the archimedean height assembly, not a new prime-local comparison axiom.
