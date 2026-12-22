# The four strict-seven Gram holes have precisely E6 and E7 terminal cores

2026-12-22. Continuing the [complete strict-seven integral Gram classification](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ba4263ff893763d0dc238271b9afb6a67245c65c/research/nemenyi-project03-seven-strict-four-genuine-integral-gram-obstructions.md), Gauss's isolated repairs and Erdos's 2Q/3Q amplifier results. Here the exceptional Dynkin types really are the remaining integral quadratic forms; this is not merely a determinant or numerical echo.

## Theorem

Consider the four obstructed Q=diag(d)-J. A legal peel subtracts vv^T for a nonzero integer row v, preserving PSD. Stop when no such row remains, and divide out the primitive radical.

Across **every** possible maximal legal peeling sequence (deduplicated by residual matrix in original coordinates), the terminal positive definite lattices are exactly E6 or E7. There are 80 reachable states in total, and 11 distinct terminal matrices: 8 E6 and 3 E7. Each of the four has a legal path to E6, while three also have a path to E7. The determinant-12 hole (3,4,7,8,9,29,311) has only E6 terminal cores.

The precise counts are:

| d | reachable matrices | terminal E6 | terminal E7 |
|---|---:|---:|---:|
| (3,4,5,9,11,79,503) | 18 | 2 | 1 |
| (3,4,7,8,9,29,311) | 5 | 2 | 0 |
| (3,5,5,7,11,32,606) | 18 | 2 | 1 |
| (3,5,5,11,13,17,25) | 39 | 2 | 1 |

## Exact enumeration and classification

The preceding obstruction note gives complete original-coordinate candidate row lists of sizes 5,3,6,8 up to sign. If a residual admits a row v, the original Q admits it as well: Q>=residual>=vv^T. Therefore the whole legal-peel tree is finite and complete by checking those same lists at every node, with an exact PSD Schur recursion. The trace decreases by at least one for every legal peel. Memoize by the actual residual matrix (do not quotient paths prematurely); when no listed vector can be peeled the residual is terminal.

At rank six split its primitive kernel using an integer unimodular coordinate change. At rank seven no quotient is needed. Use exact LLL congruence reduction of the positive definite quotient. For each terminal Gram R enumerate norm-two roots exactly: coordinate bounds |x_i|^2 <= 2 (R^{-1})_ii follow from Cauchy–Schwarz. Pick positive roots by lexicographic first nonzero sign, and retain those which are not the sum of two positive roots. Their Gram matrix is precisely a simply-laced Cartan tree with branches (1,2,2) or (1,2,3). Importantly the integer determinant of the simple-root coordinate matrix is -1 in all 11 cases, so the root basis generates the **entire** residual lattice rather than just a root sublattice of finite index. Norm-two root counts are 72 or 126, and determinants 3 or 2, respectively. This explicitly verifies the E6/E7 identification without assuming determinant classification.

The original-coordinate row indices (zero-based in the prior note's displayed lists) give terminal paths:
```
A: [0,1,1,4] E6; [0,1,3] E7; [2,3] E6.
B: [0,1] E6; [2] E6.
C: [0,3,3] E7; [1,3,5] E6; [2,3,4] E6.
D: [0,0,4,4] E7; [0,1,4,7] E6; [0,2,4,6] E6.
```

## Actual bundle reduction

This has a precise geometric consequence. For any symmetric very ample projectively normal L on A, the exceptional bundle M_Q(L) has the same exact quadratic-form pullback calculus as in the six-input note. The above E6 paths express Q as a sum of integer rank-one rows plus an integral congruence pullback of an E6 Cartan Gram with one zero direction. Hence M_Q(L) is a tensor product of globally generated integer line pulls and a pullback of the **same rank-six E6 polarization bundle** on A^6, after a marked integral coordinate map. If M_E6(L) can be shown globally generated for every such L, all four holes are geometrically repaired, without needing to solve E7 separately. Conversely, a basepoint for M_E6(L) would not automatically give a basepoint of the tensor product, so this is a sufficient reduction, not a biconditional. In particular actual global generation must not be conflated with Gram integrability.

## Replay

This program recomputes the entire legal-row tree directly from d, verifies every residual and identifies the terminal simple-root bases. It uses the exact reduction and dual-row routines of the prior note, included here for standalone replay.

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
function psdRank(A){A=A.map(r=>r.slice());let rank=0;while(A.length){let i=A.findIndex((r,j)=>r[j]>0n);if(A.some((r,j)=>r[j]<0n))return -1;if(i<0)return A.every(r=>r.every(x=>x===0n))?rank:-1;swap(A,0,i);let q=A[0][0],B=A.slice(1).map((r,i)=>r.slice(1).map((v,j)=>q*v-r[0]*A[0][j+1])),g=B.flat().reduce(gcd,0n)||1n;A=B.map(r=>r.map(x=>x/g));rank++}return rank}
function classify(A){let n=A.length,D=det(A),B=adj(A),bd=B.map((r,i)=>Math.floor(Math.sqrt(Number(2n*r[i]/D)))),rs=[],v=[];
 function dot(x,y){return x.reduce((s,a,i)=>s+a*A[i].reduce((t,b,j)=>t+b*y[j],0n),0n)}
 function rec(i){if(i===n){if(v.find(a=>a!==0n)>0n&&dot(v,v)===2n)rs.push(v.slice());return}for(let a=-bd[i];a<=bd[i];a++){v.push(BigInt(a));rec(i+1);v.pop()}}
 rec(0);let set=new Set(rs.map(r=>r.join(","))),simple=rs.filter(r=>!rs.some(s=>set.has(r.map((a,i)=>a-s[i]).join(","))));
 if(simple.length!==n||![1n,-1n].includes(det(simple)))throw Error("not root basis");
 let G=simple.map(r=>simple.map(s=>dot(r,s))),edges=[],deg=Array(n).fill(0);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(G[i][j]===-1n){edges.push([i,j]);deg[i]++;deg[j]++}else if(G[i][j]!==0n)throw Error("not Cartan")}
 let node=deg.indexOf(3),lengths=[];if(deg.filter(d=>d===3).length!==1||edges.length!==n-1)throw Error("not E tree");
 for(let [i,j] of edges)if(i===node||j===node){let prev=node,u=i===node?j:i,len=1;while(deg[u]===2){let next=edges.filter(([a,b])=>a===u||b===u).map(([a,b])=>a===u?b:a).find(v=>v!==prev);prev=u;u=next;len++}lengths.push(len)}
 lengths.sort();if(lengths.join(",")!==(n===6?"1,2,2":"1,2,3")||lengths.reduce((a,b)=>a+b,1)!==n)throw Error("not E6/E7");
 return {rank:n,det:String(D),roots:rs.length*2,branches:lengths,basisDet:String(det(simple))}
}
for(let d of [[3,4,5,9,11,79,503],[3,4,7,8,9,29,311],[3,5,5,7,11,32,606],[3,5,5,11,13,17,25]]){
 d=d.map(BigInt);let Q=d.map((v,i)=>d.map((_,j)=>i===j?v-1n:-1n)),{C}=list(Q),seen=new Set(),term=[];
 function walk(A,path){let key=A.flat().join(",");if(seen.has(key))return;seen.add(key);let rank=psdRank(A);if(rank<6)throw Error("unexpected rank");let n=0;
 for(let i=0;i<C.length;i++){let v=C[i],B=A.map((r,i)=>r.map((a,j)=>a-v[i]*v[j]));if(psdRank(B)>=0){n++;walk(B,[...path,i])}}
 if(!n){let B=A;if(rank===6){let J=adj(A),k=J.find(r=>r.some(v=>v));B=split(A,k)}
  let R=lll(B);if(det(R)!==det(B))throw Error("congruence");term.push({path,...classify(R)})}
 }walk(Q,[]);console.log({d:d.map(String),states:seen.size,term})
}

```

## Three archive links

* [March Golay-Dynkin tripling register](https://github.com/eliottcassidy2000/math/commit/52900edf798a83f10987e0b5393d6213c379481b) explicitly keeps the 3,2,1 determinant sequence for E6,E7,E8. Here only 3 and 2 occur, and actual unimodular root bases provide the missing structural map, not a claimed connection to a particular Golay code.
* [October two-grid catalytic root-charge audit](https://github.com/eliottcassidy2000/math/commit/5294b01e23f705cbea193da04f9bb21021aa7c95) corrected a root-lattice payment criterion by testing actual integral charges. The present residual states similarly keep every eligible rank-one charge, and the exceptional terminal types are literal no-payment states.
* [March forbidden-root sequence and Gaussian bins](https://github.com/eliottcassidy2000/math/commit/f5700219ca7ce408026f84ae42add8bc721edc0b) singles out 63 positive E7 roots. The 126-root terminal core now has a concrete construction dictated by the reciprocal-degree hole, while the E6 alternative has 72 roots. No inference about forbidden tournament Hamilton counts is made.

This gives a specific lower-dimensional geometric target for the next session, rather than treating the four reciprocal holes merely as unexplained integers.
