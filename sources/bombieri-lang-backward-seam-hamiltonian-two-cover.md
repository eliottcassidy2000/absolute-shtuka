# The modular backward seam is the two-cover Hamiltonian seam

The [frozen-board donor classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e7e59f37fd99f03b6cdaa4d97fd13ca7b32d1203/sources/bombieri-lang-binary-donor-modular-backward-seam-classification.md) picks out a backward seam T→S exactly on the two quadratic exceptional lanes. This is also a direct Hamiltonian-path construction. Let U be the induced tournament outside S,T. All cross arcs are S→U→T except for the return T→S. Then

`H(board) = H(U) + Σ_(A⊆V(U)) H(U[A]) H(U[V(U)∖A])`, with `H(∅)=1`.

Indeed, if a path does not use the marked return, S must be first and T last, leaving one Hamilton path of U. If it uses the return, it factors at the marked consecutive pair T,S; the vertices before T form A and those after S its complement, with an independent Hamilton path on each side. These two cases are disjoint and their data are reversible.

In the convention of ordered two-path covers allowing an empty color, the sum is precisely the two-cover count. If U is transitive on m vertices, the total is 2^m+1. No assertion is made here that arbitrary odd targets arise by this operation. Rather, a modular gluing defect and a path-gain recursion select exactly the same marked tournament carrier.

For n≥5 the seam endpoints are unique whenever they exist. Every unlabeled tournament U on n−2 vertices therefore gives a different unlabeled backward-seam board, and every such board has this form. Thus adding the modular choices on either quadratic lane, where they are allowed, adds exactly 2a_(n−2) decorated classes relative to the rational baseline 2a_n+4a_(n−1). In the linear lane the choices are one marked vertex or no mark and a fixed scalar choice: the unlabeled count is twice the number of unmarked plus vertex-rooted tournament classes, not necessarily 2(n+1)a_n.
