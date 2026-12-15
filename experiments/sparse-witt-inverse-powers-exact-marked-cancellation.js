const gcd=(a,b)=>b?gcd(b,a%b):a;
const mod=(a,m)=>(a%m+m)%m;
function inv(a,m){let [x,y,u,v]=[a,m,1n,0n];while(y){let q=x/y;[x,y,u,v]=[y,x%y,v,u-q*v]}if(x!==1n)throw Error("not unit");return mod(u,m);}
function val(z,p){if(!z)return Infinity;let i=0;while(z%p===0n){z/=p;i++;}return i}
function order(S,p){let A=[],B=[...S];while(B.length){const f=x=>A.reduce((s,y)=>s+val(x-y,p),0);B.sort((a,b)=>f(a)-f(b));A.push(B.shift());}return A}
function coeffs(A,e,u,M){let H=Array(e).fill(0n),prod=1n,g=1n;H[0]=1n;return A.map(x=>{let y=inv(1n+x*u,M);prod=prod*y%M;for(let k=1;k<e;k++)H[k]=(H[k]+y*H[k-1])%M;let z=mod(g*prod*H[e-1],M);g=mod(-u*g,M);return z;});}
let cases=0,checks=0;
for(const p of [2n,3n,5n,7n])for(let n=1;n<=8;n++)for(let t=1;t<=3;t++)for(let e=1;e<=5;e++){
const M=p**BigInt(n),u=p**BigInt(t),A=order([0n,1n,3n,5n,8n,11n,12n].filter((_,i)=>(i+n+e)%5!==0),p),c=coeffs(A,e,u,M);
const visible=A.map((x,j)=>val(c[j],p)+A.slice(0,j).reduce((s,y)=>s+val(x-y,p),0)<n);
for(const x of A){let R=0n,P=1n;for(let j=0;j<A.length;j++){if(visible[j])R=mod(R+c[j]*P,M);P=mod(P*(x-A[j]),M)}const f=inv(1n+x*u,M)**BigInt(e)%M;if(R!==f)throw Error("bad inverse");checks++}cases++;}
let z=2n;const high=[];
for(let depth=1;depth<=9;depth++){
const p=3n;const score=x=>val(coeffs([0n,3n,x],3,3n,3n**(BigInt(depth)+9n))[2],p);
const choices=[0n,1n,2n].map(i=>z+i*p**BigInt(depth)).sort((a,b)=>score(b)-score(a));
z=choices[0];high.push(score(z)+1);
}
if(val(coeffs([0n,3n,1n],3,3n,3n**13n)[2],3n)+1!==4||val(coeffs([0n,3n,2n],3,3n,3n**13n)[2],3n)+1!==5)throw Error("bad examples");
console.log({cases,checks,high});