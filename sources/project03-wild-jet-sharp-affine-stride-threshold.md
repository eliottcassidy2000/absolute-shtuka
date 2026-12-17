# The sharp stride threshold for the full wild Smith profile

The [normalized logarithmic marked lattice](https://github.com/eliottcassidy2000/math/blob/50891528af34a697bf0f90892ae243cd6e4ba6af/research/project03-normalized-jet-logarithmic-marked-lattice.md) removes the grade factors before comparing strides. Here retain the **original, unnormalized** split branch and use the [complete weighted-ordering Smith formula](https://github.com/eliottcassidy2000/absolute-shtuka/blob/16d993c72526218748ad9afc370979c5c8a57670/sources/project03-single-wild-jet-complete-smith-via-weighted-p-ordering.md).

**Theorem.** Fix a length N+1 branch, N≥1, and write λ_i(s) for the i-th Smith exponent (i=0,…,N, increasing order) at stride p-exponent s. The exact stabilization threshold is
```
s0=floor(log_p N).
```
For every s≥s0 there are constants κ_i depending only on p,N such that λ_i(s)/ρ=s i+κ_i, with ρ=v_R(p). For every s<s0 the one-step differences do **not** all equal ρ·i. Thus even the first shell in which the stride power can still lie inside the physical label interval already has the final affine law.

## The boundary exchange

Use the complete residue-ordering formula with d=p^s; a prime-to-p factor can be removed by an integral coordinate change. The partial sum indexed by r, a=N−r+1, uses the weighted Vandermonde minimum formed from v_p(F_a(j)), F_a(j)=∏_(0≤k<a)(j−dk), and pair interactions v_p(j−i). For a=0 the weighting is zero, so assume a>0 and exclude j=0.

If p^s>N, all weights are exactly a·v_p(j) on 1,…,N. The only remaining shell is P=p^s≤N<pP. Here the weight is still exactly a·v_p(j) except that a multiple j=tP is forbidden when 1≤t<a. Indeed for v_p(j)<s the j term wins in every factor; otherwise j=tP with 1≤t<p and, if t≥a, the factors t−k are all units.

Consider an optimizer of the relaxed problem with just the weights a·v_p(j) and no forbidden multiples. There are r selected and exactly a−1 omitted labels. Suppose a forbidden multiple j is selected; there is some omitted label u which is not forbidden, because there are at most a−1 forbidden labels including j.
- If u is another multiple of P, exchange it with j at no cost: all such multiples in this shell have the same weight and the same collision valuations with all other labels.
- Otherwise, at each residue level ℓ with v_p(u)<ℓ≤s, replacing j by u saves a units of weight, one level at a time. The gain in collision cost at that level is n_u−(n_0−1), where n_u and n_0 count the selected labels in the two classes before the swap. Full inventories of two classes in 1,…,N differ by at most one. The u-class is missing u, and the zero class is missing at most a−1 labels, so the gain is at most a. Below these levels the two labels agree, and above them all classes are singletons. Thus the exchange cannot increase total cost.

Iterating gives an optimum avoiding the forbidden multiples. The minimum weighting penalty is therefore exactly the same as in the higher-stride regime for every a. Only the linear term s·j changes in the cumulative Smith sum, giving λ_i(s+1)−λ_i(s)=ρ·i.

## Why it cannot start earlier

Modulo p the substitution series is T^(p^s), so the number of zero Smith exponents at stride exponent s is floor(N/p^s)+1. If s<s0, the next stride still has at least two zeros. An affine step adding ρ·i would leave at most one zero, contradiction. For example at p=3 and N=12, the difference from s=2 to s=3 is exactly (0,1,…,12) in p-digits; the difference from s=1 to s=2 is not. The offsets κ_i for this example are (0,−2,−3,−2,−3,−3,−2,0,0,3,3,4,5). These are Smith offsets after subtraction, **not** the Smith profile of the column-normalized log lattice. The result is local, not a marked equality between unnormalized banks or a gluing theorem.
