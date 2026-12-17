# Off-grid oblique Witt cuts can skip primes and change the winner periodically

This extends the [primitive oblique facet score](https://github.com/eliottcassidy2000/absolute-shtuka/blob/15e083335b58d53041c89c46b1636c60e07b5422/sources/effective-ridout-witt-oblique-facet-primitive-score.md). The [two-prime reduction with one strict marked slot](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2a2491ca9d58e2ac718bb5db802acf11d731e1e1/sources/effective-ridout-depth-three-two-prime-compiler-all-strict-cutoffs.md) does not imply unimodality for an off-grid facet. There is a residue-wise substitute at first order.

## One fixed cut, two eventual winners

Take four slots with weights 1,p,p² per slot, and normalize their weights to s_1+…+s_4=1. Keep the strict cut 2s_1+s_2<2/3. Its primitive outward normal in the free simplex chart is (2,1,0). It has positive facet mass B and normalized flux C/B=3−4·2/3=1/3. By the uniform facet expansion, the prime that maximizes the first-order score maximizes the retained fraction, hence minimizes A_p/R_p for large degree if its score has a positive gap.

If 3|e, every grid position lies exactly on a layer. With x=1/p, the score divided by B is (1+x−2x²)/3. Its maximum as a real function is at x=1/4, so among primes only 3 and 5 can win. The sum 1/3+1/5>1/2 implies that 5 wins strictly. The limiting score at p→∞ is 1/3, also strictly smaller.

If e≡1 mod 3, for p≠3 the fractional position of 2ep²/3 is 2/3, giving endpoint coefficient η=−1/6. Thus their score divided by B is (1+x)/3. If e≡2 mod 3 then η=+1/6 and the score becomes (1+x+2x²)/3. Both increase in x, so 2 wins among p≠3. The exceptional prime 3 has score 10/27 on both residues, losing to 2 and 5. Uniform error and a positive gap make 2 the unique worst prime for all sufficiently large e with 3∤e.

Thus one fixed leading volume has actual worst primes cycling 5,2,2 with e mod 3, eventually. On either nonzero residue, even the exact ratios for p=2,3,5 have a strict interior maximum at 3 for sufficiently large e. The skip is caused by the grid mark, not a change of continuous shape.

## At most two candidates per prime residue, at first order

Let Q be a common denominator of all primitive facet offsets, fix e mod Q, and let r≥2. Keep exceptional primes dividing Q individually. For each other prime residue a mod Q, the endpoint marks are constant in that class. The score on it at x=1/p is
```
g_a(x)=C(1+x+…+x^(r−1))+(C+D_a)x^r,
D_a=2·Σ_facets B_j η_j(e a^r).
```
Here the notation η_j(e a^r) means evaluate ceil(e a^r b_j)−e a^r b_j−1/2. A multiple of Q in e a^r does not alter this value. For C>0 the sign of g_a'(x) is the sign of
```
C·Σ_(k=1)^(r−1) k x^(k−r) + r(C+D_a),
```
which is strictly decreasing in x. Thus there is a unique peak if the derivative changes sign, else the score is monotone. Among primes in that residue it suffices to check the two bracketing primes (in that class) around the peak in p, or the smallest class prime if the peak is before the class starts. If the score is monotone increasing in x the smallest prime also suffices. If C<0 the same derivative expression increases, so any interior critical point is a minimum: compare the smallest class prime and the p→∞ value C. If C=0 the score is a monomial and may even be exactly constant. This is a first-order compiler: a strict global maximum above the tail value is isolated by a positive gap (all classes tend to C), so that winner transfers to the full count for large e in the fixed degree residue. Ties, and equality with the tail, need finer terms. No conclusion about global shtuka geometry follows.

## Archived transfers

- [Signed prime knots](https://github.com/eliottcassidy2000/math/blob/16f9cc8449a43a42d155d279da7265edf0b4c1db/05-knowledge/results/rh_twenty_four_twenty_five_transfer_atlas_20261209.md): first separate samples where the discretization mark agrees, then transfer the inequality. There it is an RH-sensitive sign test; here the residue split is exact and finite.
- [Primitive Mondrian shape rays](https://github.com/eliottcassidy2000/math/blob/16f9cc8449a43a42d155d279da7265edf0b4c1db/research/mondrian-primitive-fixed-gap-shape-collision-exact-delay.md): a primitive mark makes the candidate list discrete. Neither the smooth scale nor the tile count controls the deleted points.
- [Gilbreath CRT one-tie phase rigidity](https://github.com/eliottcassidy2000/math/blob/16f9cc8449a43a42d155d279da7265edf0b4c1db/research/gilbreath-one-tie-crt-cover-phase-rigidity.md): same endpoint tape and prime inventory need not agree after shifting residue ownership. Our changed mark is the exposed boundary residue. This analogy gives no actual prime-gap wall control.

## Independent exact count check

W is the exact weight count for one slot; U is that for two. This replay omits the asymptotic formula entirely. The full sampled order at e divisible by 3 is not needed by the theorem (e.g., p=3 and 7 may change places before the gap takes effect).
```js
function count(p,e,w1,w2,a,b){
 const L=p*p,N=e*L,W=Array(N+1).fill(0n);W[0]=1n;
 for(const k of [1,p,L])for(let i=k;i<=N;i++)W[i]+=W[i-k];
 const U=Array(N+1).fill(0n);U[0]=1n;
 for(const k of [1,p,L,1,p,L])for(let i=k;i<=N;i++)U[i]+=U[i-k];
 let A=0n,R=0n;
 for(let u=0;u<=N;u++){
  A+=U[u]*U[N-u];
  for(let v=0;v<=N-u && b*(w1*u+w2*v)<a*N;v++)R+=W[u]*W[v]*U[N-u-v];
 }
 return [A,R];
}
function order(e,P){
 return P.map(p=>[p,...count(p,e,2,1,2,3)]).sort(([_p,a,r],[_q,b,s])=>b*r>a*s?-1:b*r<a*s?1:0).map(t=>t[0]);
}
for (const e of [30,31,32,60,61,62,120,121,122]) {
 const row=order(e,[2,3,5,7]);
 if(row[0] !== (e%3 ? 2 : 5))throw Error([e,row]);
 if(e%3 && row.indexOf(3)<row.indexOf(5))throw Error("missing valley");
 console.log(e,row);
}
```
