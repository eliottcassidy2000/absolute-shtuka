# Three-coordinate unit tangent frames: an exact entry/cofactor test

The [Polynomial Values Lean argument](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/ec7d4a3024773785c58f0df750c826f779a2b979/Edition/P/Arithmetic/J/JacobianHeightEstimate.lean#L259-L299) selects unit-valued coordinates with unit log-Jacobian. Follow the [coupled two-variable chart](https://github.com/eliottcassidy2000/absolute-shtuka/blob/08213f7c56485521a0faa85ff7990cdb5c234c55/research/heraclitus-polynomial-values-coupled-unit-tangent-frame-sharp.md) and its [global classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/309d534acfeec5e53123b1fef3b0a35279077885/research/polynomial-values-universal-two-affine-unit-frame-global-rigidity.md). Here all statements are about the finite-place selector, not the imported bound or a construction of absolute shtukas.

## Two marks are forced in every dimension

Keep the original coordinates x and append exactly n affine functions. If this workhorse frame is universal, at x=0 every appended value must be a unit at all primes, hence ±1, and the appended gradient A has determinant ±1. Change row signs to set all constants to 1, writing y=1+Ax. At y=0 the integral point x=−A^(-1)1 must have all coordinates ±1, so change the original column signs to normalize A·1=1. These sign changes preserve the selector.

Over any residue field, keep two exact tests:

1. **Both column banks.** No nonzero value can repeat within a column of A, nor within a column of A^(-1). Checking x on a single coordinate axis: x_i≠0 and x_i=−1/A_ji make y_j=0. Two simultaneous auxiliary zeros would leave at most n−1 available rows. Apply the same reasoning in the reverse chart (multiply x by −1 to normalize its constants).
2. **Matching entry and cofactor supports.** A_ji is nonzero iff (A^(-1))_ij is nonzero. If A_ji≠0, specialize to the axis point above. No second auxiliary vanishes, and the minor formed by x_i and the other n−1 auxiliaries is exactly the corresponding cofactor up to sign. Hence it must be nonzero. Applying this in the reverse chart gives the converse. Normalizing signs never changes the support argument.

These imply a dimension-free result at the two smallest primes. Modulo 2 the first test makes A a permutation matrix after sign normalization. Modulo 3 every column has at most two nonzeros; by cofactor support and the reverse test, every row also has at most two. A two-entry row sums to 1 and therefore has two −1 entries. In those two columns any other nonzero must come from a singleton row of value 1. If neither column has such a singleton, the columns are equal; if both do, the two-entry row is dependent on the singleton rows. In the remaining case one column is supported only on the two-entry row, so the corresponding inverse column is supported at one position only. This contradicts matching support for the other −1. Thus A is also a permutation matrix modulo 3. The matching may be different at 2 and 3.

## In dimension three the two tests suffice

At a residue point, if either chart has three nonzero coordinates use that chart. If it has none, the other chart has all three nonzero by the normalization. If one chart has just one nonzero, at most one auxiliary value vanishes. The surviving minor is invertible by matching entry/cofactor support if there is an auxiliary zero; if there is no zero use the entire auxiliary chart.

Only the case of two units on each side remains. Let the missing coordinates be x_i and y_j. The available gradients can fail only if column i of A is supported solely on row j. Then A e_i=a e_j and A^(-1)e_j=a^(-1)e_i. Matching support forces row j of A also to be supported solely at i. Thus y_j=1+a x_i=1, a contradiction.

Consequently over the integers an exact all-prime test uses **no finite-place enumeration**: require det A=±1, A·1=1; corresponding entries and cofactors have simultaneous zeros and the same prime supports; distinct nonzero integers a,b in the same column of A or A^(-1) satisfy rad(|a−b|) dividing rad(gcd(|a|,|b|)). Equality of two nonzero entries is forbidden. Reverse columns can be checked as cofactor rows since the determinant is ±1.

The same small test shows a bounded obstruction: no normalized three-by-three universal A with connected bipartite support and coefficient height at most 100. The exact replay is below. This is not an assertion about arbitrary height. Connectivity is invariant under row and column permutations and under the sign normalization. An explicit four-coordinate coupled repair already works:
`1+2x+3y`, `1+3x+4y`, `1+z+x`, and `1+z+2x`.
The first pair supplies the existing two-variable tangent selector. When z is a unit, use it; when z is zero modulo p, the last two values cannot both vanish, and each has z derivative 1. Every appended coordinate is necessary within this particular library: with x=y=0,z=−1 the first two are indispensable. With z=0 choose x giving the vanishing of whichever z-coordinate is retained, using an odd prime. This gives a sharp three-versus-four obstruction under the displayed height cap and connectivity requirement, not a general minimum for unbounded coefficients.

## Exact bounded replay

Normalize the mod-2 permutation to the identity by row permutation. In the search the third row is determined from its row sum and the prescribed determinant ±1 once one coordinate is chosen. The nonzero differences and shared prime supports are tested by repeated gcd, without a factoring limit. Since diagonals are odd, contracting the marked diagonal matching reduces bipartite support connectivity to the three-index check.
```js

const det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
const mod=(n,p)=>(n%p+p)%p;
function check(A,p){
 const a=[[1,0,0],[0,1,0],[0,0,1],...A],C=[];
 for(let S=0;S<64;S++){const R=a.filter((_,i)=>S>>i&1); C[S]=false;for(let i=0;i<R.length;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++)if(det(R[i],R[j],R[k])%p)C[S]=true;}
 for(let x=0;x<p;x++)for(let y=0;y<p;y++)for(let z=0;z<p;z++){
 let m=+(x!==0)+2*+(y!==0)+4*+(z!==0);
 A.forEach(([a,b,c],i)=>{if(mod(1+a*x+b*y+c*z,p))m|=1<<(3+i);});if(!C[m])return false;
 }return true;
}
const smallPrime=[2,3,5,7,11,13,17,19], g=(a,b)=>b?g(b,a%b):Math.abs(a);
function cols(A){for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<j;k++){
 const a=A[j][i],b=A[k][i];if(a&&b){let d=Math.abs(a-b);if(!d)return false;for(let f;(f=g(d,a))>1;)d/=f;if(d!==1)return false;}
 }return true;}
function *scan(B){
const ALL=[0,1,2].map(i=>{const L=[];for(let a=-B;a<=B;a++)for(let b=-B;b<=B;b++){let c=1-a-b;if(Math.abs(c)>B)continue;const r=[a,b,c];if(r.every((v,k)=>mod(v,2)===+(i===k)))L.push(r);}return L;});

const ok=(a,b)=>{if(!a||!b)return true;let d=Math.abs(a-b);if(!d)return false;for(let f;(f=g(d,a))>1;)d/=f;return d===1;};
for(const a of ALL[0])for(const b of ALL[1]){
 if(!a.every((x,i)=>ok(x,b[i])))continue;
 const k=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const u=k.findIndex((v,i)=>v!==k[(i+1)%3]);if(u<0)throw Error("degenerate");
 const v=(u+1)%3,w=(u+2)%3;
 for(const d of [-1,1])for(let cw=-B;cw<=B;cw++){
  if(mod(cw,2)!==+(w===2)||!ok(a[w],cw)||!ok(b[w],cw))continue;
  const cu=(d-k[v]-(k[w]-k[v])*cw)/(k[u]-k[v]),cv=1-cw-cu;
  if(!Number.isInteger(cu)||Math.abs(cu)>B||Math.abs(cv)>B||mod(cu,2)!==+(u===2)||mod(cv,2)!==+(v===2)||!ok(a[u],cu)||!ok(b[u],cu)||!ok(a[v],cv)||!ok(b[v],cv))continue;
  const c=[];c[u]=cu;c[v]=cv;c[w]=cw;const A=[a,b,c];
  let V=[0];for(let i=0;i<V.length;i++)for(let j=0;j<3;j++)if(V[i]!==j&&(A[V[i]][j]||A[j][V[i]])&&!V.includes(j))V.push(j);if(V.length<3)continue;
  const cof=A.map((_,i)=>A[i].map((_,j)=>{const R=[0,1,2].filter(x=>x!==i),C=[0,1,2].filter(x=>x!==j);return ((i+j)%2?-1:1)*(A[R[0]][C[0]]*A[R[1]][C[1]]-A[R[1]][C[0]]*A[R[0]][C[1]]);}));
 const rad=(a,b)=>{if(!a||!b)return a===b;let d=Math.abs(a),h;while((h=g(d,b))>1)d/=h;return d===1;};
 if(!A.every((r,i)=>r.every((x,j)=>rad(x,cof[i][j])&&rad(cof[i][j],x))))continue;
 if(!cof.every(r=>r.every((x,j)=>r.slice(0,j).every(y=>ok(x,y)))))continue;
 yield A;
 }
}
}

if([...scan(100)].length)throw Error("connected bounded chart");
```
