# Exact fixed-path budgets for certifying both marked Eisenstein colors

In the [located-erasure model](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3383c8ab80cf613f1bb2cbd087cb527ef9af45d5/sources/eisenstein-two-colour-located-erasure-feedback-budgets.md), read the starting phase and advance at 7 or 349 by one at each new test. A missing report consumes the test. We may still name an erased depth if its color is forced by the remaining reports. The schedule of depths below is **fixed**, though the final named certificates depend on the reports.

| Erasures | Least tests | Number of optimal fixed paths | Example increments after the start |
|---:|---:|---:|---|
|1|6|3|77Q77|
|2|9|41|77777Q77|
|3|11|20|7777777Q77|
|4|13|7|777777777Q77|

Here Q is one 349 increment. Thus compared with adaptive certification (which previously gave 6,8,9 through three erasures), the fixed path starts losing at two and pays two extra at three. Fixed certification also differs from actually observing both: the earlier direct-observation costs at one and two erasures were 12 and 15.

Use the exact Eisenstein angular cell decomposition including all boundary points. Enumerate fixed paths and every erasure pattern of size exactly e; fewer erasures can always be treated as e by voluntarily ignoring some extra replies. On surviving sites split the compatible atom set by the observed reply. A missing color can be claimed only if at least one specified erased site has that color throughout a whole compatible atom set. This is a necessary and sufficient test of the final certificate. The replay evaluates all shorter horizons from six; none below six can already satisfy the no-erasure task. No numerical angles or prime-distribution assumptions are used.

```js
const calc=(()=>{

const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c-b*d]
const inv=([a,b])=>[a-b,-b],turn=[1n,1n],one=[1n,0n]
function red(z){for(let i=0;i<6;i++,z=mul(z,turn))if(z[0]>z[1]&&z[1]>=0n)return z;throw Error("zero")}
const rs=(a,b)=>red(mul(a,b)),sq=x=>rs(x,x)
const cmp=(a,b)=>{const d=a[1]*b[0]-a[0]*b[1];return d<0n?-1:d>0n?1:0}
const z=sq([2n,-1n]),w=sq([20n,3n]),length=sq([4n,1n])
function powers(a,n){let r=one,V=[];for(let i=0;i<n;i++,r=rs(r,a))V.push(r);return V}
function covers(G){
 G=G.sort(cmp).filter((x,i,V)=>!i||cmp(V[i-1],x))
 return G.length>1&&G.every((x,i)=>cmp(rs(G[(i+1)%G.length],inv(x)),length)<0)
}

function calc(D,e){
 const Z=red([2n,-1n]),W=red([20n,3n]),width=red([4n,1n]),phase=red([2n,1n]);
 const U=powers(Z,D),V=powers(W,D),seams=[],G=[];
 for(let a=0;a<D;a++){G[a]=[];for(let b=0;a+b<D;b++){
 const lo=rs(U[a],V[b]),hi=rs(lo,width),l2=rs(lo,phase),h2=rs(hi,phase); G[a][b]=[lo,hi,l2,h2];seams.push(lo,hi,l2,h2);}}
 seams.sort(cmp);const ss=seams.filter((x,i)=>!i||cmp(seams[i-1],x));const N=2*ss.length,full=(1n<<BigInt(N))-1n;
 const ix=z=>ss.findIndex(x=>!cmp(x,z));
 function arc(lo,hi){let a=2*ix(lo),b=2*ix(hi),m=0n;for(let i=(a+1)%N;i!==b;i=(i+1)%N)m|=1n<<BigInt(i);return m;}
 for(let row of G)for(let i=0;i<row.length;i++){let v=row[i],x=arc(v[0],v[1]),y=arc(v[2],v[3]);row[i]=[full^(x|y),x,y];}
 let good=0,example=null, clean=0;
 const erase=[];for(let m=0;m<1<<D;m++)if(m.toString(2).replaceAll("0","").length===e)erase.push(m);
 function test(L,m){
  const H=L.filter((_,i)=>m>>i&1);
  function check(i,S,seen){if(!S||seen===3)return true;
    if(i===D)return [1,2].every(c=>(seen&c)||H.some(t=>(S&t[c])===S));
    if(m>>i&1)return check(i+1,S,seen);
    return L[i].every((w,k)=>check(i+1,S&w,seen|k));
  } return check(0,full,0);
 }
 function go(a,b,L,word){
  if(L.length===D){
   if([1,2].some(c=>L.reduce((x,t)=>x|t[c],0n)!==full))return;clean++;
   if(erase.every(m=>test(L,m))){good++;example??=word;}return;
  }
  go(a+1,b,[...L,G[a+1][b]],word+"7");
  go(a,b+1,[...L,G[a][b+1]],word+"Q");
 }
 go(0,0,[G[0][0]],"");return {D,e,clean,good,example};
}
return calc;
})();
const want=[[1,6,3,"77Q77"],[2,9,41,"77777Q77"],[3,11,20,"7777777Q77"],[4,13,7,"777777777Q77"]];
for(const [e,D,n,path] of want){
 for(let i=6;i<D;i++)if(calc(i,e).good)throw Error("shorter path");
 const r=calc(D,e);if(r.good!==n||r.example!==path)throw Error("optimal paths");
}
```

The transferable difference is between a proof of coverage and a certificate that names the actual covered address. Missing replies can be inferred only relative to the common marked phase. This is a decision result for the projective height chart, not a height estimate for the affine source.
