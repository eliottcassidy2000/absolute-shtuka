# M55674 finite binomial rank comparison and the coordinate-shift moment frontier

Original [M55674](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-01/src/P/M55674.lean) actual L1573–1815 read; [reading edition](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ebfb7833ed6b1d16a628033b1788a0b22f8dde2b/Edition/P/AdditionalResults/V/ValuationsFieldDegreesAndSpecialization.lean) L1579–1821 read. Continues [weighted upper normal-form rank and shifts](https://github.com/eliottcassidy2000/absolute-shtuka/commit/47cf7530f97742db270c540a573114d645bfd3f9).

Crosswalk: w510093 = le_of_shifted_choose_bounds (L1574–1604), w168483 = sum_choose_add_eq_choose (1605–1615), w604450 = choose_le_card_biUnion_antidiag (1616–1637), w920095 = algebraicIndependent_of_finite_degree (1638–1665), w920445 = exists_shift_rank_eval_span_lower_bound (1666–1746), w242273 = degree_le3 (1747–1778), w042552 = relfinrank_adjoin_pow_transcendental (1779 onward). The last has d=0 rank convention for infinite field degree; no fractional interpretation of dim.

The source w242273 is the actual degree comparison: valuation domination supplies a finite shifted upper rank, algebraic independence and denominator basis supply a shifted lower rank, and w510093 removes the additive degree shifts by an asymptotic binomial ratio. The result concerns finite field-degree registers, not an independently reconstructed absolute shtuka.

## 1. Exact finite comparison instead of an asymptotic tail

Let B_m(Q)=binom(Q+m,m), m,e,r,s≥0 integers. The source proves if s B_m(Q)≤r B_m(Q+e) for every Q then s≤r. In fact a single explicit test suffices:
`
Q_*=me(r+1).
s≤r iff s B_m(Q_*)≤r B_m(Q_*+e).
`
The implication from left is monotonicity; if r=0 or me=0 the converse is immediate. Otherwise divide by B_m(Q)>0 and use
`
B_m(Q+e)/B_m(Q)=∏_{i=1}^m(1+e/(Q+i))
 ≤(1+e/(Q+1))^m < 1/[1−me/(Q+1)].
`
The final bound follows termwise from binomial coefficients ≤m^j and extending the geometric series with positive tail. At Q_*, it is strictly below (r+1)/r. Hence s<r+1 and s≤r. This is an elementary finite certificate for the rank-comparison end of w242273 conditional on the source upper/lower rank bounds at this Q, not a Lean patch or an independent valuation theorem.

## 2. Sharpen the lower rank side by preserving named polynomial basis degrees

The source w920445 clears all denominators of an A'-basis with a common scalar Δ, yielding independent evaluated polynomials R_i with d_i=deg R_i, and uses D=max d_i. Let base u' be algebraically independent of size m, as proved in w920095. At evaluated polynomial budget Q, one can retain independently for each basis vector all base monomials of degree≤Q−d_i. The resulting products are k-linearly independent because the evaluated R_i are A'-linearly independent and the base monomials are k-linearly independent. Consequently
`
rank V_Q ≥ Σ_i B_m(Q−d_i),
`
where B_m at negative budget is interpreted as zero. This is the lower analogue of the [coordinate-shift upper bound](https://github.com/eliottcassidy2000/absolute-shtuka/commit/47cf7530f97742db270c540a573114d645bfd3f9). It avoids needlessly paying worst denominator-basis degree in every coordinate. The leading coefficient still measures relative field degree; the next coefficients retain actual shifts.

## 3. Precisely how much of the shift ledger is visible

For a finite list of integer shifts c_i, and Q≥max_i(−c_i), define P(Q)=Σ_i B_m(Q+c_i). This is degree≤m. Its coefficients determine and are determined by power sums p_j=Σ_i c_i^j for j=0,…,m. Indeed m!B_m(Q+c)=∏_{h=1}^m(Q+c+h); the coefficient of Q^(m−j) is a polynomial of degree j in c with leading coefficient binom(m,j). This triangular basis transformation has nonzero diagonal over Q. Thus m+1 exact evaluations at distinct sufficiently large Q recover all these moments by interpolation, and no higher shift moment is forced merely from the entire tail polynomial.

If the number of shifts ≤m, Newton identities recover their multiset exactly. In general even every Q of the polynomial tail can collide: partition the integers 0,…,2^(m+1)−1 by parity of their binary digit sum. These two sets of size2^m have equal powers through degree m because
`
Σ_x (−1)^s₂(x) z^x=∏_{h=0}^m (1−z^(2^h))
`
vanishes to order m+1 at z=1. Differentiation gives equal falling-factorial moments, hence ordinary powers. The two distinct shift banks therefore have identical full shifted-binomial rank polynomials. This is the literal Sierpiński/Thue–Morse binary cancellation dictionary behind the finite-moment failure of an asymptotic dimension register. It is *not* a construction of two actual field specializations unless the shifts are realized there; this is a formal arithmetic obstruction to identifying a named shift bank from its scalar rank polynomial.

Example m=2: {0,3,5,6} and {1,2,4,7} both give cardinality4, sum14 and square sum70, yet are different address banks. Their degree-two shifted rank functions coincide at every nonnegative Q.

## Replay

1,701 exact finite-comparison checks and 140 binary cancellation/Hilbert checks.
```js
function C(n,k){let z=1n;if(n<k||n<0)return 0n;for(let i=1;i<=k;i++)z=z*BigInt(n-k+i)/BigInt(i);return z}
let finite=0,prouhet=0;for(let m=0;m<=8;m++)for(let e=0;e<=8;e++)for(let r=0;r<=20;r++){let Q=m*e*(r+1);if(BigInt(r+1)*C(Q+m,m)<=BigInt(r)*C(Q+e+m,m))throw 'finite';finite++}
for(let m=1;m<=10;m++){let A=[],B=[];for(let x=0;x<1<<(m+1);x++){let y=x,p=0;while(y){p^=1;y&=y-1}(p?B:A).push(x)}for(let j=0;j<=m;j++){let sum=L=>L.reduce((s,x)=>s+BigInt(x)**BigInt(j),0n);if(sum(A)!==sum(B))throw 'moments';prouhet++}for(let Q=0;Q<=m+1;Q++){let sum=L=>L.reduce((s,x)=>s+C(Q+x+m,m),0n);if(sum(A)!==sum(B))throw 'Hilbert';prouhet++}}
console.log({finite,prouhet})
```

## Cursor

w856322, w253136 and w775242 on partial power fields have also been read against edition partialPowerField, pow_mem_partialPowerField and partialPowerField_le_succ. Next complete unread declaration w822496 original L1813, edition partialPowerField_relfinrank_succ L1819. The first lines of it were inspected only. No global existence proof or standalone Lean compilation claimed.
