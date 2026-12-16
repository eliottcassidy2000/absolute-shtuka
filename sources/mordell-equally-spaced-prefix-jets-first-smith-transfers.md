# The first divisibility transfers in the Mordell prefix jet matrix

The [coincident-prefix Vandermonde identity](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7cf1f81774e3eadb5d52ddb24a63b4dcf3b5384f/sources/mordell-coincident-prefix-vandermonde-contact.md) gives a determinant, but a determinant alone cannot price the separate integral reads. For equally spaced coincident indices, the full Smith profile through jet depth 2p−1 has a simple rule: **start with the exponents a,2a,...,Da. For each s with s+p−1≤D, transfer one p-adic digit from position s to position s+p−1. Sort the resulting list.** Here a=v_p(L)≥1, L is the index spacing, and D is the number of difference columns and the maximum Hasse order. Units at the comparison place are specified below.

For example, at p=3 and a=1, depth 4 gives (0,1,4,5) rather than (1,2,3,4). At depth 5 the two transfers sharing position 3 cancel there and the result is (0,1,3,5,6). This is precision of the whole integral comparison map, not the vanishing order of one chosen stencil.

## Reduce to one substitution

Use D+1 coincident indices j0,j0+L,...,j0+DL at a nonzero branch b, in the stride-h prefixes from the Vandermonde note. Work at a p-adic place where b, h and b^h−1 are all units. Then u=(t/b)^h−1 is an integral coordinate with unit linear coefficient, the prefactor in the difference formula is an integral unit, and multiplication by (1+u)^(j0+1) is an integral unit on truncated jets. The normalized difference columns are therefore (1+u)^(iL)−1 for 1≤i≤D. The ordinary binomial finite-difference matrix changes these columns unimodularly into w,w²,...,w^D, where w=(1+u)^L−1. No divided powers are used to change columns.

Let c=binom(L,p), whose valuation is a−1, using c=(L/p) binom(L−1,p−1) and the p-unit second factor. Through degree 2p−1, each coefficient of w except degree p is divisible by L in Z_p, by binom(L,j)=(L/j)binom(L−1,j−1) when j is prime to p. There is an integral change of variable v=u+O(u²) in which
```
w = L v + c v^p mod v^(D+1).
```
Indeed solve successively for the coefficients of v in L v+c v^p=w. The coefficient at each new degree in v^p is already determined by earlier degrees. Below degree 2p, v^p is congruent to u^p modulo p, so after subtracting c v^p every coefficient to be divided by L is integral. This includes the coefficient of degree p because the leading coefficient of v is 1. When D<p, simply take v=w/L truncated at degree D.

Now for 1≤s≤D the only possible nonzero entries of the s-th column in v-coordinates are L^s at row s and s L^(s−1)c at row s+p−1. Terms with two c factors begin in degree at least 2p (the case s=1 has no such term). For D≤2p−2 these off-diagonal positions form disjoint pairs. The associated two-by-two block has smallest exponent s a−1, since s<p, and determinant exponent (2s+p−1)a. Its second exponent is therefore (s+p−1)a+1. For D=2p−1 just one chain links three positions 1,p,2p−1. In that block the two off-diagonal entries have valuations a−1 and p a, respectively. The minimum entry valuation is a−1; the minimum valuation among two-by-two minors is (p+1)a−1, attained by their product; the determinant gives the last exponent. This yields (a−1,p a,(2p−1)a+1), exactly the net transfer rule.

The formulas use v_p(p)=1; at a ramified place the exponents in uniformizer digits are multiplied by the ramification index. If the coordinate stride or the prefactor is not a unit, additional matrix effects can occur. No arbitrary-index or larger-depth formula is claimed. The [sparse Hasse clock](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9280e400f6009270b0e7718f800ba1495df8493a/sources/mordell-prefix-sparse-hasse-jets-and-denominator-contact-ledger.md) concerns periods of individual prefix reads; this is a distinct integral cokernel of their signed differences. The local calculation does not settle the Mordell height comparison.

## Exact replay

The replay directly eliminates the unnormalized binomial matrix modulo a sufficiently large power of p; it does not assume the change-of-variable proof.

```js
function inv(a,m){let x=1n,y=0n,b=m;while(b){const q=a/b;[a,b]=[b,a-q*b];[x,y]=[y,x-q*y];}if(a!==1n)throw Error("unit");return (x%m+m)%m;}
function check(p,a,d){
 const P=BigInt(p),N=2n*P**BigInt(a)*(p===2?3n:1n),vN=a+(p===2?1:0);
 const K=(d+1)**2*(vN+1),Q=P**BigInt(K);
 const mod=x=>(x%Q+Q)%Q, val=x=>{if(!x)return K;let v=0;while(x%P===0n){x/=P;v++;}return v;};
 function choose(n,k){let z=1n;for(let j=1n;j<=k;j++)z=z*(n+1n-j)/j;return z;}
 const B=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>mod(choose(N*BigInt(j+1),BigInt(i+1)))));
 const got=[];
 for(let s=0;s<d;s++){
  let v=K,i0=s,j0=s;
  for(let i=s;i<d;i++)for(let j=s;j<d;j++)if(val(B[i][j])<v){v=val(B[i][j]);i0=i;j0=j;}
  if(v===K)throw Error("precision");got.push(v);
  [B[s],B[i0]]=[B[i0],B[s]];for(const row of B)[row[s],row[j0]]=[row[j0],row[s]];
  const z=P**BigInt(v),u=inv(B[s][s]/z,Q);
  for(let i=s+1;i<d;i++){const t=mod((B[i][s]/z)*u);for(let j=s;j<d;j++)B[i][j]=mod(B[i][j]-t*B[s][j]);}
 }
 const want=Array.from({length:d},(_,i)=>(i+1)*vN);
 for(let s=1;s+p-1<=d;s++){want[s-1]--;want[s+p-2]++;}
 want.sort((a,b)=>a-b);if(String(got)!==String(want))throw Error(JSON.stringify([p,a,d,got,want]));
 return got;
}
for(const p of [2,3,5,7,11])for(const a of [1,2,3])for(let d=1;d<=2*p-1;d++)check(p,a,d);
console.log(check(3,1,5),check(5,2,9));
```
