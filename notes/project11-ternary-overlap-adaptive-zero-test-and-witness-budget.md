# Detect a bad overlap in 194 reads; name one in at most 195

[Euler's fixed-pencil ternary fixture](https://github.com/eliottcassidy2000/absolute-shtuka/blob/669d99277cb9a807860dcfa8abfe08de6075f9f0/notes/project11-fixed-pencil-ternary-all-graph-overlaps-independent.md) has 192 independently specifiable first-digit defect coordinates after the graph–pencil incidences are trusted. A graph–graph overlap is good if both of its coordinates are zero. The exact full reconstruction budget against one arbitrary wrong symbol is 198. Here are smaller budgets for deciding or reporting a failure.

**Theorem.** For an unrestricted x∈F_q^n and at most one wrong answer to a linear query, deciding x=0 has exact deterministic adaptive worst-case cost n+2 (n≥1). If coordinates are grouped into given nonempty blocks, returning zero or naming a block containing a nonzero coordinate takes between n+2 and n+3 reads. Both upper bounds use at most two coordinates per read, with repetitions allowed.

### A self-checking path

First read
```
x₁, x₂−x₁, x₃−x₂, ... , xₙ−xₙ₋₁, xₙ.
```
These n+1 symbols have a single telescoping check with all coefficients units; if it passes, no reply was wrong and we reconstruct by prefix sums. If the check fails, the one allowed error has been spent. At least one initial symbol is nonzero. If there are at least two nonzero replies then x≠0, since false nonzeros from the zero input could come from only one answer. If there is exactly one nonzero reply, repeat that query, now truthfully. If the true reply is zero then the true entire path word was zero; otherwise the input was nonzero. This proves the decision upper bound.

To name a block, if the check fails, choose any nonzero received row and repeat it. If its true value is nonzero, it gives a one- or two-coordinate witness. If its true value is zero, that was exactly the corrupted reply, so any other nonzero received row is a true witness, or there is none and the input is zero. For a true nonzero pair difference, read one constituent coordinate; if it is zero, the other is nonzero. This is one more read than decision and gives a named failed block without recovering all defects.

### Adaptive lower bound for deciding

Follow the all-zero transcript. Its query list must send every nonzero vector to a word of weight at least two, since otherwise one lie makes it indistinguishable from zero. Thus at least n+1 rows are needed. If worst-case cost were n+1, that transcript would have exactly n+1 rows, and every n rows would be independent: otherwise some nonzero x vanishes at n positions. In the basis of the first n queried functionals, the last one is a linear combination with every coefficient nonzero (otherwise omit that basis row). Now provide the same first n zero replies and any nonzero b on the last read. Zero can produce this with one lie on the last query. A vector with one nonzero component in that queried basis can also produce the transcript: choose its value so that its last true answer is b, and spend the lie on its one nonzero earlier answer. Both cases run the same adaptive path. The algorithm cannot decide at n+1. This lower bound also applies to naming a failed block.

### Scope and locality

On the marked ternary example this gives **194 exactly** to decide, and **194–195** for the problem of naming a bad overlap. A one-field-symbol reply is the unit of cost. The path may mix arbitrary named scalar coordinates; it does not require that the two summands correspond to overlapping geometric graphs. If allowed pairs do form a graph with a spanning tree, the same idea uses its edge differences plus all leaf values: any one deleted row still leaves anchored components, and the check can detect one wrong reply. A Hamilton path gives the sharp path count. None of this proves such a path in a more restricted geometric observer or proves all incidences of a supplied chart.
