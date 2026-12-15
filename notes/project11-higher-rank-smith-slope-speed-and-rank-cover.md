# Higher-rank pivot digits: sharp switching speed and a rank-metric repair bank

Combine [Poincaré's sharp slope clock](https://github.com/eliottcassidy2000/math/blob/f42517e14e2eb2fadfde298bc4d5c2ebe6d0f33d/research/project11_higher_smith_pivot_digits_exact_switching_clock.md) with [the residue Grassmannian pivot clock](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1cb698ff1cd2b6fe00c450171d9c5ec9a71e1a11/notes/project11-grassmannian-rotating-pivots-exact-and-one-digit-banks.md). Use the same shortened two-cycle with primitive rank-r first edge and return domain R^d, where 1≤r<d. Let φ:R^d→R^r be split surjective. At a marked date prescribe the lattice
```
K(g,φ)=π^g {x : φ(x)=0 mod π^h}.
```
Its visible datum is the split rank-r row summand modulo π^h, not its chosen basis.

## Exact time and length at a marked date

For two such summands, let c be the largest k≤h at which their reductions agree modulo π^k. Then changing from one to the other needs at least **2(h−c)** further precision digits, and a single integral shortened return attains these consecutive switching bounds for any prescribed finite itinerary.

Indeed, the cross-map φ on ker ψ vanishes modulo π^c exactly when the two row summands agree to that depth. In coordinates splitting ψ, this is just divisibility of the coefficients on its complementary kernel; the other block must be invertible mod π once c≥1, as φ is primitive. The nested lattice laws K_(n+1)⊂K_n and πK_n⊂K_(n+1) now imply
```
g'−g ≥ h−c,        Δn−(g'−g) ≥ h−c.
```
First compare primitive complement vectors in the new kernel and in the scaled old kernel. The scalar-scale inequalities with right side zero already follow from r<d, because each kernel contains a primitive vector before rescaling. Then apply the same cross-map criterion in the two directions.

For the matching construction, put g_1=0, let g rise by h−c at each switch, and set n_i=2g_i+h. In each independent marked block place the r rows π^g_i φ_i and in a second block place the d coordinate forms times π^(g_i+h). In both blocks let the incoming leaf kill π^n_i in each coordinate. At its own date the second block forces the global scale, and the first exactly the prescribed split summand. Every foreign second block imposes at most the current scale. A foreign first block imposes at most max(0,g_i+h−|g_i−g_j|) digits. Prefix agreement gives an ultrametric, so |g_i−g_j| is at least the prefix distance h−c_ij, and the foreign first block also vanishes on K(g_i,φ_i). This constructs all the marked kernels in one integral chart.

For a competing split quotient f, take the invariant valuations ν of f restricted to ker φ, padding missing directions with ν=∞. The **loss from the optimal saving** at that date is
```
sum_j max(0,h−ν_j).
```
In fact f(K(g,φ))=π^g(f(ker φ)+π^h R^r); the loss is the length of the image of that cross-map modulo π^h. Exactness requires agreement of all h digits. A budget of one lost length unit first forces agreement through h−1, then permits a *rank-one* difference at the final digit, rather than permitting every last digit to vary.

## Exact binary rank-two example

Take d=4,r=2 over residue F₂. For h≥2, the number of mandatory marked prefixes through h−1 is 35·16^(h−2): a residue plane has 35 choices in F₂⁴, and each layer of lifts of a split plane consists of 2-by-2 graph matrices over F₂. Within a fixed prefix, the final-step cross-map is π^(h−1) times the difference of the two graph matrices (up to choice of basis). A bank with loss at most one therefore needs a rank-metric radius-one cover of M₂(F₂) in *every* prefix.

The exact cover number per prefix is **three**. For the upper bound choose centers with second column zero and first column among any three of the four vectors. For any queried matrix with nonzero second column b, some center's first-column difference belongs to span(b), because three points meet both cosets. If the second column is zero no test is needed. For the lower bound translate one center to zero, and by left/right base changes put the other center D into its rank-normal form. When D has rank one, the anti-diagonal permutation matrix is invertible both before and after subtracting D; when D=I a matrix with characteristic polynomial t²+t+1 has the same property; rank zero is trivial. Hence two centers miss some matrix.

Thus for a clock visiting all split rank-two summands of depth h, **one-unit loss requires 3·35·16^(h−2) fixed repairs, versus 35·16^(h−1) for exactness**. At h=2 that is 105 versus 560. These optimize the marked dates; this note does not assert the same approximate bank is optimal or sufficient on every *intermediate* date of the clock. The time bound itself is attained at each consecutive marked switch. The [rank-one all-depth approximation result](https://github.com/eliottcassidy2000/math/blob/6efb435f85516817fdb369166e821cd654b61314/research/project11-deep-pivot-clock-approximation-frontier.md) has a different, prefix-only loss metric.

The [marked integral lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) and [two-axis comparison](https://github.com/eliottcassidy2000/translations/blob/main/absolute-shtuka/project11-two-axis-quotients-to-finite-mark-jointness.md) motivate keeping full cross-maps rather than separate dimensions. The [punctured Witt spread](https://github.com/eliottcassidy2000/each-problem/blob/main/absolute-shtuka/witt-shared-mark-blocking-spread.md) is another common-bank problem with a different incidence metric. This is a local module result, not a source-selected pivot or a proof of the prime wall.
