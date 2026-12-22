# The raw one-mode Smith law for an arbitrary bank of phases

The [all-phase factorial Smith law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/29116636502bf1a0f3fa6f0b184521cc66691997/research/shannon-project03-one-mode-raw-truncated-factorial-smith.md) extends to **every nonempty subset of raw phases**, even with gaps. Let a=v_p(L), e=v_π(p), and use the coefficient tapes P(LX+r), deg(P)≤D, at the chosen integral phases r. Build their radix-p tree to depth a, identifying phases with the same residue mod p^a. The following rule gives the entire Smith list, divided by e:

* A leaf emits 0,0,0,… .
* At an internal vertex, if child j emits x_j(0),x_j(1),…, replace its stream by x_j(k)+k for k≥0. Merge the child streams in increasing order, keeping multiplicities.
* Take the first D+1 entries of the stream at the root.

## Proof

For two phases r,s write c(r,s)=min(a,v_p(r−s)), with v_p(0)=infinity. This is the number of common positive-depth vertices. Given previously chosen roots r_0,…,r_(k−1), the incremental cost at phase r is the sum of c(r,r_i). Every time a root goes through a child, it adds one to the next cost of using any leaf of that child, in addition to deeper costs. A greedy choice of a cheapest leaf therefore merges the child streams with exactly the claimed k adjustment. Induction from the leaves makes the streams nondecreasing; ties can use any fixed order. Choose one actual phase as representative per leaf.

Use monic Newton columns F_k(Y)=∏_(i<k)(Y−r_i). Over the DVR their Gauss valuation after substituting Y=LX+r is exactly e times the incremental cost at r, by multiplicativity of minimum coefficient valuation. Hence every full-bank entry in column k is divisible by π^(e x(k)). At the chosen phase r_k, use the coefficient of X^j, where j is the number of previous roots equal to r_k. This is literally its first nonzero coefficient and has valuation e x(k): for a distinct representative the constant term has valuation less than v_π(L). The same equality holds if the chosen representative is reused. Any later column has at least j+1 copies of r_k, so the marked matrix is triangular. Dividing each column by its prescribed power produces a unit diagonal. This exhibits all Smith factors; the marked submatrix already attains the full-bank result. Nonrepresentative phases in the same leaf cannot improve it, since their Gauss costs are the same as at the representative.

## Eighth-root examples

For p=2, a=3, degree 8, and the DVR with e=4, the consecutive banks of phases 0,...,n−1 give worst precision penalties (for n=1,...,8):
```
96, 48, 36, 32, 28, 28, 28, 28.
```
In particular five phases already attain the full-bank worst penalty, but not the full profile. Four phases occupying the four classes mod 4 retain the full profile through degree 3, but not degree 4: for phases {0,1,2,3} the dimension-nine reduced profile is (0,0,1,1,4,4,5,5,8), compared to (0,0,1,1,3,3,4,4,7) on all eight. This is a one-mode result; it does not add Smith penalties across modes.
