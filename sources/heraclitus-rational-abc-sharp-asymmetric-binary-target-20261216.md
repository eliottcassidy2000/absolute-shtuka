# The rational abc second-stage binary target can save exactly one degree

## Source checkpoint and scope

The Dec 16 reading edition [58fd76eb](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/commit/58fd76eb4f23c93d78aca8bd531b0b495174badb) clarifies the difference between a prime-dependent binary certificate and the fixed lifted Witt target. Compare its [rational abc walkthrough](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/58fd76eb4f23c93d78aca8bd531b0b495174badb/RATIONAL_ABC.md#L115-L140) and the exact original [project 11, P.M34862, lines 35–120](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M34862.lean#L35-L120), matched through Edition/Index/Abc.tsv. The released proof uses \(u=Y,\ v=X+Y,\ q=3\kappa+2\) and \(F=u^{2\kappa+1}v^{2\kappa+1}\). The nonzero homogeneous certificate \(h\) is supplied with degree at most \(\kappa\). The proof separately uses the two ideal decompositions of \(F\), then applies Frobenius to the *same* target and bounds the lifted weights. It does not evaluate the input-dependent \(h\) as if it were the final target.

Here is the sharp degree of this binary ideal problem. It is an algebraic refinement, not an edited/verified Lean theorem, a stronger bound for abc, or a construction of the missing global object.

## A sharp uniform binary theorem

Let \(K\) be an infinite field, \(1\le d<q\) integers, and \(u,v\) independent linear forms. The least degree of a nonzero homogeneous target \(F\) that works for *every* nonzero homogeneous \(h\) of degree at most \(d\),
\[
 F\in(h,u^q)\cap(h,v^q),
\]
is \(q+d-1\). Every monomial \(u^a v^b\) with \(a,b\ge d\) and \(a+b\ge q+d-1\) works, even over finite fields. The quotients can be taken homogeneous, of degrees \(N-\deg h\) and \(N-q\) where \(N=a+b\) (the two decompositions need not use the same quotients).

**Upper bound.** To prove membership in \((h,u^q)\), write \(h=u^j H\) with \(H(0,1)\ne0\), \(j\le\deg h\), and divide the target by \(u^j\). In the chart \(v=1\), invert \(H(z,1)\) modulo \(z^{q-j}\). The remainder representative of the resulting quotient of \(F/u^j\) has degree at most \(q-j-1\le N-\deg h\). Homogenize this quotient to degree \(N-\deg h\); the homogeneous residual is divisible by \(u^q\), by the congruence. Interchange \(u,v\) for the other chart. Constants \(h\ne0\) are immediate.

**Lower bound, allowing arbitrary homogeneous targets.** The tests \(h=u^d\) and \(h=v^d\) force \(u^d v^d\mid F\). If \(N=\deg F<q+d-1\), this implies \(N\ge 2d\) and \(\deg f\le N-d\) for \(f(z)=F(z,1)\). For each \(\lambda\ne0\), take \(h_\lambda=(u-\lambda v)v^{d-1}\). The \(u\)-chart condition would force \(f(z)/(z-\lambda)\bmod z^q\) to have degree at most \(N-d\). In particular its coefficient at \(k=N-d+1<q\) must vanish. That coefficient is \(-\lambda^{-(k+1)} f(\lambda)\) by the geometric series, since \(\deg f<k\). Hence \(f(\lambda)=0\) for every nonzero \(\lambda\), contradicting the infinite field and nonzero homogeneous \(F\). This proves sharpness for all uniform targets, not just monomial ones. In the monomial setting the single witness \(h=(u-v)v^{d-1}\) already establishes this lower bound when both exponents are at least \(d\).

## The actual margin in project 11

Set \(d=\kappa\), \(q=3\kappa+2\), \(\kappa\ge1\). The minimum is \(4\kappa+1\), attained by
\[
             Y^{2\kappa}(X+Y)^{2\kappa+1}
\]
or the swapped powers. This is one degree cheaper than the specified target but does **not** reduce its minimum *equal* exponent: the symmetric exponent \(2\kappa+1\) in P.M34862 is sharp under the same information. The coefficient field named in the reading edition is an algebraic closure, so the infinite-field lower bound applies. The new monomial evaluates to \(b^{2\kappa p^m} c^{(2\kappa+1)p^m}\ne0\) under exactly the existing condition \(p\nmid bc\). In the weight bookkeeping its homogeneous degree is \(4\kappa+1\), and uniform coordinate weight at most \(1/4\) gives the local cap \((4\kappa+1)/4\), a quarter-unit below the symmetric target’s cap. The distinct hypotheses supplying the certificate, vanishing, and the chosen prime have not been changed.

This isolates precisely what the binary-to-Witt operation needs: one target, nonzero on the marked torus, with two compatible *memberships* but not identical witnesses. The chart construction is a truncated inverse in each coordinate, and the truncation degree is sharp. It does not exhibit a functorial geometric descent from these numerical weights.
