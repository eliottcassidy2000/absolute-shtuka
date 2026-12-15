# Exact dyadic fault distance: the bottom two sectors are a triangular code

[Euler's odd-prime fault law](https://app.slack.com/archives/C0CR5PHT4LR/p1797298658392109) gives the minimum failure weight as the smallest number of checks with one minimum sector. For \(p=2\), the [sparse sector theorem](./cyclic-deck-arity-optimal-sparse-sector-tests.md) already isolates a special bottom pair with equal valuation weights. This calculates its exact fault advantage. Only the returned yes/no replies are noisy; the underlying integral labels are fixed.

Take \(2\le k<n=a+1\). Tests may repeat. Let \(b_j\) count \(k\)-sets of minimum \(j\ge2\), for \(2\le j\le n-k\). Split the rest into three counts:
- \(A\): contains 0 but not 1.
- \(B\): contains 1 but not 0.
- \(C\): contains both 0 and 1.

**Exact distance.** Over every assignment that fails some \(k\)-sector test, the smallest number of failed replies in the bank is
\[
\min\big(\{b_j:2\le j\le n-k\}\ \cup\ \{A+B,A+C,B+C\}\big).
\]
For \(n=k\), there is just the full test, and its replication count is the distance.

**Proof.** If some upper test (minimum at least 2) fails, choose its largest failing minimum. The exchange argument makes all \(b_j\) tests with that minimum fail. The single-sector witness of the sparse theorem attains this value, since all valuations at lower indices are then strictly smaller.

If all upper tests pass, fix any upper \((k-1)\)-set, or the whole upper inventory when it has exactly \(k-1\) points. It has a compatible polynomial \(F\). The exchange graph shows that \((F(1),F(-1))\) modulo \(2^{k-1}\) is independent of the upper \((k-1)\)-set. Define the two residuals \((u,v)=(x_0-F(1),x_1-F(-1))\bmod2^{k-1}\). A test of type \(A\) passes iff \(u=0\), a test of type \(B\) iff \(v=0\). For a type-\(C\) test extend its chosen \(k-2\) upper sectors to any \((k-1)\)-set to choose \(F\). The product of its \(k-2\) factors evaluates to \(2^{k-2}\) at both \(1,-1\); arbitrary remaining integer polynomials realize the lattice \(\{(s,t)\in\mathbb Z^2:s\equiv t\bmod2\}\) there. Consequently type \(C\) passes iff \((u,v)\) is \((0,0)\) or \((2^{k-2},2^{k-2})\). In passing to residues modulo \(2^{k-1}\) nothing is lost because this lattice times \(2^{k-2}\) contains \(2^{k-1}\mathbb Z^2\). A nonzero residual must fail at least two types. All three possible double failures occur by giving the upper sectors zero labels and taking the bottom pair as \((2^{k-2},0),(0,2^{k-2})\), or \((2^{k-2},2^{k-2})\). That proves the exact formula.

**Sharp cost.** To distinguish a compatible tuple from an incompatible one with \(f\) flipped replies and \(u\) flagged erasures, put \(D=2f+u+1\). All \(b_j\) must be at least \(D\), and the three bottom pair sums at least \(D\). Their cheapest total is \(\lceil3D/2\rceil\), obtained by balancing the counts as evenly as possible. Thus with repeats the exact number of reads is
\[
(n-k-1)D+\lceil3D/2\rceil,
\]
saving \(\lfloor D/2\rfloor\) from the odd-prime optimum. For a distinct-test bank, add the capacity constraint in each class; the same distance formula still applies. When \(n\ge k+2\), the largest minimum is upper and has only one possible \(k\)-set, so no distinct bank has distance above one. When \(n=k+1\) the bottom types alone suffice: one test of each gives distance two and corrects one flagged erasure, which is impossible for distinct tests at odd primes in the same regime. For example four dyadic sectors and triples admit three distinct tests protecting against one erasure.

This is an integral coefficient-level detection result. It does not add redundancy to the actual sector inputs, and says nothing about arbitrary arithmetic or cohomological faults.
