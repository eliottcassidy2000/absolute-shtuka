// Exhaust all subspaces of F8^3. Run with Node.js.
function mul(a,b){let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&8)a^=11;}return c}
function scale(a,v){return mul(a,v&7) | (mul(a,(v>>3)&7)<<3) | (mul(a,v>>6)<<6)}
const bits=Array.from({length:512},(_,i)=>1n<<BigInt(i));
const all=(1n<<512n)-1n;const size=new Map([[1n,0],[all,3]]);
const line=[];
for(let v=1;v<512;v++){let u=0n;for(let a=0;a<8;a++)u|=bits[scale(a,v)];line[v]=u;size.set(u,1)}
for(let v=1;v<512;v++)for(let w=v+1;w<512;w++){
 if(line[v]&bits[w])continue;let U=0n;
 for(let a=0;a<8;a++)for(let b=0;b<8;b++)U|=bits[scale(a,v)^scale(b,w)];size.set(U,2);
}
function frob(U){let V=0n;for(let i=0;i<512;i++)if(U&bits[i]){let x=i&7,y=(i>>3)&7,z=i>>6;V|=bits[mul(x,x)|(mul(y,y)<<3)|(mul(z,z)<<6)]}return V}
function dist(U,V){return size.get(U)+size.get(V)-2*size.get(U&V)}
const subs=[...size.keys()], fixed=subs.filter(U=>frob(U)===U);
let hist={},strict=0,fixStrict=0;
for(const U of subs){let U1=frob(U),U2=frob(U1);
 let m=Math.min(...subs.map(V=>dist(V,U)+dist(V,U1)+dist(V,U2)));
 let mn=Math.min(...fixed.map(V=>dist(V,U)));if(m!==3*mn)throw Error("median");
 let h=dist(U,U1)+dist(U,U2);if(h>m)strict++;
 let hull=subs.filter(V=>!(U&~V)&&fixed.includes(V)).reduce((a,b)=>a&b,all);
 if(dist(U,hull)>mn)fixStrict++;
 hist[mn]=(hist[mn]??0)+1;
}
if(subs.length!==148||fixed.length!==16||hist[1]!==132||strict!==132||fixStrict!==24)throw Error("census");
console.log({n:subs.length,fixed:fixed.length,hist,strict,fixStrict});
