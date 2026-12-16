# Four coefficient reads price the full two-pole shift

Fix the [degree-eight split frame with poles (2,1)](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d4eca31fe6269a74d04cedd54c7b390a733cda48/sources/project07-two-pole-fixed-marks-exact-eight-to-fourteen.md). Keep the leading coefficient and the two coefficients fixing the translation, and let all other integral lower coefficients vary. The exact denominator depth from 8 through 14 is determined by **four coefficients of the translated polynomial**: 1, V, V², U, after scaling the polynomial by 2^14 and reading these coefficients mod 64. This is the unique four-coordinate bank working at that precision, and no three-coordinate bank at that precision works. This concerns raw coefficient reads; arbitrary linear combinations or other types of probes are not included in the uniqueness claim. The smaller [two-read result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a35c8f71475a3ac1aaf3fc19a5129e23722df03f/sources/project07-split-shift-exact-cost-filter-and-frequencies.md) fixes all degree-seven coefficients, not just the two marks.

For uniformly distributed free local coefficients the exact distribution is:
```
depth                     8      9      10      11      12      13      14
count out of 16384        1     15     240     768    3072    4096    8192
```

## Count the image of the same translated column bank

Let A be the integer matrix of free coefficient variations after translating by (1/4,1/2) and scaling by 2^14. Its row (r,s) and column (i,j) is
```
binom(i,r) binom(j,s) · 2^(14 − 2(i−r) − (j−s)).
```
For the conjugate split realization of the cited proof the actual matrix is congruent to this one mod 64. The known depth-eight witness supplies a point of every depth-at-most-e fiber for e≥8. Centering at that witness turns the test into a kernel modulo 2^(14−e).

If the selected four rows and the full matrix have the same image cardinality modulo this power of two, they have the same kernel: one condition contains the other and their indices agree. This proves exact reading of the depth rather than a lower bound on it. Valuation pivots 0,2,4,4 are the only pivots visible mod 64. For depths 8 to 14 the corresponding image indices have log₂ values 14,10,6,4,2,1,0, giving the stated distribution by differences of cumulative probabilities. Haar-uniform independent coefficients here are local coordinates at the split place; on the underlying global conjugate-symmetric lattice the same finite residue distribution follows by CRT before translating.

The replay checks equality of indices at every relevant precision, then enumerates the four-row banks at mod 64. Only 1,V,V²,U attain the full index there. Rows with 2r+s≥8 vanish mod 64 and need not be tried. A three-row solution would extend to more than one four-row solution, so uniqueness also excludes it.

```js
function C(n,k){if(k<0||k>n)return 0n;if(!k)return 1n;return C(n-1,k)+C(n-1,k-1);}
const mod=(a,n)=>(a%n+n)%n;
function inv(a,n){let u=1n,v=0n,b=n;while(b){let q=a/b;[a,b]=[b,a%b];[u,v]=[v,u-q*v];}if(a!==1n)throw Error("bad pivot");return mod(u,n);}
const B=[];for(let i=0;i<=7;i++)for(let j=0;i+j<=7;j++)B.push([i,j]);
const free=B.filter(([i,j])=>!(i===3&&j===4)&&!(i===4&&j===3));
const A=B.map(([r,s])=>free.map(([i,j])=>r>i||s>j?0n:C(i,r)*C(j,s)*2n**BigInt(14-2*(i-r)-(j-s))));
function index(E,Q=A){
 let n=14-E,M=2n**BigInt(n),R=Q.map(r=>r.map(x=>mod(x,M))),cost=0,P=[];
 while(n>0&&R.length&&R[0].length){
 let i=R.findIndex(r=>r.some(x=>x%2n));
 if(i<0){R=R.map(r=>r.map(x=>x/2n));M/=2n;n--;continue;}
 let v=R[i],j=v.findIndex(x=>x%2n),k=inv(v[j],M);v=v.map(x=>x*k%M);cost+=n;P.push(14-E-n);
 R=R.filter((_,a)=>a!==i).map(r=>r.map((x,l)=>mod(x-r[j]*v[l],M)).filter((_,l)=>l!==j));
 }return [cost,P];}

const rows=B.map(([r,s],i)=>[r,s,i]).filter(([r,s])=>2*r+s<8);
const K=B.map(([r,s],i)=>[r,s,i]).filter(([r,s])=>(r===0&&s<3)||(r===1&&s===0));
const expected=[14,10,6,4,2,1,0];
for(let e=8;e<=14;e++)if(index(e)[0]!==expected[e-8]||index(e,K.map(z=>A[z[2]]))[0]!==expected[e-8])throw Error("index");
let success=[];
for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++)for(let k=j+1;k<rows.length;k++)for(let l=k+1;l<rows.length;l++){
 const F=[i,j,k,l].map(i=>rows[i]);if(index(8,F.map(z=>A[z[2]]))[0]===14)success.push(F.map(z=>z.slice(0,2)));
}
if(JSON.stringify(success)!=="[[[0,0],[0,1],[0,2],[1,0]]]")throw Error("coordinate census");

```
