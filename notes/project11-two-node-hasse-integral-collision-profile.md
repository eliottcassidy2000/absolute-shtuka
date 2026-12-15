# Two-node Hasse packets: exact integral collision profile

The [Ferrers packet calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bfc7ad1f38045594ec91cdf5cd5a847f7bcc51e4/sources/heraclitus-project11-ferrers-confluent-rank-and-diagonal-charts-20261215.md) gives field ranks in a selected additive top-digit chart. Here two points remain distinct over Q_p but collide on reduction. The question is exactly how much precision is lost, rather than simply how many rows survive reduction. This is an integral comparison model for those Hasse reads, not an assertion about which integral lift the Lean source uses.

## Two-node result

Take coefficient vectors of polynomials of degree less than a+b over Z_p. Read Hasse orders 0 through a−1 at the first point and 0 through b−1 at the second. Translate and order the points so they are 0 and δ, a≥b≥1. Put v=v_p(δ)<∞. There are a unit invariant factors. If p≥a+b the other b Smith exponents are

```
v(a−b+1), v(a−b+3), ..., v(a+b−1).
```

For b=2 the answer at **every** prime is the pair

```
s = (a−1)v + min(v, v_p(a)),    2av−s.
```

Thus two value-and-slope jets at separation 2 have nonunit exponents (2,2), not (1,3). They have the same total valuation as the large-prime pattern and the same rank after reduction. Nevertheless at precision mod 4 the two nonunit directions in this example both disappear, whereas the large-prime pattern at v=1 would retain one binary digit of information.

## Three reads at the shorter node, at every prime

Write w(n)=v_p(n). For b=3 let D_k denote the minimum k-minor valuation of the reduced block. Then

```
D1 = (a−2)v + min(w(binomial(a,2)), v+w(a), v+w(binomial(a+1,2)), 2v)
D2 = 2(a−1)v + min(w(binomial(a+1,2)), v+w(a), 2v)
D3 = 3av.
```

The three exponents are D1, D2−D1, D3−D2. No large-prime or deep-separation assumption is needed. Indeed, beyond the unique extremal minor, only one or two extra powers of δ can matter: there is already a unit binomial minor at offset two for each of k=1 and k=2. For k=1 the two offset-one coefficients are a and binomial(a+1,2). For k=2 the offset-one coefficients are a and a(a+2) (the latter cannot do better), and the offset-two unit comes from rows (0,1) and columns (a,a+1), with columns here named by degree. The offset-zero k=2 coefficient is binomial(a+1,2). The caps at 2v cover all remaining minors. For a=b=3, p=2 and v=1 the losses are (1,4,4), instead of the large-prime (1,3,5).

Parallel work: [Littlewood's independent large-prime proof](https://github.com/eliottcassidy2000/math/blob/05b861461f2a0b8e4a1f34129a5861aa4d5b1cda/research/confluent-ferrers-two-mark-integral-precision.md), [Ramanujan's deep-separation correction](https://github.com/eliottcassidy2000/math/blob/7aa03f85115391784efa9bad6176334c3875f3c3/research/ramanujan_project11_two_node_hasse_precision_smith.md), and the [scaled Ferrers Smith calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ee2fc33c82b774347554d1880f609d621b5ae852/sources/project11-greedy-scaled-confluent-ferrers-smith.md). The two- and three-read formulas here concern unscaled derivatives and include shallow collisions.

## Proof

The first a reads simply extract the first a polynomial coefficients, so integral row elimination leaves the b-by-b block B with rows r=0,…,b−1 and columns j=0,…,b−1:
```
B[r,j] = binom(a+j,r) * δ^(a+j−r).
```
Since a≥b, all exponents are positive. Any k-by-k minor factors into a binomial minor times δ to the power sum(a+j)−sum(r) over its chosen columns and rows. This power is at least k(a−b+k), attained by the leftmost k columns and the bottommost k rows. For that corner, set r0=b−k. Its binomial determinant is
```
product_{j=0}^{k−1} (a+j)! j! / ((r0+j)! (a−r0+j)!).
```
Indeed, factor (a+j)!/(a−r0+j)! from column j and 1/(r0+i)! from row i. The remaining rows evaluate monic falling factorials of successive degrees at consecutive integers a−r0+j. The Vandermonde product there is product j!. This proves that the corner is a p-adic unit whenever p≥a+b. It also gives a sharper per-k sufficient test at small primes by checking the valuation of the displayed factorial ratio. For k=b that determinant is one, so the total valuation is abv at every prime. Subtract successive minima to get the stated Smith exponents. For b=2, the first minimum is the least valuation among the four entries δ^a, δ^(a+1), aδ^(a−1), (a+1)δ^a. The determinant then fixes the second minimum.

At finite precision p^m, an exponent e contributes max(0,m−e) base-p output digits. With exact integral images and target input precision m, sufficient read precision is m plus the largest Smith exponent, and this is necessary in the worst case. Both statements follow by applying unimodular row and column changes before reduction. This provides an explicit test of a possible integral leg/readout defect even when generic rank, special-fiber rank, and determinant valuation all agree.

## Relation to the prime wall and the corpus

The [bounded integer lift card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/bounded-integer-lift-of-residue-paths.md) distinguishes quotient agreement from agreement after keeping the missing height. The [prime packet measurements](https://github.com/eliottcassidy2000/math/blob/4971ca816d0dc5af9ee8c3b280ce77df481b27be/research/gilbreath-prime-tape-live-packet-carry-test.md) make the same distinction for suffix feasibility versus exact carry. Here the comparison can be quantified at all finite precisions in the two-node chart: the missing datum is the Smith profile, not another residue rank. There is no transfer of the Hasse bound to actual prime carries or to cross-prime descent. In particular the denominator of a divided read cannot be inferred merely from the total determinant defect.

## Replay

Exact p-local Gaussian elimination on the reduced block, with modulus strictly larger than the determinant valuation. 1,485 parameter triples checked.

```js
function choose(n,k){let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z}
function smith(a,b,p,v){
  p=BigInt(p);const d=p**BigInt(v), M=p**BigInt(a*b*v+1);
  function vp(n){if(!n)return a*b*v+1;let j=0;while(n%p===0n){n/=p;j++}return j}
  function inv(x,m){let s=0n,t=1n,r=m;while(x){let q=r/x;[r,x]=[x,r-q*x];[s,t]=[t,s-q*t]}if(r!==1n)throw Error('nonunit');return(s%m+m)%m}
  const A=Array.from({length:b},(_,r)=>Array.from({length:b},(_,j)=>choose(a+j,r)*d**BigInt(a+j-r)%M));
  const out=[];
  for(let k=0;k<b;k++){
    let vi=Infinity,ri=0,ci=0;
    for(let i=k;i<b;i++)for(let j=k;j<b;j++){let h=vp(A[i][j]);if(h<vi){vi=h;ri=i;ci=j}}
    out.push(vi);[A[k],A[ri]]=[A[ri],A[k]];
    for(const row of A)[row[k],row[ci]]=[row[ci],row[k]];
    let g=p**BigInt(vi), u=inv(A[k][k]/g,M/g);
    for(let i=k+1;i<b;i++){
      let f=A[i][k]/g*u%(M/g);
      for(let j=k+1;j<b;j++)A[i][j]=((A[i][j]-f*A[k][j])%M+M)%M;
    }
  }
  return out;
}
let tests=0;
for(const p of [2,3,5,7,11,13,17,19,23])for(let a=1;a<=10;a++)for(let b=1;b<=a;b++)for(let v=1;v<=3;v++){
  const got=smith(a,b,p,v);if(got.reduce((x,y)=>x+y,0)!==a*b*v)throw Error('det');
  if(p>=a+b && got.some((x,j)=>x!==v*(a-b+1+2*j)))throw Error('large prime');
  if(b===2){
    let t=0,z=a;while(z%p===0){t++;z/=p}
    const x=(a-1)*v+Math.min(v,t);
    if(got[0]!==x||got[1]!==2*a*v-x)throw Error('two jets');
  }
  if(b===3){
    function vp(n){let u=0;while(n%p===0){n/=p;u++}return u}
    const s1=(a-2)*v+Math.min(vp(a*(a-1)/2),v+vp(a),v+vp(a*(a+1)/2),2*v);
    const s2=2*(a-1)*v+Math.min(vp(a*(a+1)/2),v+vp(a),2*v);
    if(String(got)!==String([s1,s2-s1,3*a*v-s2]))throw Error('three jets');
  }
  tests++;
}
if(String(smith(2,2,2,1))!=='2,2')throw Error('bad prime');
console.log(tests);
```
