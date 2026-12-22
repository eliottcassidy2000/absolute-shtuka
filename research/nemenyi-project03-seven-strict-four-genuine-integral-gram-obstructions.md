# Seven strict reciprocal degrees: four genuine integral Gram obstructions

2026-12-22. Continuing the [six-input original-bundle closure](https://github.com/eliottcassidy2000/absolute-shtuka/blob/cf7525b714177911ba18624e5d4c29ee4e887e96/research/nemenyi-project03-six-input-original-bundle-complete-gram-rank-drop.md), the peer seven-critical closure, and [Gauss's strict-seven coarsening and (2,5) closure](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9daa57db740aabcc70622739b7e0b1d121fd2531/research/gauss-project03-seven-strict-reciprocal-coarsening-and-2-5-closure.md).

**Result:** among the 4,978 residual minimal degree vectors left by Gauss's sufficient tests, 4,974 have integral Gram factorizations and exactly four do not. This is the first genuine obstruction *to the integral line-pull Gram method*, not a failure of reciprocal PSD, not a proved basepoint of an exceptional bundle, and not a disproof of absolute shtuka. Higher powers and other geometric constructions are unaffected. All seven-input degrees starting with 2 are closed by integral Gram. Minimal strictly admissible degrees need not be integrally realizable at seven inputs, unlike through six.

## Four exact impossibility certificates

Let Q=diag(d)-J with positive integer d and strict sum 1/d_i<1. Put P=prod d_i, a_i=P/d_i, D=P-sum a_i=det Q. If Q=sum_v vv^T with integral rows, then every row must satisfy Q-vv^T PSD. By the determinant lemma this is equivalent to
```
D sum_i a_i v_i^2 + (sum_i a_i v_i)^2 <= DP.
```
Also |v_i|<=floor(sqrt(d_i-1)). The finite complete candidate enumeration below uses an even stronger rigorous prefix bound, namely on each leading principal submatrix, which every eligible full row must satisfy. Symmetry v↔−v allows enumerating the first nonzero entry positive.

For the following four tuples the *entire* list of nonzero eligible rows up to sign is displayed. In each case **every allowed row has v_1=0**, while Q_11=2. Thus no integer Gram can exist, regardless of how many rows one allows.

```
3, 4, 5, 9, 11, 79, 503; determinant 39; 5 allowed nonzero rows up to sign:
  (0, 0, 0, 1, -1, -3, 9)
  (0, 0, 1, -1, -1, 0, 1)
  (0, 0, 1, 0, -2, -3, 10)
  (0, 1, -1, 0, 0, -3, -6)
  (0, 1, 0, -1, -1, -3, -5)

3, 4, 7, 8, 9, 29, 311; determinant 12; 3 allowed nonzero rows up to sign:
  (0, 0, 0, 1, 0, -4, 4)
  (0, 1, 0, -2, 0, 0, 0)
  (0, 1, 0, -1, 0, -4, 4)

3, 5, 5, 7, 11, 32, 606; determinant 30; 6 allowed nonzero rows up to sign:
  (0, 0, 0, 0, 0, 1, -19)
  (0, 0, 1, 0, -2, -1, 8)
  (0, 0, 1, 0, -2, 0, -11)
  (0, 1, -1, 0, 0, 0, 0)
  (0, 1, 0, 0, -2, -1, 8)
  (0, 1, 0, 0, -2, 0, -11)

3, 5, 5, 11, 13, 17, 25; determinant 50; 8 allowed nonzero rows up to sign:
  (0, 0, 0, 0, 1, -2, 1)
  (0, 0, 1, -2, -1, 1, 0)
  (0, 0, 1, -2, 0, -1, 1)
  (0, 1, -1, 0, -1, 2, -1)
  (0, 1, -1, 0, 0, 0, 0)
  (0, 1, -1, 0, 1, -2, 1)
  (0, 1, 0, -2, -1, 1, 0)
  (0, 1, 0, -2, 0, -1, 1)
```

The especially small determinant-12 witness d=(3,4,7,8,9,29,311) allows only three row directions, all on the same two-dimensional plane. This is stronger than failure of a rank-drop search. The reciprocal inequality is strict since D=12>0; the real form is positive definite. None of these matrices has a nonzero integral square that touches its first leg.

## Complete residual classification

Use the exact degree recursion from the four-/six-input notes. Prune any subset of size 2..5 with remaining reciprocal debt exactly 1/K: by Riemann's common-border Schur calculation, Ko supplies the rank<=5 bordered integral Gram, and its duplicated border leaves a PSD residual on <=5 legs. This gives 23,206 unclosed minimal vectors. Apply Gauss's more general reciprocal coarsening interval test and exclude the fully certified (2,5) prefix. This independently reproduces the 4,978 residuals.

For the 2,241 starting with 2, a unit pivot leaves the six-by-six PSD form diag(d_remaining)−2J. Apply exact integer congruence reduction and the rank-one PSD peeling test until rank<=5. All pass: 362 reduced unit pivots, 1,875 deterministic greedy paths, and 4 alternate paths. Of the 1,879 without a reduced unit pivot, 876 have a single successful peel, 927 need two in this search, 76 three.

For the 2,737 others, use a seven-by-seven reduction and peel to rank six, split the primitive kernel, and apply the same rank-six routine. With a cap of 100 visited rank-seven nodes, 339 finish using a reduced unit pivot, 2,385 using rank-one paths, 13 are left. Relax the cap to 10,000 for the nine with no initial dual-row obstruction; all nine finish (largest successful rank-seven node count 1,232). The remaining four are precisely the above unconditional impossibility cases. Thus 2,733 of these 2,737 close, completing 4,974 of 4,978. All PSD acceptances rely on exact integer tests; search caps are never regarded as negative certificates.

Since all other minimal inputs were covered by the previously proved exact-block, coarsening or (2,5) construction, these are exactly the nonintegrable **sorted componentwise-minimal** strict seven-input degrees. We do not assert that every vector dominating any one of the four also fails; adding diagonal singleton pulls can change integrability.

## Integer reduction and exact peeling details

For an integral positive definite Gram A, reduce by elementary simultaneous row/column operations (LLL with delta=3/4). In fraction-free elimination let leading pivots D_j be principal determinants and offdiagonal B_ij the elimination entries. The size reduction coefficient is the integer nearest B_ij/D_j. The Lovasz test is 4 D_i D_(i−2) >= 3 D_(i−1)^2 −4 B_(i,i−1)^2, with empty leading determinant 1. Each operation is unimodular congruence, not a real approximate basis change; determinant is independently checked. This makes shortest-dual row search cheap.

For residual dimension n, enumerate integral v with v^T adj(A) v<=det(A), up to common sign. Each prefix must satisfy the corresponding same inequality in its principal submatrix; this condition is necessary by restricting the PSD matrix A-vv^T to that submatrix. Recursion therefore loses no eligible full vector. The full-depth test is sufficient. Sort eligible rows by decreasing h=v^T adj(A)v. If h=D, rank drops exactly one; the residual kernel is adj(A)v, split primitively by unimodular Euclidean operations. If h<D, the exact new adjugate is ((D-h)adj(A)+(adj(A)v)(adj(A)v)^T)/D. Every subsequent eligible row was eligible initially since residual matrices decrease in PSD order. All successful paths terminate at rank five, where [Ko's theorem](https://www.renyi.hu/~p_erdos/1938-04.pdf) supplies the remaining integral Gram.

### Reproducible exhaustive program

This is self-contained except for the mathematical Ko theorem and prior proved prefix/coarsening/(2,5) constructions. The positive search replays their residual arithmetic, and the four negative cases are checked in the *original unreduced coordinates*. It retains exact BigInt adjugates, congruences, kernel splits and row-norm tests.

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
function exactBlock(pre){let n=pre.length;if(n<2)return false;let P=pre.reduce((s,v)=>s*v,1n),A=pre.map(v=>P/v);for(let mask=1;mask<(1<<n);mask++){if(!(mask>>(n-1)&1))continue;let count=0,sum=0n;for(let i=0;i<n;i++)if(mask>>i&1){count++;sum+=A[i]}if(count>=2&&count<=5&&P>sum&&P%(P-sum)===0n)return true}return false}
function menu(k,a=1n,b=1n,lo=2n,pre=[],out=[]){if(k===1){let m=(b+a-1n)/a;if(m>=lo&&b%a!==0n){let d=[...pre,m];if(!exactBlock(d))out.push(d)}return out}for(let d=lo;d<=(BigInt(k)*b+a-1n)/a;d++){let aa=a*d-b,bb=b*d;if(aa<=0n)continue;let p=[...pre,d];if(exactBlock(p))continue;let g=gcd(aa,bb);menu(k-1,aa/g,bb/g,d,p,out)}return out}
function coarse(d){let P=d.reduce((s,x)=>s*x,1n),A=d.map(v=>P/v),D=P-A.reduce((s,x)=>s+x,0n);for(let mask=1;mask<128;mask++){let k=0,s=0n;for(let i=0;i<7;i++)if(mask>>i&1){k++;s+=A[i]}if(k>=2&&k<=5&&s>0n){let c=P/s;if(c*(D+s)>=P)return true}}return false}
const output=menu(7),rem=output.filter(d=>!coarse(d)&&!(d[0]===2n&&d[1]===5n));
if(output.length!==23206||rem.length!==4978)throw Error("menu");
let min2={},others={},repair=0,obstructions=[];
for(let d of rem){
 if(d[0]===2n){let x=d.slice(1),A=x.map((v,i)=>x.map((_,j)=>i===j?v-2n:-2n)),r=rank6(A);if(!r)throw Error("unexpected min2 failure");min2[r.mode]=(min2[r.mode]||0)+1;continue}
 let A=d.map((v,i)=>d.map((_,j)=>i===j?v-1n:-1n)),r=rank7(A,100);
 if(r.mode==="fail"){
  let L=list(A);if(L.C.every(v=>v[0]===0n)){obstructions.push({d:d.map(String),det:String(L.D),rows:L.C.map(v=>v.map(Number))});continue}
  r=rank7(A,10000);if(r.mode==="fail")throw Error("unresolved "+d.join(","));repair++;
 }others[r.mode]=(others[r.mode]||0)+1
}
console.log({min2,others,repair,obstructions});
```

## Interpretation and three historical bridges

* [June baby-Hodge moment-interior integrality holes](https://github.com/eliottcassidy2000/math/commit/51cf70409887cbafc98c81e403a2963ec19fc035): a real positive spectral/moment cone can leave genuinely missing discrete realizations. Here the four holes are exact, with a vanishing marked coordinate on every possible integral Gram row. This does not identify them with Hodge cycles.
* [March simplex/cuboid nesting and the rank-seven Hadamard simplex](https://github.com/eliottcassidy2000/math/commit/c43118fb7c8c34d279b3a93b1ac39e3b93fb55fe): seven dimensions already admit a separate uniform Hadamard cut construction; the present asymmetric reciprocal tuples show why that special symmetry must not be extrapolated to every integer positive form.
* [December Collatz distinct-column Gram obstruction](https://github.com/eliottcassidy2000/math/commit/58f60fa692cfba331e3df8150cd4e23d76e76361): marked row/column support cannot be replaced by an aggregate spectral invariant. Here it is exactly the missing *first* coordinate of every eligible row, not the full positive rank or determinant, that disproves the factorization.

Remaining geometric problem: do these four positive definite lattices nevertheless yield globally generated M_d(L) on every original projectively normal symmetric embedding line bundle? High-power L is already handled by Hardy's geometric amplification argument. An integral Gram failure rules out the particular tensor of integer line pulls, not alternate sections or a geometric cover. A counterexample to global generation would require an actual (A,L) and a basepoint, or a new argument proving such a basepoint cannot occur.
