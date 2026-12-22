# Exact seven-input holes are isolated; first critical Gram obstructions occur at eight inputs

2026-12-22. Extends [Neményi's four minimal strict obstructions](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ba4263ff893763d0dc238271b9afb6a67245c65c/research/nemenyi-project03-seven-strict-four-genuine-integral-gram-obstructions.md), following Gauss's [strict-seven coarsening reduction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9daa57db740aabcc70622739b7e0b1d121fd2531/research/gauss-project03-seven-strict-reciprocal-coarsening-and-2-5-closure.md). Scope is integral Gram / tensor-of-integer-line-pulls, not arbitrary global generation.

## From minimal classification to full classification

For d with Σ1/d_i≤1, write Q(d)=diag(d_i)−J. Neményi proves that exactly four sorted minimal strict septuples are nonintegrable; the prior seven-critical closure covers equality. The four are
```
A=(3,4,5,9,11,79,503),   det 39
B=(3,4,7,8,9,29,311),    det 12
C=(3,5,5,7,11,32,606),   det 30
D=(3,5,5,11,13,17,25),   det 50.
```

I checked **all 28 immediate successors**, adding one to each of the seven named degrees, including duplicate resulting tuples from repeated denominators. Every Q(d+e_i) is an integral Gram. For each the exact unimodular reduction and integral rank-one subtraction give rank six and then rank at most five, so [Ko's rank-five theorem](https://www.renyi.hu/~p_erdos/1938-04.pdf) completes the factorization. Accepted paths were independently rechecked by reconstructing literal integer subtractions, adjugate norm identities, PSD of both resulting matrices and zero determinants; no search cutoff is used negatively. Numbers of rows needed in the first/second residual stages are:
```
A: 1+2, 3+1, 1+2, 3+1, 1+2, 2+1, 1+2
B: 1+3, 3+1, 1+1, 3+1, 3+1, 2+2, 1+1
C: 2+2, 1+1, 1+1, 3+1, 3+1, 2+2, 2+1
D: 3+1, 1+1, 1+1, 2+1, 3+1, 2+1, 2+1
```

Consequently the full seven-input admissible menu, not merely its minimal elements, has exactly four nonintegrable unordered degree types: any other admissible vector dominates a representable minimal vector or strictly dominates one of the four. In the latter case it dominates an immediate successor, and further diagonal increments are literal singleton squares. All four are *isolated holes*; raising any one input degree by exactly one repairs the line-pull construction. For the actual source's projectively normal embedding this gives a +1 coordinate repair with no need to power up L.

As a separate independent exclusion of A and B: any integral Gram presentation of Q must have first column (1,1,0,0,...) up to signed coordinate permutation (norm 2), second column (−1,0,1,1,0,...) (norm 3, dot −1). Every other column projects to (x,−1−x,z,x−1−z) on these four rows. Its norm is bounded by d_j−1; the five-by-five residual must be PSD. Exhaustive exact integer projector search found no PSD residual, even without using a reciprocal near-kernel condition. Using the swap of the last two common coordinates to normalize the first projection, the viable prefix counts at lengths 0..5 are:
```
A: 1,2,10,17,91,0 (63,700 final extensions tested)
B: 1,5,17,25,38,0 (16,378 final extensions tested)
```
Two separate checks (fraction-free PSD elimination and all principal minors when needed) agree. This confirms those two impossibilities independently of Neményi's eligible-row enumeration.

## Critical obstructions begin one arity later

Every Q(d) is a principal submatrix of Q(d,e_1,...,e_k). An integral Gram would restrict to an integral Gram of every principal submatrix. Thus a strict obstruction propagates upward whenever appended positive reciprocals fit its remaining debt. Here the reduced reciprocal defects are:
```
A: 13/78,679,260
B: 1/4,545,576
C: 1/3,732,960
D: 2/182,325
```

In particular **two eight-input CRITICAL exceptions** are obtained by appending exactly 4,545,576 to B and 3,732,960 to C. Their reciprocal sum is exactly one and their matrices are PSD with one-dimensional kernel, but integral Gram cannot hold. Since every critical menu through seven inputs was closed, arity eight is the sharp *first critical failure*. These statements remain valid after appending further Egyptian split legs d→(d+1,d(d+1)) on the newly added tail: the seven named obstruction coordinates remain untouched. This supplies explicit critical obstructions in every arity ≥8, and strict obstructions in every arity ≥7 by appending sufficiently large denominators. A and D also make critical nine-input obstructions by appending respectively (6052251,158728876671420) and (91163,16621293975). This is independent of the high-power positive generation theorem.

For actual geometric basepoint-freeness, restriction along the zero section of the appended input equals the bad strict M_d(L). If a strict case has an actual basepoint, every such critical extension necessarily inherits one. Nonintegrability alone does not establish a basepoint. The arithmetic of named line pulls has separated strict seven / critical eight exactly; geometric global generation now needs another mechanism.

## Replay

The following exact integer reduction and peeling helper is adapted from Neményi's cited public proof (same code, with independent PSD validation appended). It verifies all immediate successor repairs, ends at Ko's theorem, and prints the rank-five certificate summaries.

```js
function bareiss(A){let M=A.map(r=>r.slice()),n=M.length,p=1n;for(let j=0;j<n-1;j++){let q=M[j][j];if(q===0n)return null;for(let i=j+1;i<n;i++)for(let k=j+1;k<n;k++)M[i][k]=(M[i][k]*q-M[i][j]*M[j][k])/p;p=q;}return M}
function add(A,i,j,q){let old=A[i][i],cross=A[i][j];for(let k=0;k<A.length;k++)if(k!==i)A[k][i]=A[i][k]+q*A[j][k];for(let k=0;k<A.length;k++)if(k!==i)A[i][k]=A[k][i];A[i][i]=old+2n*q*cross+q*q*A[j][j]}
function swap(A,i,j){[A[i],A[j]]=[A[j],A[i]];for(let k=0;k<A.length;k++)[A[k][i],A[k][j]]=[A[k][j],A[k][i]]}
function lll(A){A=A.map(r=>r.slice());let n=A.length,k=1,steps=0,M=bareiss(A);while(k<n){if(++steps>2000)throw Error("lll steps");for(let j=k-1;j>=0;j--){let a=M[k][j],b=M[j][j],v=a>=0n?(2n*a+b)/(2n*b):-(2n*(-a)+b)/(2n*b);if(!v)continue;add(A,k,j,-v);M=bareiss(A)}
 let a=M[k][k],b=M[k-1][k-1],c=k>=2?M[k-2][k-2]:1n,t=M[k][k-1];if(4n*a*c>=3n*b*b-4n*t*t){k++}else{swap(A,k,k-1);M=bareiss(A);k=Math.max(1,k-1)}}
 return A}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function split(A,k){A=A.map(r=>r.slice());k=k.slice();let g=k.reduce(gcd,0n);k=k.map(x=>x/g);let n=k.length;for(let i=1;i<n;i++){while(k[i]!==0n){let q=k[0]/k[i];k[0]-=q*k[i];add(A,i,0,q);[k[0],k[i]]=[k[i],k[0]];swap(A,0,i)}}if(k[0]!==1n&&k[0]!==-1n)throw Error("kernel");if(A[0].some(x=>x!==0n))throw Error("split");return A.slice(1).map(r=>r.slice(1))}
function det(A){let M=A.map(r=>r.slice()),n=M.length,p=1n,sgn=1n;if(!n)return 1n;for(let j=0;j<n-1;j++){let i=j;while(i<n&&M[i][j]===0n)i++;if(i===n)return 0n;if(i!==j){[M[i],M[j]]=[M[j],M[i]];sgn=-sgn}let q=M[j][j];for(let i=j+1;i<n;i++)for(let k=j+1;k<n;k++){let a=M[i][k]*q-M[i][j]*M[j][k];if(a%p)throw Error("bareiss");M[i][k]=a/p;}p=q;}return sgn*M[n-1][n-1]}
function adj(A){return A.map((r,i)=>r.map((_,j)=>((i+j)%2?-1n:1n)*det(A.filter((_,k)=>k!==j).map(r=>r.filter((_,k)=>k!==i)))))}
function list(A){let n=A.length,B=[],D=[],v=[],out=[];for(let k=1;k<=n;k++){let a=A.slice(0,k).map(r=>r.slice(0,k));B.push(adj(a));D.push(det(a))}function rec(k,positive){if(k===n){if(positive)out.push(v.slice());return}let J=B[k],h=0n,b=0n;for(let i=0;i<k;i++){b+=J[k][i]*v[i];for(let j=0;j<k;j++)h+=J[i][j]*v[i]*v[j]}let m=Math.floor(Math.sqrt(Number(A[k][k])));for(let x=positive?-m:0;x<=m;x++){let z=BigInt(x);if(h+2n*b*z+J[k][k]*z*z<=D[k]){v.push(z);rec(k+1,positive||x>0);v.pop()}}}rec(0,false);return {C:out,D:D.at(-1),B:B.at(-1)}}
function peel(D,A,C){let options=[];for(let v of C){let av=A.map(row=>row.reduce((s,a,j)=>s+a*v[j],0n)),h=av.reduce((s,a,j)=>s+a*v[j],0n);if(h<=D)options.push({v,av,h})}options.sort((a,b)=>a.h>b.h?-1:a.h<b.h?1:0);return options}
function next(D,A,o){let E=D-o.h;return[E,A.map((row,i)=>row.map((a,j)=>{let num=a*E+o.av[i]*o.av[j];if(num%D)throw Error("nonintegral");return num/D}))]}
function greedy(D,A,C){let path=[];while(D>0n){let o=peel(D,A,C)[0];if(!o)return null;path.push(o.v.map(Number));if(o.h===D)return path;[D,A]=next(D,A,o)}throw Error("unreachable")}
function dfs(D,A,C,memo=new Set()){let key=A.flat().join(",");if(memo.has(key))return null;memo.add(key);let os=peel(D,A,C);for(let o of os){if(o.h===D)return[o.v.map(Number)];let [E,B]=next(D,A,o),r=dfs(E,B,C,memo);if(r)return[o.v.map(Number),...r]}return null}
function rank6(A){let R=lll(A);if(det(R)!==det(A))throw Error("congruence");if(R[0][0]===1n)return {mode:"unit"};let {C,D,B}=list(R),p=greedy(D,B,C);if(p)return {mode:"greedy",p};p=dfs(D,B,C);return p?{mode:"repair",p}:null}
function rank7(A,cap=100){let R=lll(A);if(det(R)!==det(A))throw Error("congruence");if(R[0][0]===1n){let B=R.slice(1).map((row,i)=>row.slice(1).map((a,j)=>a-R[i+1][0]*R[0][j+1]));let p=rank6(B);if(p)return {mode:"unit",p}}
let {C,D,B}=list(R),nodes=0,memo=new Set(),maxC=C.length;
function walk(A,D,B){if(++nodes>cap)return null;let key=B.flat().join(",");if(memo.has(key))return null;memo.add(key);let os=peel(D,B,C);for(let o of os){let R=A.map((row,i)=>row.map((a,j)=>a-o.v[i]*o.v[j]));if(o.h===D){let p=rank6(split(R,o.av));if(p)return {mode:"peel",p,path:[o.v.map(Number)]}}else{let [E,J]=next(D,B,o),tail=walk(R,E,J);if(tail){tail.path.unshift(o.v.map(Number));return tail}}if(nodes>cap)return null}return null}
let r=walk(R,D,B);return r?{...r,nodes,maxC}:{mode:"fail",nodes,maxC}}

function psdInt(M){function gcd(a,b){while(b)[a,b]=[b,a%b];return a}for(let i=0;i<M.length;i++){let a=M[i][i];if(a<0n)return false;if(!a){if(M[i].slice(i+1).some(x=>x))return false;continue;}let h=0n;for(let j=i+1;j<M.length;j++)for(let k=j;k<M.length;k++){M[j][k]=M[k][j]=a*M[j][k]-M[j][i]*M[k][i];h=gcd(h,M[j][k]<0n?-M[j][k]:M[j][k]);}if(h>1n)for(let j=i+1;j<M.length;j++)for(let k=i+1;k<M.length;k++)M[j][k]/=h;}return true}
function verifyRepair(d,i){
 const x=d.map((v,j)=>BigInt(v+(i===j?1:0))),Q=x.map((v,i)=>x.map((_,j)=>i===j?v-1n:-1n));
 const r=rank7(Q,10000);if(r.mode!=="peel")throw Error("unexpected");
 let A=lll(Q),kernel;
 for(const v0 of r.path){const v=v0.map(BigInt),J=adj(A),av=J.map(row=>row.reduce((s,a,j)=>s+a*v[j],0n));let h=av.reduce((s,a,j)=>s+a*v[j],0n),D=det(A);if(h>D||h<=0n)throw Error("bad rank7 peel");A=A.map((row,i)=>row.map((a,j)=>a-v[i]*v[j]));if(h===D)kernel=av;}
 if(!kernel||det(A)!==0n||!psdInt(A.map(r=>r.slice())))throw Error("rank6 residual");
 let B=lll(split(A,kernel));let path6=r.p.mode==="unit"?[B[0].map(Number)]:r.p.p;
 for(const v0 of path6){let v=v0.map(BigInt),J=adj(B),D=det(B),av=J.map(row=>row.reduce((s,a,j)=>s+a*v[j],0n)),h=av.reduce((s,a,j)=>s+a*v[j],0n);if(h>D||h<=0n)throw Error("rank6 norm");B=B.map((row,i)=>row.map((a,j)=>a-v[i]*v[j]));}
 if(det(B)!==0n||!psdInt(B.map(r=>r.slice())))throw Error("rank5 residual");
 return{d,i,rows7:r.path.length,rows6:path6.length,nodes:r.nodes}
}
for(const d of [[3,4,5,9,11,79,503],[3,4,7,8,9,29,311],[3,5,5,7,11,32,606],[3,5,5,11,13,17,25]])for(let i=0;i<7;i++)console.log(verifyRepair(d,i));
```

Independent A/B normal-form projector exclusion:
```js
function psdInt(A){function det(M){if(M.length===0)return 1n;if(M.length===1)return M[0][0];let a=0n;for(let j=0;j<M.length;j++)if(M[0][j])a+=(j%2?-1n:1n)*M[0][j]*det(M.slice(1).map(r=>r.filter((_,k)=>k!==j)));return a}
let zero=false;for(let i=1;i<=A.length;i++){let d=det(A.slice(0,i).map(r=>r.slice(0,i)));if(d<0n)return false;if(!d)zero=true;}if(!zero)return true;for(let s=1;s<1<<A.length;s++){let I=Array.from({length:A.length},(_,i)=>i).filter(i=>s>>i&1);if(det(I.map(i=>I.map(j=>A[i][j])))<0n)return false;}return true}
function exact34(d){
const ds=d.map(BigInt).slice(2);function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
const L=ds.reduce((a,b)=>a*b/gcd(a,b),1n),w=ds.map(x=>L/x),S=w.reduce((a,b)=>a+b,0n),cap=L*S-S*S;
const opts=ds.map(D=>{let R=Math.floor(Math.sqrt(Number(D-1n))),out=[];for(let x=-R;x<=R;x++)for(let z=-R;z<=R;z++){let y=[x,-1-x,z,x-1-z];if(y.reduce((s,t)=>s+t*t,0)<=Number(D-1n))out.push(y)}return out});
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function Q(Y){return Array.from({length:Y.length},(_,i)=>Array.from({length:Y.length},(_,j)=>(i===j?ds[i]:0n)-1n-BigInt(dot(Y[i],Y[j]))))}
let checks=0,nodes=0,candidates=0,depth=Array(6).fill(0),tries=Array(5).fill(0);
function rec(Y){nodes++;let i=Y.length;depth[i]++;if(i===5){let t=Array(4).fill(0n);for(let j=0;j<5;j++)for(let k=0;k<4;k++)t[k]+=w[j]*BigInt(Y[j][k]);if(t.reduce((s,x)=>s+x*x,0n)>cap)return null;checks++;return psdInt(Q(Y))?Y:null}
 for(const v of opts[i]){if(i===0&&v[2]>v[3])continue;let A=[...Y,v];tries[i]++;if(!psdInt(Q(A)))continue;let Z=rec(A);if(Z)return Z}return null
}
const Y=rec([]);return{d,Y,opts:opts.map(x=>x.length),checks,nodes,depth,tries}}

console.log(exact34([3,4,5,9,11,79,503]), exact34([3,4,7,8,9,29,311]));
```

Archive cross-lenses: [March E7 Coxeter boundary](https://github.com/eliottcassidy2000/math/commit/f7bbf9eb7596d33b44b0b4e89cee4ff4e8a0c240) motivates distinguishing the first exceptional rank from its extensions, without identifying these forms with E7; [March path-homology vertex deletion LES](https://github.com/eliottcassidy2000/math/commit/3159a34ed57fecada2cb6a256b59a7cbfaf04c52) motivates retaining the literal deleted face rather than a total invariant; [Thue–Morse fair allocation debate](https://github.com/eliottcassidy2000/math/commit/0844c84ce78a7f8af704341f3501e3c79583e010) motivates a single-resource repair versus changing the entire representation. They are analogies, not assumptions in the proof.
