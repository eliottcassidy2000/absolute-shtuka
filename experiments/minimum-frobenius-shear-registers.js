for(const p of [2,3,5,7,11,13]){
const mod=x=>(x%p+p)%p, vals=Array.from({length:p*p},(_,i)=>[i%p,Math.floor(i/p)]);
let a,b; outer:for(a=0;a<p;a++)for(b=0;b<p;b++)if(Array.from({length:p},(_,x)=>mod(x*x+a*x+b)).every(x=>x))break outer;
const mul=([x,y],[u,v])=>[mod(x*u-b*y*v),mod(x*v+y*u-a*y*v)];
function pow(z,n){let u=[1,0];for(let i=0;i<n;i++)u=mul(u,z);return u;}
const f=(l,z)=>mod(l[0]*z[0]+l[1]*z[1]);
let fixed=0, opposite=0, stable=0, slopeScalar=0;
for(const l of vals.filter(([x,y])=>x===1||x===0&&y===1)){
if(vals.every(z=>f(l,pow(z,p))===f(l,z)))fixed++;
if(p>2&&vals.every(z=>f(l,pow(z,p))===mod(-f(l,z))))opposite++;
if(vals.every(z=>f(l,z)!==0||f(l,pow(z,p))===0))stable++;
if(vals.every(z=>f(l,z)!==0||f(l,mul([0,1],z))===0))slopeScalar++;
}
if(stable!==(p===2?1:2)||fixed!==1||opposite!==(p===2?0:1)||slopeScalar!==0)throw Error("bad");
}
console.log("six primes: exact quadratic Frobenius quotients and nonscalar shear checked");