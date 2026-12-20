# Sparse jet precision via power-coordinate folding

## Source edge

The public [reading edition's main revision](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/tree/f43740422600d2ee86e973ff98fc44bd437d142e) is unchanged in this pass; no open PR was returned. In [original Project 11, M44118.lean lines 314–356](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-11/src/P/M44118.lean#L314-L356), `w755816` expresses the first coordinate of the named operator `D` as a linear combination of polynomial partials. The new edge `w279293` assumes vanishing of those named first-coordinate outputs in a single label block and concludes vanishing of the ordinary partial for that label. It substitutes `w755816`, removes other blocks and lower indices using `w794605`, takes out the unit diagonal, and uses descending index induction for the higher terms. This is a source-level dependency verification, not a Lean rebuild. In particular it is not directly a statement about coefficient vanishing modulo arbitrary unequal depths.

## An exact finite comparison when the remaining coefficients form one progression

Let O be a DVR, with normalized valuation v. Expand an integral polynomial of bounded degree in powers of T=X−a. At anchor a, read every coefficient whose degree lies **outside** a chosen progression E={r,r+m,…,r+dm} to its own precision h_j. The coefficients in E remain unconstrained at a. Also read P(x_i) to depth k_i. Work in the homogeneous uncertainty space around the actual polynomial. Assume the exact input gate
```
h_j + j v(x_i−a) ≥ k_i     for every read i and every j outside E.
```
A term with exponent zero uses offset zero even at a. Let z_i=x_i−a. Drop input sites with z_i^r=0, and set b_i=z_i^m and k'_i=max(0,k_i−r v(z_i)) for the rest. Then the progression coefficients are exactly the free degree-≤d polynomial R subject to the point reads R(b_i)=0 mod π^(k'_i). No sparse jet remains in this subproblem. Repeated folded locations keep the strongest read; higher powers can collide even at distinct original sites.

At target y put z=y−a and let E_R be the exact guaranteed valuation of R(z^m) in that point-only problem. The exact guaranteed precision is
```
min( r v(z)+E_R, min_(j outside E)(h_j+j v(z)) ).
```
When z^r=0 the first term is infinity. A minimum over an empty family is infinity.

**Proof.** Decompose P=z^r R(z^m)+sum of the other monomials. The input gate makes each omitted-jet monomial separately invisible to every point read, so those coefficient registers and R are independent. Cancel the known valuation of z_i^r from each congruence; no unit digit is lost because it is invertible. For the upper sharpness at the target set all registers except the one attaining the least term to zero. The corresponding witness is either one monomial with coefficient π^h_j or a point-only witness times z^r. This is a split model, not a claim that a general sparse jet system decomposes.

For the two-free-coefficient case d=1, pick h with the largest effective input precision. Write R(U)=c+u(U−b_h). Then
```
E_R = min( k'_h,
           v(z^m−b_h)+max(0,max_i(k'_i−v(b_i−b_h))) ).
```
Indeed c and u are independent, with c divisible by π^k'_h and the other constraints each demanding only a valuation on u. Without any positive-depth point reads take E_R=0. For general d apply [the point-only trie formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/690998b6798544f80516356c9cbbc54b273f002f/research/gauss-colliding-witt-point-reads-vandermonde-trie.md) at the *folded* points.

### Example: unchanged original separation tree, four versus six target digits

Over Z_7 let a=0, E={0,3}, h_1=h_2=9, and read x=7 at depth 5 and x=b at depth 9. For y=42, compare b=14 and b=21. All original pairwise separations among 0,7,b,42 have valuation one. Nevertheless the exact target precision is four at b=14, six at b=21. Here v(7³−b³) is respectively 4 and 3; v(42³−b³) is respectively 3 and 4. Thus the surviving cubic coefficients must have valuation at least one or two, and the witnesses are 7(X³−14³) and 7²(X³−21³). The same root-power phase increases a separation on one edge and loses it on the other, so it is the *folded* comparison graph, not the original valuation tree, that determines the precision.

The progression trick supplies a clean sufficient gate for transferring a sparse mixed chart to an exact point-only solver. It does not follow from `w279293` alone; that source theorem is a different use of a triangular coordinate change. Neither gives a candidate global Frobenius descent or the announced absolute-shtuka definition.
