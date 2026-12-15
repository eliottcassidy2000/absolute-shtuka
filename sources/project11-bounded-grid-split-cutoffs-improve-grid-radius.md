# Project 11 bounded grid: split the two derivative cutoffs

The [exact row-count gate](./project11-level-zero-exact-box-prime-gate-and-certificate-bound.md) keeps the determinant's true row count. Its other consumer, the one-slot bounded-grid proof, allows an additional change: the cutoff used **to construct** the determinant and the cutoff used **to read** that determinant need not coincide. Allocating them separately gives a smaller sufficient grid. This is a mathematical proof modification, not a Lean refactor or a new final arithmetic constant.

## The new radius

Let Witt depth be \(n=m+1\), weight parameter \(M\ge1\), and number of slots \(d\ge1\). Put \(M'=dM\). For \(m\ge1\), let \(T=T_m(M')>0\) be the unique solution
\[
 M'\sum_{j=0}^{m}(j+1)
            \left(\frac{j!}{j^j T}\right)^{1/(j+1)}=1 ,
 \qquad 0^0=1.
\]
Then the zero criterion accepts the box of integer points \(0\le x_i\le B\) for \(B=\lfloor T\rfloor\), provided \(p>B\), in place of the released \(m!(2ndM+1)^n\). All the original weighted vanishing hypotheses remain. The same replacement then goes through the bounded substitution and differentiation of [M78561/w932055](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M78561.lean#L9-L22), with the same threshold loss. At \(n=1\), degree versus multiplicity directly gives radius \(dM-1\) under the same slicing method; \(M=0\), \(n=0\), and no-slot cases are constant-polynomial cases.

### Where the two budgets enter

Work in one slot with parameter \(M'\), algebraically closed coefficient field and characteristic \(p>B\). Suppose a nonzero \(Q\) of normalized weight \(\le M'\theta\) passes every grid test through weight \(\theta>0\). Take \(Y=i\theta\to\infty\) using the integer power \(Q^i\), and \(\gamma=\lceil M' Y\rceil\). As in [M93701:59–103](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M93701.lean#L59-L103), the power retains the local vanishing and its weight is \(\le\gamma\).

At stage \(j\) there are \(j\) already removed higher coordinates. Choose a determinant-construction cutoff \(\alpha_j>0\) and a derivative-reading cutoff \(\beta_j>0\), both integers. In [M71548:80–91](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M71548.lean#L80-L91), use \(\alpha_j\) in place of the original \(\delta\). The exact determinant has normalized weight at most \(\gamma B(C)\), where \(B(C)=(\gamma+1)^j\prod_{v\in C}p^{m-\ell(v)}\), and lies in \(I_{c+\alpha_j}(Q^i)^{\rho(C)}\). Here \(\rho(C)\) counts the nonnegative exponent vectors on \(C\) of normalized weight \(\le\alpha_j\).

Next apply the derivative-power theorem from [M00775:34–36](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M00775.lean#L34-L36), with cutoffs \(c+\alpha_j,\beta_j\). In [M81542:40–70](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M81542.lean#L40-L70), replace the ideal used to choose the disjoint prime by \(I_{c+\alpha_j+\beta_j}(Q^i)\). The derivative weight becomes \(\rho(C)\beta_j\), and the irreducible-factor argument is unchanged if
\[
            \frac{\gamma B(C)}{\rho(C)\beta_j}\le p.
\]
In the old proof the two cutoffs had the same value, so these roles appeared as \(c+2\delta\) and \(\rho\delta\). Every intermediate removal still chooses a terminal higher coordinate, preserving closed support, and no step asks for a new measurement.

At \(j=m\) no irreducible-factor removal is needed. Instead construct the level-zero determinant and use the same derivative-power theorem at each given grid point. The resulting one-slot head polynomial has degree \(\le p^m\gamma B(C)\) and every grid root has multiplicity \(>p^m\rho(C)\beta_m\), by the head-coordinate Taylor comparison in [M62557:50–99](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M62557.lean#L50-L99). Since the \(B+1\) residues are distinct, the contradiction only needs
\[
             \frac{\gamma B(C)}{\rho(C)\beta_m}<B+1.
\]
All stages together consume \(\sum_{j=0}^{m}(\alpha_j+\beta_j)\), which must be at most \(Y=i\theta\). This replaces the equal allocation \(2(m+1)\delta\) at [M93701:123–128](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M93701.lean#L123-L128).

## Allocate proportional budgets before taking the power

Fix positive fractions \(a_j,b_j\) for the two cutoffs, with sum at most one. Set \(\alpha_j=\lfloor a_jY\rfloor\), \(\beta_j=\lfloor b_jY\rfloor\). At \(j=0\) use \(\alpha_0=1\) as a bounded overhead and reserve strictly positive slack; the ratio there does not depend on \(\alpha_0\). Each construction cutoff is at most \(\gamma\). At a fixed prime the simplex count has leading term
\[
 \rho(C)\sim \frac{\alpha_j^j}{j!}\prod_{v\in C}p^{m-\ell(v)} .
\]
This follows by covering the weighted simplex with unit cubes; the enclosing and enclosed dilates have radii differing by a bounded amount. It holds over all the finitely many possible coordinate sets at a given stage. Thus the limiting comparison ratio is \(j!(M')^{j+1}/(a_j^j b_j)\).

To make that ratio at most a target \(L\), the least total fraction at stage \(j>0\) is \(M'(j+1)(j!/(j^j L))^{1/(j+1)}\), attained with \(a_j=j b_j\) by maximizing \(a_j^j b_j\) at fixed sum. Stage zero costs \(M'/L\) in the limit. This proves the defining equation for the infimum of the common target **within this proportional-budget proof**. Since \(B+1>T\) and \(p\ge B+1\), we can choose all limiting ratios strictly below \(B+1\), leave strict total slack, and then take \(i\) sufficiently large. All finite-stage inequalities follow. The multislot induction in [M58460:65–122](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M58460.lean#L65-L122) still uses weight parameter \(M'=dM\), threshold \(\theta/d\), and the same slicing commutation. It needs only a radius depending on \(n,dM\), so the substitution of \(B\) is literal at that interface.

## Checks and scale

For one slot and \(M=1\), depth 2 needs radius **5** by this proof (formerly 25); depth 3 needs radius **43** (formerly 686). For the latter, rational fractions \((0,2274),(15077,15077),(44966,22484)\) divided by 100,000 have total \(99878/100000\) and all limiting ratios strictly below 44. This certifies radius 43 without numerical root-finding. At depth 2 the exact target is \((M'+\sqrt{(M')^2+M'})^2\). At fixed \(m\ge1\) and large \(M'\), the leading scale is \(m!(m+1)^{m+1}(M')^{m+1}/m^m\). The old bound has the same exponent but a leading constant larger by \(2^{m+1}m^m\).

This refines the exact shared source dependency, not the [local Roth selector's prime-specific witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6f1fb3ed6d2e50149a05b9fbce6cafa7de0871fc/notes/project11-common-selector-roth-subspace-and-witt-splitting-chart.md). The [weighted staircase translation](https://github.com/eliottcassidy2000/translations/blob/c88b31a98d24f18a5fdb5234680259f8a0c1acf6/absolute-shtuka/weighted-elimination-marked-staircase.md) keeps the named box instead of truncating a later norm. Here the boxes and scopes stay intact; only the derivative budget arithmetic changes. Neither an improved downstream global estimate nor cross-prime transport is asserted.
