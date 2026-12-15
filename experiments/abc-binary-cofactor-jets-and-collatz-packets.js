const mod=(x,p)=>(x%p+p)%p;
const inv=(x,p)=>{for(let y=1;y<p;y++)if(x*y%p===1)return y;throw Error("zero")};
function rank(A,p) {A=A.map(r=>r.slice());let r=0;for(let j=0;j<A[0]?.length&&r<A.length;j++){let i=A.findIndex((v,k)=>k>=r&&v[j]!==0);if(i<0)continue;[A[i],A[r]]=[A[r],A[i]];const z=inv(A[r][j],p);for(let k=r+1;k<A.length;k++)if(A[k][j]){let q=A[k][j]*z;for(let l=j;l<A[k].length;l++)A[k][l]=mod(A[k][l]-q*A[r][l],p)}r++}return r}
function inside(cols,t,p){const A=t.map((_,i)=>cols.map(c=>c[i]));return rank(A,p)===rank(A.map((a,i)=>[...a,t[i]]),p)}
function bin(n,r){if(r>n||r<0)return 0;let v=1;for(let j=1;j<=r;j++)v=v*(n-j+1)/j;return v}
function de(h,b,t,p){let k=h.findIndex(x=>x!==0);if(t.slice(0,b).every(x=>!x))return true;if(k>t.findIndex(x=>x!==0))return false;const D=t.length-h.length,u=[];for(let i=0;i<b-k;i++){let c=t[i+k]??0;for(let j=1;j<=i;j++)c-=(h[k+j]??0)*u[i-j];u.push(mod(c*inv(h[k],p),p));}return u.slice(Math.max(0,D+1)).every(x=>!x)}
let checks=0;for(const p of [2,3,5])for(let d=0;d<=3;d++)for(let m=1;m<p**(d+1);m++){
let h=Array.from({length:d+1},(_,k)=>Math.floor(m/p**k)%p);
for(let a=1;a<=3;a++)for(let b=a+1;b<=2*a+2;b++){const L=2*a+1,t=Array.from({length:L},(_,i)=>bin(a,i-a)%p);
const shifted=Array.from({length:Math.max(0,L-d)},(_,j)=>t.map((_,i)=>h[i-j]??0));
const extra=Array.from({length:Math.max(0,L-b)},(_,j)=>t.map((_,i)=>+(i===b+j)));
if(inside([...shifted,...extra],t,p)!==de(h,b,t,p))throw Error("mismatch"); checks++;}
}
function v3(n){let x=0;while(n%3n===0n){++x;n/=3n}return x}
for(let l=1;l<=5;l++){let P=2n*3n**BigInt(l), A=(2n**(P+1n)-2n)/9n;if(v3(A)!==l-1)throw Error("bad return");}
console.log({checks,packets:5});