# The first strict support always admits a no-spare split collision

At the first strict support size (s=k+2, p=2k+3), the [hole chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/238a0d6f021c3064739e59275ea70f74818739dc/sources/project11-hole-flow-antiderivative-and-root-budget.md) has no freedom once three marks are fixed. Nevertheless, fixing any nonzero top mark and allowing only the budget residue to vary already guarantees the prescribed occupied support without a spare root. The exact excluded budget residues have a one-variable rational formula.

Use holes H, occupied sites U, B(X)=∏_(c∈H)(X−c), and B₀=B(0). Set λ=0 and fix g≠0. The unique chart at budget residue W is
```
G(X)=X B(X)^2 (gX−W/B₀²).
```
Put h(X)=(XB²)′. At each u∈U its population is
```
G′(u) = (gu−W/B₀²)h(u) + guB(u)^2.
```
If h(u)=0, the last term is nonzero, independent of W. Otherwise exactly one budget residue is prohibited,
```
W = gB₀² (u + uB(u)^2/h(u)).
```
Discard duplicates in this list. Thus at least p−s=k+1 budget residues are feasible for *every* marked hole set, and all feasible budget residues are exactly the complement of the displayed list. Each feasible residue has exactly one multiplicity vector modulo p. Normalize g to one if only the number of possible budget residues is wanted.

Take least positive representatives on U. The two-digit criterion and all-depth lift then give split integer roots, with no extra normalized-zero slot. At the exact half-support size the earlier rank result still forbids no-spare collisions. Together this gives a sharp feasibility cutoff for any prescribed support, not an exact least positive mass. The [prime-23 census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b847f9fb5db2b79f101df31326e857393adf3375/sources/project11-fully-split-wild-determinant-minimum-at-twenty-three.md) illustrates why the latter is separate: seeing feasible residues does not force the integer lift to reach each small packet budget.
