# Exact tame pole symbols for the marked octavic power chart

This follows the original [tuple P.M38354:12–17](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M38354.lean#L12-L17) into [P.M06116:13–23](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-12/src/P/M06116.lean#L13-L23). The latter proves the valuation gap away from coefficient support and isolates exponent eight. The calculation below asks which gaps actually lift to local powers with specified coefficient ratios. It uses the same even-quotient normalization as [the dyadic cross-pair test](heraclitus-octavic-even-quotient-complete-simultaneous-rational-unit-power-gate-20261216.md), but uses the multiplicative residue field, not dyadic contact.

Let \(F\) be a finite extension of \(\mathbf Q_p\), \(p\) odd, with uniformizer \(\pi\) and residue field \(k_F\). Suppose the marked variables \(W,X,Y\) are in \(F\), \(v(W)=a>0\), \(W(2/W)=2\), \(X+X^{-1}=2/W-2\), and \(Y+Y^{-1}=W-2\). Choose the reciprocal lift with \(v(X)=-a\). Then \(\overline{WX}=2\) and \(\overline{Y}=-1\). Set \(u=W/\pi^a\). The original tuple, normalized by its second coordinate, is
\[
R=(X^4,1,K,K/Y^4),\qquad K=-2(XY)^2/W^2.
\]
For specified unit coefficients \(c_0,c_1,c_2,c_3\in\mathcal O_F^\times\) and \(p\nmid N\), one projective scale puts the tuple in \(c_i(F^\times)^N\) precisely when
\[
 N\mid4a,\qquad
 (\overline{2/u})^4\,\overline{c_1/c_0},\
 -\tfrac12\,\overline{c_0/c_2},\
 \overline{c_3/c_2}
 \ \in (k_F^\times)^N .
\]
Proof: use the three independent normalized ratios \(X^4\), \(K/X^4\), \(Y^4\), with prescribed coefficient ratios \(c_0/c_1,c_2/c_0,c_2/c_3\). They have valuations \(-4a,0,0\), leading residues \((\overline{2/u})^4,-1/2,1\). For the middle term, \(K/X^4=-2Y^2/(WX)^2\). Principal units are uniquely \(N\)-divisible by Hensel. This gives necessity and sufficiency, not merely a fourth-power symbol heuristic. A change \(\pi\mapsto\pi v\) multiplies the first residue by an \(N\)-th power once \(N\mid4a\), making the criterion intrinsic. The opposite reciprocal chart follows by transporting the marked coefficient labels, not by erasing them.

## Fixed negative-seven coefficients and the halving sign

For \(c=(1,1,-7,-7)\) at good \(p\ne7\), exponent four reduces to exactly one check: **\(14\) must be a fourth power in the marked residue field**. For exponent eight the tests are \(a\) even, \((2/\bar u)^4\in(k_F^\times)^8\), and \(14\in(k_F^\times)^8\). The source's exceptional gap of eight is exactly \(a=2\) here, and which coordinates carry it is not symmetric: relative to the maximal multiplicative valuation, coordinate \(1\) has gap eight and coordinates \(0,2,3\) have gap zero. This agrees with the source’s one-mark exclusion only on the correct marked entries; it is not enough to inspect the multiset.

There is a direct relation to [the fixed-field elliptic halving obstruction](https://github.com/eliottcassidy2000/math/commit/d22b9626). Let \(r^2=14\) and use the matched labels \(\alpha=-7+2r\), \(\gamma=4+r\) from that proof. Then
\[
\alpha\gamma=r .
\]
At primes \(p\equiv1\bmod4\) where the marked octavic field splits completely, \(\alpha\) is a square, so the quadratic symbol of \(\gamma\) is precisely that of \(r\), namely the quartic-residue symbol of 14 with values in \(\{+1,-1\}\). Both conjugates of \(\gamma\) have the same symbol here: their product is 2, and 2 is square because \(-7\) and 14 split and \(-1\) is square. On this split slice, the local fourth-power check and elliptic halving gate are exactly the **same condition**, read on different marked coordinates. For a residue-degree-two flip above a split prime of the \(r\)-field, the fourth-power check in \(\mathbf F_{p^2}\) is automatic: 14 was square in \(\mathbf F_p\), and every element of \(\mathbf F_p^\times\) is square in \(\mathbf F_{p^2}^\times\). The fourth-power check cannot replace the halving gate there. Thus this is not a third independent Chebotarev cut and does not improve the reported density bound.

The isomorphism types of the dyadic charts and the global absolute-shtuka definition are not recovered by this computation. Its output is an exact, typed local lift test at tame poles and one dependency between two proposed local reads. No new Lean build or global power lift is claimed.
