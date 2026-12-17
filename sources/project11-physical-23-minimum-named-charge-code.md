# The minimum 415-root inventories need only four named charge reads against one error

The [affine named charge code](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6f4a3e88aa3224c7f508c50911e85e425f5168c4/sources/project11-finite-log-cauchy-inverse-named-distance.md) fixes the support and three marks, before imposing the integer root budget. Instead restrict to the [exact minimum 415-root sector at 23](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b847f9fb5db2b79f101df31326e857393adf3375/sources/project11-fully-split-wild-determinant-minimum-at-twenty-three.md), and allow its support to move. Assume the addressed origin is fixed and the observer reads a named charge q_x at any nonzero site x even when it is a hole. There are 22 possible residue inventories, one for each dilation a, and q_x(a)=a q_(x/a)(1), from the finite-log kernel. This decodes the minimum residue inventory, not the higher split-root digits. If a top mark g is already provided then there is nothing to decode: g=a for this orbit.

Here are sharp fixed distinct-probe budgets at cross-inventory distance d. A requirement of u false charge reads and v flagged erasures is d=2u+v+1.
```
 d                 1       2        3           4             5
 least probes      2       3        4           5             7
 example          1,2    1,2,4    3,5,6,8    2,4,7,11,13    1,2,3,4,5,6,7
```
Thus four named reads correct one wrong report, but two wrong reports cost seven rather than six. Every single column has 14 values on the 22 hypotheses, and the full code has distance 19. The comparison to the affine code is not an improvement in that bigger sector: the integer minimum prior replaces the whole affine space by one dilation orbit.

To replay, in the minimum witness give every nonzero site one packet except holes (2,11,20,21,22), which get zero, and site 8, which gets two. Compute the full charge row q(1) by the finite-log kernel. Encode the coordinate set of differences for each pair of dilations as a binary mask. On any fixed probe set the pair's distance is the number of selected coordinates of this mask. Enumeration only tests witnesses and one smaller probe count, since the property is monotone under adding probes.

```js
const p=23, M=x=>(x%p+p)%p, I=[0], E=Array(p).fill(0);
for(let j=1;j<p;j++){let z=1;while(j*z%p!==1)z++;I[j]=z}
for(let x=1;x<p;x++){let z=1;for(let j=1;j<p;j++){z=z*x%p;E[x]=M(E[x]+z*I[j]);}}
const holes=[2,11,20,21,22];
const m=Array.from({length:p},(_,u)=>u===0||holes.includes(u)?0:u===8?2:1);
const q=Array.from({length:p},(_,x)=>x?M(x*m.reduce((a,k,u)=>a+k*E[u*I[x]%p],0)):0);
const N=p-1, C=Array.from({length:N},(_,a)=>Array.from({length:N},(_,x)=>M((a+1)*q[(x+1)*I[a+1]%p])));
const masks=[];
for(let a=0;a<N;a++)for(let b=0;b<a;b++)
 masks.push(C[a].reduce((s,x,j)=>s+(x!==C[b][j]?1<<j:0),0));
const pc=x=>{let c=0;for(;x;x&=x-1)c++;return c;};
if(Math.min(...masks.map(pc))!==19)throw Error("full distance");
function exists(n,d){
 for(let x=(1<<n)-1;x<1<<N;){
  if(masks.every(y=>pc(x&y)>=d))return true;
  let a=x&-x,b=x+a;x=b+(((b^x)/a)>>2);
 }
 return false;
}
for(const [i,n] of [2,3,4,5,7].entries())
 if(!exists(n,i+1)||exists(n-1,i+1))throw Error([i,n]);
```

The gap at six probes is a finite named-observer effect: a pair of dilation states can agree on at most three of the full 22 sites, yet every six-site bank contains a two-site coincidence of some pair. The [moving-origin result](https://github.com/eliottcassidy2000/math/blob/c67a06f2779723d6752cd580b5dffabe2154b265/research/littlewood-wild-packet-origin-budget-spectrum.md) varies a different parameter. Here the origin stays fixed and the hidden state is the dilation.
