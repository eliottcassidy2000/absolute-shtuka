# Physical mass units for the ten-vertex subdivision donor pair

The [signed-spin calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/40935c6d4ddc0b98318f0c4c1251d127bb355f3a/sources/ramanujan-donor-subdivision-first-carry-ising-ghost-cutoff.md) correctly finds that the ten-vertex pair first differs at Laurent exponent −8, with coefficients 653 and 654. The physical cap conversion, however, must count **edges of the subdivided graph**. The original trees have nine edges, and their subdivisions have eighteen undirected contacts, hence thirty-six directed arcs. Under the [actual arc-mass enumerator](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e214465468b6982c0dd20bc0a4d8aa7390b8b0ae/sources/littlewood-bipartite-donor-arc-mass-signed-independent-set-enumerator.md) each mixed fractional phase has baseline 18 and the carry transform has shift **z^(18B)**, not z^(9B). The variable substitution is still y=z^(B−1).

The first distinguishing physical cap is therefore
```
18B − 8(B−1) = 10B+8.
```
At base 3 the correct cap is **38**, with **2200 versus 2201** accepted lifts. At cap 11 both have only the zero lift. The factor of two does not change the signed spin polynomial or its first unequal Laurent coefficient; it changes the conversion to total arc-label mass. The two phase directions both contribute the sign-symmetrized polynomial with this same correction. All other terms depend only on the common shore degree data, so they cannot create an earlier difference.

## Exact replay

```js
const samples=["(()()((())(((())))))","(()((()))(()((()))))"];
function parse(s){let n=0,E=[],i=0;function read(p){if(s[i++]!=="(")throw Error("open");const v=n++;if(p!==-1)E.push([p,v]);while(s[i]==="(")read(v);if(s[i++]!==")")throw Error("close");}read(-1);return {n,E};}
function data(s,B){
 const {n,E}=parse(s),m=E.length,M=2*m,d0=Array(n).fill(0),d1=Array(m).fill(2),z=B-1,H={};
 for(const [u,v] of E){d0[u]++;d0[v]++;}
 const Z=Array(4*m+1).fill(0);
 for(let s=0;s<1<<n;s++){
  const d=d0.reduce((a,g,i)=>a+(s>>i&1?g:0),0),k=E.filter(([u,v])=>!((s>>u&1)||(s>>v&1))).length;
  for(let i=0,c=1;i<=k;i++){Z[2*m+d-2*i]+=c;c=c*(k-i)/(i+1);}
 }
 const sym=Z.map((a,i)=>a+Z[Z.length-1-i]);
 const add=(k,n=1)=>{H[k]=(H[k]??0)+n;};
 for(let d=0;d<B;d++)for(let e=0;e<B;e++)if(d!==B-1||e!==B-1)add(M*(d+e));
 add(2*M*z);add(2*M*B);add(M,-2);
 for(let i=0;i<sym.length;i++)if(sym[i])add(B*M+z*(i-2*m),sym[i]);
 for(let k=2;k<B;k++)for(const W of [d0,d1])for(let s=1;s<1<<W.length;s++)add(k*M+z*W.reduce((a,d,i)=>a+((s>>i&1)?d:0),0));
 return {m,M,H,sym};
}
function check(B){
 const [X,Y]=samples.map(s=>data(s,B)),K=Object.keys({...X.H,...Y.H}).map(Number).sort((a,b)=>a-b);
 const at=K.find(k=>(X.H[k]??0)!==(Y.H[k]??0));
 const through=H=>K.reduce((a,k)=>a+(k<=at?(H[k]??0):0),0);
 return {at,x:through(X.H),y:through(Y.H),coeff:[X.H[at],Y.H[at]],at11:[X.H[11]??0,Y.H[11]??0]};
}
for(let B=3;B<=20;B++){const v=check(B);if(v.at!==10*B+8||v.y-v.x!==1)throw Error(B);}
const r=check(3);if(r.x!==2200||r.y!==2201||r.at!==38)throw Error("base three");
```
