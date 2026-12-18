# Quarter-marked dyadic ladders: stability without exact cuts

Use the [same-source nearest-rounding covariance](https://github.com/eliottcassidy2000/absolute-shtuka/blob/87a62107c0c6cfb4495262427c56315785e28948/sources/project-zeros-common-shift-rounding-covariance-actual-lean-step.md), with dyadic grid widths δ_i=2^i h. At row i prescribe the offset m_i δ_i/4, where m_i∈{0,1,2,3}. Normalize each signed error to variance one and average a single common shift over the coarsest period. A shared input law does not alter this averaged Gram.

**The Gram is uniformly conditioned exactly when consecutive runs of zero marks are bounded.** An odd quarter mark may destroy an exact half-step cut, yet it contributes its own orthogonal variance. In particular alternating half-steps and quarter-steps can be uniformly stable without any exact cut in the adjacent-difference matrix.

## Orthogonal component from an odd quarter

Let b_i∈{−1,1} be the sign of the leading binary fractional digit of the uniform coordinate in units δ_i. Then b_(i−1) is its second digit, with the subsequent digits indexed in descending order. All are independent symmetric bits. Up to one common sign, a normalized centered ramp is √3 times the series with coefficients 1/2, 1/4, 1/8, … on those digit signs.

Nearest rounding shifts this coordinate by (2−m_i)/4. A shift by an even multiple of a quarter only changes the sign of its leading digit (or neither). A shift by an odd multiple of a quarter changes the leading sign to ± b_i b_(i−1), reverses the second sign, and leaves all later digits unchanged. This is the two-bit carry truth table. Consequently an odd row contributes the **unique Walsh product** b_i b_(i−1) with squared coefficient 3/4; every even row is linear in single bits, and no other odd row has this product. Distinct products are orthogonal to one another and to all single bits. No claim of probabilistic independence is needed.

Write a linear combination of the errors as A+B+N, where A uses the even-mark rows, B the single-bit parts of the odd-mark rows, and N the distinct Walsh parts of the odd-mark rows. For even and odd coefficient vectors u,v, respectively,

    ||N||² = 3||v||²/4,      ||B||² ≤ ||v||²/3.

Indeed the odd-odd Gram is (9I−R)/8 where R_ij=2^(−|i−j|): the relative offset in finer stride units is a quarter or three quarters for any two odd marks. Subtracting the Walsh diagonal gives (3I−R)/8, and R≥I/3 by the geometric-series symbol, including restrictions to a subset.

If L is the longest zero-mark run, replace odd slots temporarily by half marks to form a full half-step ladder. This does not change the even-even principal block. The [exact half-step block law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/362b46d428c866c49ad4384e53e2f0fc55490357/sources/project-zeros-half-step-dyadic-stability-exact-blocks.md) now has longest block at most L+1, including its final row. Its adjacent-difference transform has norm at most 3/2. The least block eigenvalue is bounded below by the unpinned-first case, so

    ||A||² ≥ a_L ||u||²,   a_L=(2/3)(1−cos(π/(2L+3))).

Because N is orthogonal to A+B, the full norm F=||A+B+N|| satisfies ||u||²≤(13/(9a_L))F² and ||v||²≤(4/3)F². For the former, use ||A||≤||A+B||+||B||≤||A+B||+(2/3)||N|| and Cauchy. The Gram minimum is therefore at least 1/(13/(9a_L)+4/3). The Gram maximum is ≤3 by the absolute geometric row-sum bound. Conversely a length-L zero-mark run is exactly the [unshifted dyadic Gram](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d77950af519cca9061e856de5c002e9e27ab6139/sources/project-zeros-dyadic-rounding-gram-exact-inverse-and-stability.md) on a principal block, so unbounded runs force the minimum to zero. These estimates also give matching order L⁻² when L grows.

The criterion extends to arbitrary omitted widths: fill each omitted dyadic rung with a half mark, then take the principal submatrix on the original rows. Its longest zero run is exactly the longest consecutive run of *present* zero-mark widths. The upper bound again comes from that run itself. No arithmetic marks on the original rows are changed.

## Band and cuts

For i<j write the covariance as 2^(i−j)α_i when j−i≥2 and 2^(i−j)β_i when j=i+1. In the scalar Bernoulli formula α_i uses m_i alone; β_i uses m_i−2m_(i+1) modulo four. The four values at 0,1,2,3 are (−1/2,−1/8,1,−1/8). Under adjacent differences the matrix is pentadiagonal, and its distance-two entry at (i,i+2) is (α_i−β_i)/4. Its first upper diagonal at (i,i+1) is (β_i−1)/2+(β_(i−1)−α_(i−1))/8, with the final summand absent for i=0.

An exact cut immediately after a nonterminal row i with two later rows present requires and suffices that m_i=2 and m_(i+1) is even. Indeed the two crossing distance-two entries first force the adjacent correction from row i−1 to vanish and require α_i=β_i; then the crossing first diagonal requires β_i=1. At the final possible cut only β_i=1 is needed: a half mark followed by an even mark, or a zero mark followed by an odd mark. With alternating marks 2 and 1, neither test cuts a block. This gives the stated example where conditioning is recovered without exact orthogonal blocks after adjacent differences.

## Exact check

The following compares the Walsh Gram with the pair covariance in every quarter-marked bank through six rows. All bits down to index −1 are explicit and the geometric tail contributes exactly 2^(−i−j−4). Integer scaling avoids floating point.

```js

const mod4=a=>(a%4+4)%4;
let checks=0;
for(let n=1;n<=6;n++)for(let mask=0;mask<4**n;mask++){
 const P=1n<<BigInt(n+2), B=P*P;
 const m=Array.from({length:n},(_,i)=>(mask>>(2*i))&3);
 const V=m.map((s,i)=>{
  const x=new Map();
  const q=mod4(2-s),top=q===2||q===3?-P/2n:P/2n;
  x.set(q%2?"pair"+i:i,top);x.set(i-1,q%2?-P/4n:P/4n);
  for(let j=i-2;j>=-1;j--)x.set(j,P>>BigInt(i-j+1));
  return x;
 });
 for(let i=0;i<n;i++)for(let j=i;j<n;j++){
  let z=B>>BigInt(i+j+4);
  for(const [k,a] of V[i])z+=3n*a*(V[j].get(k)||0n);
  const t=mod4(m[i]-m[j]*2**(j-i)+2), f=[8,-1,-4,-1][t];
  const want=i===j?B:(B>>BigInt(j-i+3))*BigInt(f);
  if(z!==want)throw Error([n,mask,i,j,z,want]);
  checks++;
 }
}
if(checks!==104372)throw Error("coverage");
console.log(checks);
```

The source's [same-object comparison theorem](https://github.com/Deicyde/alpoge-dec14/blob/97456339ecfa53d170bb67810b5134415d4f9598/Arithmetic/project-zeros/src/P/M06609.lean#L29-L54) supplies the metric comparison, not the availability of alternative quarter marks across actual primes. The Walsh products are a binary carry diagnostic for a proposed shared chart, not a cross-prime descent construction.
