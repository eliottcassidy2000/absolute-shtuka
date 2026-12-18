# Weighted Newton continuation memory with no annulus separation

Fix a DVR $R$ with uniformizer $\pi$, distinct roots $a_1,\ldots,a_n$ in $R$, and $P=\prod(X-a_i)$. The past is an arbitrary integral polynomial $f$ of degree $<n$. Let $Z$ be *any* set of allowed new singleton addresses avoiding the old roots, and allow arbitrary new values $y$. A continuation glues exactly when $y-f(z)\in P(z)R$. This extends the [deep-annulus memory theorem](https://github.com/eliottcassidy2000/math/blob/4833c1810542345fff62a7f2cdf8899b83c5e717/research/absolute-shtuka-exact-singleton-continuation-memory.md): neither a preferred matching between probes and roots nor a separation inequality is needed.

Put $w(z)=v(P(z))$. If weights are unbounded, exact memory is infinite: even constant pasts differing by a nonzero element can be distinguished by reading at a sufficiently deep singleton. Otherwise run the following weighted Newton ordering, starting with an empty list:
```
lambda_j = max over allowed z of [ w(z) - sum_(i<j) v(z-b_i) ].
If lambda_j<=0, stop. Otherwise pick a maximizing address b_j.
Stop also after n selections.
```
Repeated addresses have score minus infinity. An empty maximum is minus infinity. The output positive exponents $\lambda_0\ge\lambda_1\ge\cdots\ge\lambda_{m-1}>0$ are exactly the Smith exponents in descending order. For residue cardinality $q<\infty$, the number of memories is $q^{\sum\lambda_j}$. The $m$ greedily selected addresses suffice, and **no fewer physical singleton addresses can suffice**, even for adaptive algorithms that can obtain the full residue at each address.

## Proof

Use the monic Newton words $N_j(X)=\prod_{i<j}(X-b_i)$; extend the selected list arbitrarily to a full basis of degree $<n$ if the greedy rule stops early. For each active step $j<m$, every allowed address satisfies $v(N_j(z)/P(z))\ge-\lambda_j$, with equality at $b_j$. The scores are nonincreasing since adding one factor subtracts a nonnegative valuation. If $m<n$, all later $N_j/P$ already take integral values at every allowed address. Therefore a past difference $\sum c_jN_j$ is invisible everywhere when $c_j\in\pi^{\lambda_j}R$ for the active $j$.

Conversely, evaluate successively at the chosen $b_j$. Higher Newton words vanish there, and earlier words already give integral contributions by induction. The remaining diagonal value has valuation $-\lambda_j$, so integrality is equivalent to $c_j\in\pi^{\lambda_j}R$. This proves both the full decomposition and sufficiency of the selected bank. The quotient needs $m$ generators. Each singleton read has a cyclic target, so fewer than $m$ reads cannot inject the quotient over a DVR. For adaptive full reads, run the algorithm on the zero past; fewer reads on that transcript leave a nonzero common kernel, with the same transcript on another state. A yes/no restriction cannot improve this address lower bound.

If $w\le W$, one representative per occupied residue modulo $\pi^W$ suffices for the finite calculation. Equal such residues have the same bounded $w$ (each individual root distance is stable until the cap), and all evaluations are congruent at the required precision. This reduction does not assert that a physically permitted address can be replaced by an arbitrary representative *outside* the allowed set.

## Examples and the retained mark

Over $\mathbb Z_2$ with old roots $0,4,8$, allow all $z\equiv2\pmod4$. Each weight is 3. Choose $2$ first, then $6$: the scores are 3 and 1. A third normalized value is already integral, because any new address is congruent modulo 8 to either 2 or 6 and has valuation 2 from the other one. Thus the state group is $\mathbb Z/8\oplus\mathbb Z/2$, with **16 states and two addresses**, although there are three old roots. With only old roots $0,4$ and the same allowed set, the score is 2 followed by 0; a single probe suffices.

In contrast, allowing the *whole* exact-distance-2 annulus around 0 with roots $0,4$ gives unbounded weights, because it contains $4+2^j$ for arbitrarily large $j>2$. The decision thus needs infinitely many states even though the annulus depth from its named anchor is fixed.

This is the [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) move with a marked reward $w$ at each leaf rather than uniform occupancy. It also sharpens the comparison with the [actual-prime stencil memory](https://github.com/eliottcassidy2000/math/blob/c8ad2df8b316d8c84adc4b3fbb6e805ab040aafb/research/gilbreath-actual-prime-stencils-sharp-memory-through-width-six.md): a common future address distinguishes two interpolation states only at its particular gluing precision. No global shtuka or integer prime-wall statement is used.

## Exact weighted valuation-tournament extremum

Pad the descending exponent list by zeros to length $n$. For each $j\le n$,
```
sum of the first j exponents = max over subsets B of Z, |B|<=j,
                               [sum_(z in B) w(z) - sum_(z<z' in B) v(z-z')].
```
Here the unordered pair sum has no dependence on the ordering. Indeed the dual lattice in the coefficient frame is generated by the integral coordinate basis and the columns $\pi^{-w(z)}(1,z,\ldots,z^{n-1})^{\mathsf T}$. A minor involving $h$ distinct probe columns is divisible, before inserting their weights, by their Vandermonde product: expand on any integral coordinate columns and use alternation. This lower bound for the minor valuation is attained with the $h$ lowest degrees, padding with integral coordinate columns in unused rows. Taking the least minor valuation gives the formula. Thus the greedy Newton algorithm also solves this whole sequence of weighted subset optimizations, where the tournament now consists of the **allowed probes**, not just the old roots.

For the three-root example one can independently enumerate all $8^3$ coefficient representatives modulo 8. Their full modular value vectors on the allowed residues `{2,6}` number 16:
```js
const states=new Set();
for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let c=0;c<8;c++)
  states.add([2,6].map(z=>(a+b*z+c*z*z)%8).join());
if(states.size!==16)throw Error(states.size);
```
