# Extreme Smith multiplicities of the normalized logarithmic jet comparison

The [marked normalized comparison](https://github.com/eliottcassidy2000/math/blob/50891528af34a697bf0f90892ae243cd6e4ba6af/research/project03-normalized-jet-logarithmic-marked-lattice.md) gives the two largest denominator costs: floor(N/p) for powers of log(1+T) expressed in T, and v_p(N!) for powers of T expressed in the logarithmic coordinate. [The first four-grade Artin–Hasse asymmetry](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f0e9d183f23753c57aab82800b0990b081acb760/sources/project03-artin-hasse-fourth-grade-overlap-asymmetry.md) shows why comparing those costs alone is insufficient. Here are the exact multiplicities of both extremes at **every** truncation N.

Use p-digits and put N=pF+r with 0≤r<p. For N≥p, let M_log count the Smith exponents equal to −F in the log-to-ordinary matrix, and M_exp count the Smith exponents equal to −v_p(N!) in its inverse. Then
```
M_log = min(r+1,p−(F mod p))     for odd p,
M_log = 1 + [r=1 and F is even]   for p=2,
M_exp = min(r+1,p−1)              for every p.
```
For N<p both maps are integral and invertible, so all N+1 exponents are zero. Over a ramified mixed-characteristic DVR the exponent values scale by v_R(p), with the same multiplicities. These are only the extremal channels, not a claim about middle factors or about gluing primes.

## Log-to-ordinary, odd p

The multiplicity in question is the rank mod p after multiplying the matrix by p^F. Only rows of output degree pF+s with 0≤s≤r can survive. To contribute to the leading digit, a composition of pF+s into logarithm indices i must have total denominator cost F. Its slack is the sum of i−p v_p(i), and is s. For odd p the only index of positive valuation with slack <p is i=p: for valuation one a larger multiple has slack ≥p, and valuation k≥2 gives p^k−pk≥p. The other contributing indices must lie in 1,…,p−1.

Consequently a surviving column has input degree F+a, a≤r, with exactly F copies of i=p and a small indices. Its residual in row pF+s is
```
binom(F+a,a) · [T^s] h(T)^a,
h(T)=sum_{i=1}^{p−1} (−1)^(i−1) T^i/i  over F_p.
```
This is zero if s<a, and its diagonal entry s=a is binom(F+a,a). The substitution h is unit lower triangular because h'(0)=1; the remaining rank is the count of nonzero diagonal coefficients. By Lucas these are precisely the a with F mod p+a<p. This also describes the marked first-digit matrix, not just its rank.

## Log-to-ordinary, p=2

The only indices with slack zero are 2 and 4, and the sole index with slack one is 1. At output degree 2F write its row as the polynomial in the column marker x
```
A_F(x) = sum_{a+2b=F} binom(a+b,b) x^(a+b)  mod 2.
```
Its top coefficient at grade F is one. The row for output degree 2F+1 is obtained by inserting one index 1 into those compositions and equals x times the even-column part of A_F. If F is even, this row has top degree F+1 and is independent of the first. If F is odd, A_F has no even-column terms: an even column j has b=F−j odd and hence binom(j,b) is even. The extra row then vanishes. This proves the characteristic-two exception without passing through a singular odd-characteristic coordinate change.

## Ordinary-to-log, all p

Multiply the inverse matrix by p^v_p(N!). Again only the bottom r+1 rows survive, as v_p(n!) is strictly smaller before pF. The entry at output degree n and input degree j is j! S(n,j)/n!, where S is a Stirling number of the second kind. Its numerator is the integer finite difference sum of i^n for 0≤i≤j with coefficients (−1)^(j−i) binom(j,i). Columns j≥p vanish because of j!; column zero vanishes on these positive-degree rows. Remove the nonzero row units supplied by n! and reverse the unit triangular finite-difference change on columns 1,…,p−1. What remains is the evaluation vector (i^n) at i∈F_p× for consecutive n=pF,…,pF+r. A Vandermonde determinant, after removing nonzero factors i^(pF), gives rank min(r+1,p−1).

For example at p=2,N=9 the two ranks are 2 and 1; at p=5,N=13 they are 3 and 4; at p=5,N=18 the forward rank is 2 while the reverse rank is 4. The norms in both directions agree until N=p², a fact already implied by the earlier denominator formulas; the leading ranks need not agree below p². At the first asymmetric Artin–Hasse cutoff 3p−2, this computation records only its extremal channels and does not replace the relative block profiles.

The approach uses the [marked lattice register](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md), [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) to keep the Lucas digit, and the [ramified Frobenius register](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/ramified-frobenius/README.md) to distinguish a marked comparison from just a scalar bound. None of these leading-digit matrices is a global shtuka.

## Exact Stirling replay
```js
function verify(M=100){
const A=Array.from({length:M+1},()=>Array(M+1).fill(0n)),B=Array.from({length:M+1},()=>Array(M+1).fill(0n)),F=[1n];
A[0][0]=B[0][0]=1n;
for(let n=1;n<=M;n++){F.push(F[n-1]*BigInt(n));for(let j=1;j<=n;j++){
 A[n][j]=A[n-1][j-1]-BigInt(n-1)*A[n-1][j];
 B[n][j]=B[n-1][j-1]+BigInt(j)*B[n-1][j];}}
let checks=0;
for(const p of [2,3,5,7,11,13,17,19]){
 const P=BigInt(p),part=x=>{if(!x)return [1e6,0];let v=0;while(x%P===0n){x/=P;v++;}return [v,Number((x%P+P)%P)];};
 const fp=F.map(part), inv=x=>{for(let j=1;j<p;j++)if(x*j%p===1)return j;throw Error('unit');};
 const layers=[A,B].map(C=>C.map((row,n)=>row.map((x,j)=>{const [v,z]=part(x);return [v+fp[j][0]-fp[n][0],(z*fp[j][1]*inv(fp[n][1]))%p];})));
 for(let N=p;N<=M;N++){
  const f=Math.floor(N/p), r=N%p, top=[f,fp[N][0]],want=[p===2?1+Number(r===1&&f%2===0):Math.min(r+1,p-f%p),Math.min(r+1,p-1)];
  for(let k=0;k<2;k++){
   const R=[];let fullmin=0;for(let n=0;n<=N;n++){const a=[];for(let j=0;j<=N;j++){const [v,z]=layers[k][n][j];fullmin=Math.min(fullmin,v);a.push(v===-top[k]?z:0);}if(a.some(x=>x))R.push(a);}
   let t=0;
   for(let j=0;j<=N&&t<R.length;j++){
    let i=t;while(i<R.length&&!R[i][j])i++;if(i===R.length)continue;
    [R[i],R[t]]=[R[t],R[i]];const z=inv(R[t][j]);
    for(i=t+1;i<R.length;i++){let s=R[i][j]*z;for(let h=j;h<=N;h++)R[i][h]=((R[i][h]-s*R[t][h])%p+p)%p;}
    t++;
   }
   if(fullmin!==-top[k]||t!==want[k])throw Error([p,N,k,fullmin,t,want[k]]);
   checks++;
  }
 }
}
return checks;
}
if(verify()!==1462)throw Error("paired direction count");
```
