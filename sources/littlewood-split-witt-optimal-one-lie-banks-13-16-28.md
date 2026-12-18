# Three finite-geometric banks reach the exact one-lie lower bound

For **13, 16 and 28** names the exact minimum number of fixed, distinct signed quartet reports correcting one arbitrary wrong report is **39, 60 and 189**, respectively. This extends the [nine-name cyclic construction](https://github.com/eliottcassidy2000/math/blob/ec2e196755e18ca4f4a2a2ba8841ae29ac31ce56/research/riemann-witt-nine-name-cyclic-one-lie-optimum.md). The three constructions superpose relabelings of a projective plane, an affine plane, and a Hermitian unital, respectively. Full-rank certificates after puncturing are essential: a pair design alone does not guarantee the signed readout.

Each unordered pair must belong to at least three reports: a split moving just that pair changes no other reports. It can be realized by altering the depth of a common pair clade in a binary residue tree, so this is a lower bound for genuine local split data, not just arbitrary codewords. Each quartet covers six pairs, giving at least n(n−1)/4 reports for these n. The displayed banks contain each pair exactly three times.

## Bases and decoding certificate

- At 13 names use the translates of {0,1,3,9} in Z/13, the projective plane of order three. Add its two indicated relabelings.
- At 16 names use the lines of the affine plane over F_4, writing a point as 4x+y and multiplying the field's bit-polynomials modulo x²+x+1. Add its two indicated relabelings.
- At 28 names use the norm-one projective incidence model: represent the Hermitian curve by the points (a,b,1) with Norm(a)+Norm(b)+1=0 and (1,b,0) with Norm(b)=2, over F_9=F_3[i]/(i²+1). Keep the projective lines that meet it in four points. This gives the 63 unital blocks. Add two relabelings.

The code verifies distinctness, exact pair coverage and recovery after every two-report deletion. For the last test, eliminate the vertex gauges on pair weights by setting all edges through 0 and also edge 12 to zero, leaving n(n−3)/2 scalar coordinates. Compute the two signed matching differences per quartet. Their matrix has full column rank mod 101. Carry the row operations along an identity matrix: the last rows of the resulting right block form a parity-check matrix. A difference supported on two whole quartet reports would be supported on their four scalar columns and annihilated by the parity checks. The replay verifies each such four-column set is independent mod 101. Thus puncturing any two quartet blocks leaves full column rank over Q, and two genuine split banks can never give the same answers up to one wrong report. The auxiliary arithmetic uses mod 101 only to certify rational rank; it places no restriction on the local prime from which reports come.

The same incidence series connects the size-4 tiling, projective difference sets, and named fault protection without identifying an arbitrary geometric tiling with its signed register. This does not concern cross-prime gluing.

## Standalone replay (JavaScript)

```js

const mod=(x,p)=>((x%p)+p)%p;
function design13(){return Array.from({length:13},(_,i)=>[0,1,3,9].map(x=>(i+x)%13).sort((a,b)=>a-b));}
function design16(){const mul=(a,b)=>{let r=0;while(b){if(b&1)r^=a;b>>=1;a<<=1;if(a&4)a^=7;}return r;};const l=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++)l.push([0,1,2,3].map(x=>4*x+(mul(a,x)^b)));for(let x=0;x<4;x++)l.push([0,1,2,3].map(y=>4*x+y));return l;}
function verify(n,Q,quick=false){
const p=101,B=n*(n-3)/2, M=2*Q.length;
let d=0;const pos=Array.from({length:n},()=>new Int16Array(n).fill(-1));for(let i=1;i<n;i++)for(let j=i+1;j<n;j++)if(i!==1||j!==2)pos[i][j]=pos[j][i]=d++;
const A=Array.from({length:M},(_,r)=>{const z=new Int16Array(B+M);z[B+r]=1;const [a,b,c,d]=Q[r>>1], plus=r&1?[[a,d],[b,c]]:[[a,c],[b,d]];for(let [i,j] of plus)if(pos[i][j]>=0)z[pos[i][j]]=1;for(let [i,j] of [[a,b],[c,d]])if(pos[i][j]>=0)z[pos[i][j]]=100;return z;});
let rank=0;const inv=new Uint8Array(p);for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(a*b%p===1){inv[a]=b;break;}
for(let j=0;j<B;j++){let i=rank;while(i<M&&!A[i][j])i++;if(i===M)continue;[A[i],A[rank]]=[A[rank],A[i]];let c=inv[A[rank][j]];for(let l=j;l<B+M;l++)A[rank][l]=A[rank][l]*c%p;for(let k=rank+1;k<M;k++){let f=A[k][j];if(f)for(let l=j;l<B+M;l++)A[k][l]=(A[k][l]+p*p-f*A[rank][l])%p;}rank++;}
if(rank!==B)return false;
const R=A.slice(B),h=R.length;
for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){
const ids=[2*i,2*i+1,2*j,2*j+1], X=R.map(r=>ids.map(x=>r[B+x]));let c=0;for(let l=0;l<4;l++){let a=c;while(a<h&&!X[a][l])a++;if(a===h)return false;[X[a],X[c]]=[X[c],X[a]];let u=inv[X[c][l]];for(let k=c+1;k<h;k++){let v=X[k][l]*u%p;for(let s=l;s<4;s++)X[k][s]=(X[k][s]+p*p-v*X[c][s])%p;}c++;}
}return true;}
function design28(){
 const add=(a,b)=>((a%3+b%3)%3)+3*((a/3|0)+(b/3|0))%9, mul=(a,b)=>{let x=a%3,y=a/3|0,u=b%3,v=b/3|0;return ((x*u+2*y*v)%3)+3*((x*v+y*u)%3);}, norm=a=>((a%3)**2+(a/3|0)**2)%3;
 const X=[]; for(let a=0;a<9;a++)for(let b=0;b<9;b++)if((norm(a)+norm(b)+1)%3===0)X.push([a,b,1]);for(let b=0;b<9;b++)if(norm(b)===2)X.push([1,b,0]);
 const Q=[];for(let a=0;a<9;a++)for(let b=0;b<9;b++)Q.push([1,a,b]);for(let b=0;b<9;b++)Q.push([0,1,b]);Q.push([0,0,1]);
 const E=Q.map(L=>X.flatMap((V,i)=>add(add(mul(L[0],V[0]),mul(L[1],V[1])),mul(L[2],V[2]))===0?[i]:[])).filter(l=>l.length===4);
 if(X.length!==28||E.length!==63)throw Error([X.length,E.length]);return E;
}


const plans=[[13,[6,3,7,9,2,8,0,1,11,10,5,12,4],[5,7,8,0,12,3,2,9,4,6,1,10,11]],[16,[9,6,7,15,14,13,5,1,2,0,11,8,3,12,10,4],[13,12,9,1,3,15,7,14,11,6,8,0,10,2,4,5]],[28,[2,5,10,7,9,0,21,8,26,6,11,18,22,20,19,27,4,25,17,23,14,1,13,3,16,24,15,12],[1,10,11,24,3,25,22,26,20,8,7,6,9,17,0,23,15,27,12,16,21,18,5,14,4,19,13,2]]];
for(const [n,p,q] of plans){
 const base=n===13?design13():n===16?design16():design28();
 const Q=[...base,...base.map(S=>S.map(i=>p[i]).sort((a,b)=>a-b)),
                  ...base.map(S=>S.map(i=>q[i]).sort((a,b)=>a-b))];
 if(new Set(Q.map(S=>S.join(','))).size!==Q.length||Q.length!==n*(n-1)/4)throw Error('design size');
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Q.filter(S=>S.includes(i)&&S.includes(j)).length!==3)throw Error('pair cover');
 if(!verify(n,Q))throw Error('rank');
}

```
