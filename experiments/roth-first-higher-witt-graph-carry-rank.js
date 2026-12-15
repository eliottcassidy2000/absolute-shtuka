const mod=(a,p)=>(a%p+p)%p;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const pow=(a,n,p)=>{let z=1;for(let i=0;i<n;i++)z=mod(z*a,p);return z};
const inverse=(a,p)=>pow(a,p-2,p);
function rank(M,p){let r=0;for(let j=0;j<M[0].length&&r<M.length;j++){let i=M.findIndex((v,i)=>i>=r&&v[j]!==0);if(i<0)continue;[M[i],M[r]]=[M[r],M[i]];let u=inverse(M[r][j],p);for(let k=r+1;k<M.length;k++)if(M[k][j]){let t=M[k][j]*u;for(let l=j;l<M[k].length;l++)M[k][l]=mod(M[k][l]-t*M[r][l],p)}r++;}return r;}
let cases=0,entries=0;
for(const p of [3,5,7,11,13,17,19,23])for(let d=1;d<=9;d++)for(const [A,B] of [[1,1],[1,-2],[2,1],[2,2]]){
const g=gcd(d,p-1),h=(p-1)/g,rho=pow(-A*inverse(B,p),h,p);
const expected=Array.from({length:h},(_,i)=>mod(Array.from({length:g},(_,t)=>pow(rho,t,p)*inverse(i+1+t*h,p)).reduce((s,t)=>s+t),p)).filter(Boolean).length;
const M=Array.from({length:p-1},(_,i)=>Array.from({length:p-1},(_,j)=>{let x=BigInt(mod(A*pow(i+1,d,p),p)),y=BigInt(mod(B*pow(j+1,d,p),p)),P=BigInt(p);
const val=Number((((x+y)**P-x**P-y**P)/P)%P);entries++;return mod(val,p);}));
if(rank(M,p)!==expected||expected<h-g+1)throw Error("rank");cases++;
}
console.log({cases,entries});