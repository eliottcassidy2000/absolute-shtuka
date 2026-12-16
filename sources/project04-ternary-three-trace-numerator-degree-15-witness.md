# A degree-15 ternary primitive numerator forcing all three traces

In the denominator-one coefficient chart over F₃, the previous [degree-16 witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f02cc92c152d83d4f6f858d453d6ce1140e78048/sources/project04-ternary-three-trace-numerator-degree-16-witness.md) and the [degree-11 incidence lower bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/108638a96e7e39a18f2d14331ac6f9ede76d4fff/sources/project04-ternary-three-trace-numerator-degree-11-to-17.md) leave a gap. The new explicit vector reduces the upper end to **15**. Its coordinate degrees are 15, 9 and 10. The thirteen distinct irreducibles have nonzero reductions in the thirteen distinct normalized directions of PG(2,3), and the three coordinates are coprime. Every pair of trace rows has a projective direction in its common kernel, so both projections share that direction’s marked factor. Three original coordinates recover gcd one.

The construction uses the projectively weighted CRT space: for each chosen factor f with direction a, multiply a by (F/f) times a scalar polynomial of degree less than deg(f), where F is the product of all 13 factors. Cancel all coefficient positions above degree 15 by linear elimination. The chosen factors have total degree 30; their actual identities and the direction assignment both matter. Only the explicit residue verifier is used to claim the bound. The lower bound stays 11.

```js
const mod=x=>((x%3)+3)%3,trim=x=>{while(x.length&&!x.at(-1))x.pop();return x;};
function div(A,B){const a=A.slice(),q=Array(Math.max(0,A.length-B.length+1)).fill(0);while(a.length>=B.length){const k=a.length-B.length,z=mod(a.at(-1)*B.at(-1));q[k]=z;for(let i=0;i<B.length;i++)a[i+k]=mod(a[i+k]-z*B[i]);trim(a);}return [trim(q),a];}
function gcd(a,b){while(b.length)[a,b]=[b,div(a,b)[1]];return a.map(x=>mod(x*a.at(-1)));}


const V=[[0,1,2,1,2,0,1,0,1,1,1,0,0,2,0,2],[2,1,2,0,2,0,2,0,0,2],[2,0,0,0,1,1,1,1,0,2,1]], F=[[0,1],[1,1],[2,1],[1,0,1],[2,1,1],[2,2,1],[1,0,2,1],[2,2,2,1],[1,2,0,1],[1,1,2,1],[2,0,1,1],[2,1,1,1],[1,2,1,1]], A=[[0,1,1],[0,1,2],[1,1,0],[1,0,2],[1,0,1],[0,0,1],[0,1,0],[1,2,1],[1,0,0],[1,2,2],[1,1,2],[1,1,1],[1,2,0]];
if(String(V.reduce(gcd))!=="1"||Math.max(...V.map(x=>x.length-1))!==15||new Set(A.map(x=>x.join(','))).size!==13)throw Error("witness");
for(let i=0;i<F.length;i++){
 const f=F[i],a=A[i];if(!a.some(Boolean)||a.find(Boolean)!==1)throw Error("direction");
 for(let t=0;t<3;t++)if(!div(f,[t,1])[1].length&&f.length>2)throw Error("reducible");
 const res=V.map(v=>div(v,f)[1]),s=res[a.findIndex(Boolean)];
 if(!s.length||res.some((p,j)=>String(p)!==String(s.length&&a[j]?s.map(k=>mod(k*a[j])):[])))throw Error("residue");
}


```

This checks a finite local obstruction for input-selected traces, not a global shtuka.
