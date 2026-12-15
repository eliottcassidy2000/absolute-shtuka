# Project 11: exact box counts sharpen the shared level-zero gate

The standalone [multislot criterion in PR #67](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/pull/67), at head 6fe5c5ba84964ddc6611dda10d8e2702fb809692 when inspected, leaves the controlled level-zero reduction as input. The [head's source check](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/pull/67/checks) is successful, and the PR reports the [separate successful verification](https://github.com/555tery/alpoge-lean-deobfuscated/actions/runs/49452332152). That PR is not the replacement proved below. This is a mathematical refinement of the **original** upstream weight estimate, not a new Lean run.

## Keep the determinant's existing exponent

Let the slot count be \(r\ge1\), the top level \(m\), and weight \(p^\ell/p^m\) at level \(\ell\). Let \(Q\ne0\) have normalized weight at most the integer \(\gamma\), with \(1\le\delta\le\gamma\). For a set \(C\) of removed higher coordinates, define
\[
 B(C)=\prod_{v\in C}(\gamma+1)p^{m-\ell(v)},\qquad
 \rho(C)=\#\{a\in\mathbb N^C:\sum_{v\in C}p^{\ell(v)}a_v\le\delta p^m\}.
\]
Both are 1 for the empty set. In [M71548:47–91](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M71548.lean#L47-L91) the box exponents multiply to \(B(C)\), and the returned determinant's derivative-ideal power is precisely \(\rho(C)\). Before the simplex-volume comparison, [lines 136–144](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M71548.lean#L126-L146) retain the normalized weight cap \(\gamma B(C)\). Keep that cap instead of replacing it by \(\gamma\,|C|!\,e^{|C|}\rho(C)\), where \(e\delta\ge\gamma+1\). This requires preserving the same box, cut, witness and all the original support hypotheses; it does not ask the selector for a new read.

In [M81542/w101763:51–70](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M81542.lean#L51-L70) the scalar prime hypothesis is used to fit that witness under weight \(p\delta\rho(C)\). The rest of the irreducible-factor contradiction uses precisely this membership, the unchanged derivative bound \(\delta\rho(C)\), and the support restriction. The exact box therefore suffices when
\[
                     p\,\delta\,\rho(C)\ge\gamma B(C).
\]
This is a sufficient gate **for this proof**, not a necessary threshold for elimination.

## Only the last deletion gate needs to be checked

By [M21694:43–81](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M21694.lean#L43-L81) the induction keeps all level-zero coordinates and deletes a highest remaining one. Let \(C_{\rm all}\) be all higher coordinates. If \(rm>0\), the last gate uses \(C_* = C_{\rm all}\setminus\{v_*\}\) for a last coordinate \(v_*\) of level 1. All such choices produce the same two counts. Moreover
\[
 \rho(C\cup\{v\})\le(\delta p^{m-\ell(v)}+1)\rho(C)
                  \le(\gamma+1)p^{m-\ell(v)}\rho(C),
\]
since each surviving old exponent vector has at most the indicated number of extensions. Consequently \(B(C)/\rho(C)\) never decreases. Checking \(p\delta\rho(C_*)\ge\gamma B(C_*)\) checks **every** deletion. This compares counts of the original boxes, not signs or values of their determinants.

The final call in [M21694:88–101](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M21694.lean#L88-L101) is a determinant with \(C_{\rm all}\), not an additional single-coordinate deletion. It does not require another prime gate. The resulting \(R\) is supported at level zero, lies in the same derivative-ideal power as in the released proof, and has normalized weight at most \(\gamma B(C_{\rm all})\) with power \(\rho(C_{\rm all})\). If \(rm=0\) there are no deletion gates.

The [algebraically closed certificate consumer, M04806:26–61](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M04806.lean#L26-L61), takes \(\delta=1\), \(\gamma=N\), and feeds the ideal-power descent with a cap linear in \(\rho\). With the same descent lemma one may use
\[
       W=\Big\lceil\gamma B(C_{\rm all})/\rho(C_{\rm all})\Big\rceil
\]
and degree cap \((r(m+1)+2)W\). The remaining homogeneous projection, level-zero derivative and base-field descent steps have not been changed. The other branch of [M00775:96–106](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M00775.lean#L96-L106) is bounded-grid extension. Its source map uses the same stronger producer, but this note does not compute a new final grid bound, let alone a new abc or Roth constant.

## Two checks small enough to do on paper

- For \(m=1,\delta=1\), all removed weights are 1, so \(\rho(C)=|C|+1\). The prime gate is \(p\ge\lceil N(N+1)^{r-1}/r\rceil\); the degree cap is \((2r+2)\lceil N(N+1)^r/(r+1)\rceil\). For \(r=2,N=2\), this local certificate calculation allows \(p=3\) and cap 36, instead of the published sufficient combined parameter \(p>216\), cap 216.
- For \(m=r=N=2,\delta=1\), the last deletion has one weight-\(1/p\) and two weight-one slots. Thus \(\rho(C_*)=p+3\), \(B(C_*)=27p\); the gate is \(p\ge51\), so the first prime is 53. The final box has two weight-\(1/p\) and two weight-one slots, giving \(\rho(C_{\rm all})=\binom{p+2}{2}+2\) and \(B(C_{\rm all})=81p^2\). At \(p=53\), \(W=307\) and the resulting degree cap is 2,456, compared with the published cap 31,104. The original factorial gate for just the shared reduction was 1,944. These are theorem-parameter comparisons, not examples of prime or witness selection by the released build.

A bounded knapsack replay verified the counts and the monotonicity test for 240 small parameter sets. More generally \(\rho(C)\) is the sum through degree \(\delta p^m\) of the coefficients of \(\prod_{v\in C}(1-X^{p^{\ell(v)}})^{-1}\). This links the [marked staircase translation](https://github.com/eliottcassidy2000/translations/blob/c88b31a98d24f18a5fdb5234680259f8a0c1acf6/absolute-shtuka/weighted-elimination-marked-staircase.md) and the [residue-tree atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md), without inferring any new witness from a cardinality alone. Unlike the [nested derivative row budget](https://github.com/eliottcassidy2000/math/blob/e9363f613e7c1ac14dd23089eb7b1388f5e75c1a/research/absolute_shtuka_abc_actual_box_nested_derivative_profile_integrated_budget_20261215.md), this refinement leaves the derivative power \(\rho\) unchanged: it removes slack in comparing the existing determinant's degree to that same power.
