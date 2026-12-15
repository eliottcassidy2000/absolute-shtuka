# The joint height gallery is opposite in Baire category and Haar measure

The [single-place Haar time law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8638b63c3e63e21b178de3c2c94a10169fe19bb0/notes/haar-height-strong-law-and-longest-bad-runs-20261215.md) samples a random slope. The [finite-prefix spectrum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/60363ef94a2ac264221195ce1a94be55783a625e/notes/height-exceptional-slope-spectrum-in-every-digit-cylinder.md) instead asks what completions are possible. Using the [common quadratic norm control](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5cc67d34b1748d9d66aa77aac6d757eefd3896cd/research/one-quadratic-norm-for-joint-prime-jets.md) and [joint depth diamonds](https://github.com/eliottcassidy2000/absolute-shtuka/blob/83b2ec90057b0ddbdfc2278d80f753857d012e0f/research/absolute_shtuka_joint_prime_depth_diamonds_20261215.md), the two viewpoints can be separated sharply on the whole product of local slope spaces.

Fix a nonempty finite prime set S, P=product of its primes, and slope tuple c=(c_p) in the product of Z_p. Along diagonal depth t impose x+c_p y≡0 mod p^t at **all** p∈S on one integer vector. Let λ_t be the shortest nonzero Euclidean length in this joint lattice. Fix 0<ε<P^(−1/4), and define
```
H(N)=max_(1≤t≤N) P^(t/2)/λ_t,
M(N)=longest consecutive run in [1,N] with λ_t≤ε P^(t/2).
```
H is normalized covering height up to constants in this rank-two model.

**Theorem.** For any prescribed countable list of positive functions ψ(N)→∞, there is a residual set of tuples, of Hausdorff dimension zero, with all of the following:
- limsup M(N)/N=1, even with one common primitive line short at every individual place throughout those long runs;
- limsup log_P H(N)/N=1/2, the maximum possible value;
- for every listed ψ, both H(N)/ψ(N) and M(N)/ψ(N) tend to zero **along a common unbounded subsequence** (which can depend on ψ).

Thus in the topology of finite digit information, a generic tuple has arbitrarily extreme *and* arbitrarily quiet stages. This is not a Haar prediction: the residual set is Haar-null. In particular topologically generic tuples have nearly full-length simultaneous runs on a common line, in contrast to [the Haar simultaneous-run result](https://github.com/eliottcassidy2000/math/blob/49cb9017e88b6b27c89fc28a9b1ecbcb34fd31f9/research/heraclitus_simultaneous_haar_height_runs_different_lines_20261215.md), where simultaneous runs are logarithmic and eventually have different local primitive lines.

## Dense bursts, small covers

For integers j,K≥1 take the union over n≥K and integers |r|≤exp(n/j) of the joint cylinders c_p≡r mod p^n for all p∈S. This set is open and dense: in any prescribed finite jet choose one integer CRT representative r, then choose n as large as necessary. Intersect over j,K. In each witness cylinder the primitive vector (−r,1) is in every joint lattice for t≤n, and its length is O(exp(n/j)). It is individually short at every p once t≥2n/(j log p_min)+O_(ε,S)(1). Thus both burst conclusions follow by letting j→∞. The upper ceilings M(N)≤N and H(N)≤P^(N/2) are automatic.

Use product metric d(c,c')=exp(−min_p v_p(c_p−c'_p)). A depth-n joint cylinder has diameter exp(−n). For each j, at depth n only O(exp(n/j)) witness cylinders occur. The Hausdorff cover series converges for every exponent greater than 1/j, so the burst set has dimension zero. It is also Haar-null directly: each cylinder has mass P^(−n). This does not use an independence argument.

## Dense quiet completions

In any prescribed joint jet, let a be its integer CRT representative and D0 its precision product. Take a positive nonsquare D=(4P)²+1. It is a square in each Q_p involved (simple Hensel root at odd p; at 2 it is 1 modulo 8). At each place choose either local square root and set c_p=a+D0 sqrt(D). Then
```
F(x,y)=(x+a y)^2−D D0² y²
```
is a single nonzero integer for every nonzero integer pair and is divisible by P^t on the joint lattice. Thus λ_t≥C P^(t/2) at every depth; H(N) is bounded by C^−1 throughout this completion.

Its bad-run lengths are also bounded. At adjacent depths distinct short directions are impossible: their determinant is divisible by the earlier index P^t, but its absolute value is ≤ε² sqrt(P) P^t<P^t. Along any one primitive line w the logarithm of the normalized shortest length is piecewise linear, since an integer multiple must supply p^max(t−v_p,0) at each place, where v_p=v_p(x+c_p y). Its slopes are
```
sum_(p:t>v_p) log p − (log P)/2.
```
None is zero because P is squarefree; the finitely many slopes are bounded away from zero by a constant depending only on S. The global normalized lower bound at integer depths extends to real depths up to a fixed factor by the bounded slopes. A sublevel interval below log ε is therefore bounded in length, uniformly in the primitive line, by that lower bound and the nonzero slope gap. Consequently M(N) is bounded on this quadratic completion as well.

For each ψ, integers m,K≥1, the union over N≥K of the conditions H(N)<ψ(N)/m and M(N)<ψ(N)/m is open because it depends on a finite jet, and dense by the quiet completion. Intersect these over ψ,m,K and with the burst set; Baire gives the claimed residual set. One can also exclude tuples having a rational component by intersecting another residual set.

These are exact statements about alternative completions of any finite marked data. Neither Baire genericity nor Haar genericity is evidence for the fixed Fibonacci or logarithmic slope, and this does not construct the released paired-label transport.
