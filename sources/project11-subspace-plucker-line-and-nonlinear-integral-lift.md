# Effective Subspace: deobfuscating the marked Plücker line and testing its integral lift

This is a parallel reading of the [Effective Subspace guide](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ff8c60f8ecdc617f21a4988338937c4d66c74d57/Guides/EffectiveSubspace.md) and the original project-11 source. Its aim is to expose which reference plane, zero tests, and norm are actually held fixed; no fresh Lean build is claimed.

## Source correspondence

| Original declaration | Meaning and dependency |
|---|---|
| [M77914.v633096, lines 63–64](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M77914.lean#L63-L64) | A basis of a \(k\)-plane is read by all its ordered maximal minors: the Plücker vector in \(\binom nk\) coordinates. |
| [M77914.w297561 and w190604, lines 71–85](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M77914.lean#L71-L85) | A tuple of **the original supplied forms** is read by its exterior product. Keep its equation on test vector \(v\) only if it vanishes on the already marked \(\omega\). These equations concern the same \(\omega\); the code does not independently pick local candidate lines. |
| [M77914.w833705, lines 87–88](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M77914.lean#L87-L88) | The common nullspace of those equations is exactly the line \(K\omega\), a condition on the full exterior space, stronger than uniqueness of the corresponding plane among decomposable vectors. |
| [M49589, lines 250–287](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M49589.lean#L250-L287) | The successive-minima gap earns that rank condition for the selected span, transfers from the scaled forms back to the original list and keeps the marked point in the span. It is not an assumption that an arbitrary field diagram has rank one. |
| [M25325.w070808, lines 224–249](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M25325.lean#L224-L249), [M63654.w919296, lines 186–212](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M63654.lean#L186-L212) | Cramer's rule extracts the marked line; a signed minor normal to the plane then has height bounded by that of the same Plücker vector. |

The preceding uniform prime selection, shared with Rational ABC and Roth, is a distinct input. The height lower bound for the existence of a gap and the determinant bound for the plane produced by that gap are separate functions of the proof. This distinction is why a finite toy example for the final comparison is not a replacement for the released arithmetic step.

## A genuine common-list example: one plane mod \(p\), extra planes mod \(p^2\)

The [normal-form lookahead](project11-witt-elimination-marked-integral-lift-and-lookahead.md) applies to a linear marked kernel. What if the mark must be a genuine decomposable Plücker vector, and the constraints really are wedges of one list of forms rather than independently supplied equations? The following exactly solves a small integral example.

Let \(s\ge1\), \(b=p^s\). Take the marked plane \(\omega=e_{12}\) in four coordinates and the following single list of ten integral linear forms, shown in pairs. Write \(e_i\) in the table for the coordinate linear form.

| First form | Second form |
|---|---|
| \(e_1\) | \(e_1+e_4\) |
| \(e_2\) | \(e_2+e_3\) |
| \(e_1-e_2\) | \(e_1-e_2+e_3+e_4\) |
| \(e_1+2b e_2+e_3\) | \(e_1+2b e_2+e_3+e_4\) |
| \(e_1+b e_2\) | \(e_1+b e_2+e_4\) |

On the marked plane over \(\mathbb Q\), the five projection directions are distinct and each pair shares its own direction. Thus the full bank of vanishing wedges from the list consists **exactly** of those five wedges, up to reversal and repetitions with zero wedge. They impose
\[
\omega_{14}=\omega_{23}=0,\quad
\omega_{13}-\omega_{24}=0,\quad
\omega_{34}+2b\omega_{24}=0,\quad b\omega_{24}=0.
\]
This isolates the height-zero line \(e_{12}\) over \(\mathbb Q\). We now reduce this **fixed bank** modulo powers of \(p\). Re-selecting the bank by testing which pairs vanish anew modulo \(p\) is a different operation, since some head directions then coincide.

Over \(\mathbb Z/p^n\), put \(\omega_{12}=1\). The linear solutions are \(e_{12}+z(e_{13}+e_{24})\) with \(p^s z=0\). To correspond to a plane they also require \(z^2=0\), by the Plücker quadratic. Conversely when \(z^2=0\) the plane has basis \(e_1-z e_4,\ e_2+z e_3\). Every primitive solution plane is in this chart: reducing the quadratic mod \(p\) forces \(z=0\), hence the \(12\)-minor is a unit.

Consequently there is exactly **one** plane mod \(p\), but the number at precision \(n\) is
\[
p^{\min(s,\lfloor n/2\rfloor)}.
\]
In particular there are \(p\) at precision two for every \(s\ge1\). Their marked persistence is also exact. A given parameter \(z\bmod p^n\) lifts to precision \(n+\ell\) iff
\[
z=0\bmod p^{\min(n,\max(\lceil(n+\ell)/2\rceil,n+\ell-s))}.
\]
Those inequalities are the necessary and sufficient valuation tests for a lift satisfying both equations. The exact additional lookahead needed to reject every nonpersistent marked plane modulo \(p^n\) is therefore \(\min(n-1,s)\): the lower precision can still mistake \(z=p^{n-1}\) for a genuine lift, while at that many extra levels only \(z=0\bmod p^n\) survives. By contrast, the linear bank alone needs \(s\) extra levels uniformly even at \(n=1\). The finite-field point and the reduced set of residue points both miss the intermediate nilpotent family. The count was checked by enumeration in 75 small \((p,s,n)\) cases.

This matrix is modeled on the source's final marked extraction and really uses one input list. It does not assert that this list occurs in the released proof, meets its successive-minima hypotheses, or proves the existence of an absolute shtuka.
