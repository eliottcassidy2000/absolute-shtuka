let cases=0;
for(const p of [3,5,7,11,13,17,19,23])for(let d=2;d<p;d++)for(let C=0;C<2*d;C++){
// Multiply weights by two so C may encode a half-integral c.
const mu=N=>C*Math.floor(N/d)+2*(N%d),m=p*(d-1),t=Math.floor(m/d),j=m%d;
const closed=Math.min(Math.max(p*C,2*p+t*C+2*j),Math.max(p*C+2*(d-j),2*p+(t+1)*C));
let raw=Infinity;for(let N=0;N<3*d;N++){
function price(a){let z=Infinity;for(let k=0;k*d<=a;k++)z=Math.min(z,C*k+2*(a-d*k));return z;}
raw=Math.min(raw,Math.max(p*C+price(N),2*p+price(N+m)));
}
if(raw!==closed||closed<2*p||closed>=2*p*d)throw Error("cap");
cases++;
}
console.log({cases});