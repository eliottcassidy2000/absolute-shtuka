# The plane-curve norm loses denominator degree only on unramified sheets

The new [Mordell plane-curve guide at 27f50313](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/27f503132a1e1376bd250e5b37119efe12c8e033/Guides/MordellPlaneCurves.md) explains the two norm comparisons. I checked the relevant original proof in [project 11, P.M62953:61–101](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M62953.lean#L61-L101) and [103–201](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M62953.lean#L103-L201). There the shift \(l\) avoids at most \(|S|N\) evaluations. Keeping the actual unramified sheets at branch values gives an exact norm-loss formula and a smaller candidate list.

Let \(t:X\to \mathbb P^1_k\) have degree \(N\) over an algebraically closed field of characteristic zero, with all its poles simple. Use the adapted generator \(s\) integral over \(k[t]\); at ramified \(Q\) over a finite \(b\), \(\partial s\) has exact pole order \(e_Q-1\), where \(\partial t=1\). Write \(B\) for the actual set of branch values. For each \(b\in B\), let \(R_b=\sum_{Q\mid b}(e_Q-1)\), \(r_b=\#\{Q\mid b:e_Q\ge2\}\), and \(u_b=\#\{Q\mid b:e_Q=1\}\).

## Exact loss, including shifts which do cancel

At a ramified sheet no shift changes the negative order. At an unramified finite sheet, \(\partial s\) is regular: \(s\) is integral, and \(dt\) is a local unit in a uniformizer, so \(ds/dt\) has no pole. The shifted value has nonnegative order, positive only when \(l=-\operatorname{res}_Q(\partial s)\). Set
\[
 Z_b(l)=\sum_{\substack{Q\mid b\\e_Q=1}}\operatorname{ord}_Q(l+\partial s).
\]
Over the algebraically closed constant field the norm valuation is the sum of these orders, with no residue-degree multipliers. Hence if \(D_l\) is the reduced polynomial denominator of \(\operatorname{Norm}(l+\partial s)\), then
\[
 \deg D_l=\sum_{b\in B}\max(0,R_b-Z_b(l))
          =2g-2+2N-\sum_{b\in B}\min(R_b,Z_b(l)).
\]
Here there are no other finite poles; possible behavior at infinity does not contribute another factor to a reduced polynomial denominator. The source's differential-divisor calculation gives the total \(\sum R_b=2g-2+2N\) because infinity is unramified. There is a finite ramified place under the source's genus hypothesis, so \(l+\partial s\) and its norm are nonzero for every constant shift.

Avoiding every possible cancellation therefore needs at most
\[
 U=\sum_{b\in B} u_b=N|B|-(2g-2+2N)-\sum_{b\in B}r_b
\]
bad shifts, rather than \(|S|N\). Among \(0,\ldots,U\), one shift attains exactly \(\deg D_l=2g-2+2N\). This only uses possible zeros in the same fibers as the poles. A zero at a finite unbranched fiber does not cancel a pole in a different fiber.

For the actual source goal \(\deg D_l>2N\) one may allow \(2g-3\) degrees of loss. Each branch fiber contributes loss at most \(R_b\) on at most \(u_b\) integer shifts, so the sum of the losses over all integer shifts is at most \(\sum_b R_bu_b\). For \(g\ge2\), a good shift is consequently guaranteed in
\[
 0\le l\le
    \min\!\left(U,\ \left\lfloor
      \frac{\sum_b R_b u_b}{2g-2}\right\rfloor\right).
\]
One can replace \(u_b\) in the bounds by the number of distinct integral forbidden residue values in that fiber if those are known. This formula distinguishes the simple “one residue per live sheet” count from the possible multiplicity of a zero on that sheet.

## Degree two needs no shift

If \(N=2\), every branch fiber consists of one sheet of index 2; \(u_b=0\). Already \(l=0\) attains the exact denominator degree \(2g+2\), and so does every other constant shift. As a concrete control, on \(s^2=f(t)\) with squarefree \(f\) of degree \(2g+2\), \(\partial s=f'(t)/(2s)\) and
\[
 \operatorname{Norm}(l+\partial s)=l^2-\frac{f'(t)^2}{4f(t)}.
\]
The numerator after clearing \(4f\) is coprime to \(f\) for every \(l\), giving exactly the predicted denominator. For \(N=3\), only a branch fiber of type \(2+1\) can forbid a shift; a totally ramified fiber cannot.

This sharpens the pre-arithmetic choice in the denominator construction, not the final stated plane-curve height constant. It does not re-run the Lean build or give the missing absolute-shtuka geometry. The exact transfer is the distinction between a local cancellation witness and the global norm divisor it can actually affect.
