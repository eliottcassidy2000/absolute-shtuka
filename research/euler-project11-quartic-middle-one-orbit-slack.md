# Ten extra early edits lower the sharp quartic middle degree from nine to seven

For the direction-2 F32 repair with total length 510 and final Boolean degree at most four, the [sharp first-stage cap](https://github.com/eliottcassidy2000/math/blob/d3fa12dd939ecf5df35aed3ba4f8c0755c6b19d0/research/project11-radial-quartic-geodesic-caps-and-middle-degree.md) is 460, where all 12 intermediate maps have degree nine. The exact next transition is:

| First-stage cap | Degree 7 routes | Degree 8 routes | Degree 9 routes |
| ---: | ---: | ---: | ---: |
| 460 through 469 | 0 | 0 | 12 |
| 470 | 2 | 28 | 94 |

There are no middle degrees below seven at cap 470. This is for one known direction, total cost 510 and endpoint degree at most four, with all pins and Frobenius symmetry preserved.

## Advances are ten edits, but different endpoints can enter

On a Hamming geodesic all bad first-matching pairs are forced to the endpoint label. A good pair bearing another label may either wait or advance both its edits. Nonpinned pairs have Frobenius orbit size five, since the only fixed quotient square is the pin. Advancing one orbit therefore costs exactly ten extra early edits and leaves total cost unchanged. A different endpoint may have a different minimum first charge, so the test must keep all endpoints through 470, not just advance choices on the original twelve.

The endpoint replay of Kaczynski's rank computation is augmented here in two ways. First, the quotient relation logged when a free tie direction is dependent gives an actual codeword in the intersection of the quartic code and the free tie space. Enumerating these relations adds every lift, checking the count 2^nullity. Second, the middle table stores each good-pair orbit as an optional simultaneous flip; the Boolean Möbius transform then gives the exact degree for each permitted choice. There are 64 endpoints at minimum charge at most 470, of which 12 have charge 460 and 52 have charge 470; there is no 465 endpoint. The 60 extra middle maps come from advancing one orbit on the twelve charge-460 endpoints.

```js
function board(g,mod){
 const q=1<<g,mul=(a,b)=>{let c=0;for(;b;b>>=1){if(b&1)c^=a;a<<=1;if(a&q)a^=mod;}return c};
 const pow=(a,n)=>{let b=1;for(;n;n>>=1,a=mul(a,a))if(n&1)b=mul(a,b);return b};
 const mark=new Int32Array(q).fill(-1),R=[];mark[0]=-2;mark[1]=-4;
 for(let s=2;s<q;s++)if(mark[s]===-1){let a=s;do{mark[a]=R.length;a=mul(a,a)}while(a!==s);R.push(s);}
 const inverse=Array.from({length:q},(_,a)=>a?pow(a,q-2):0);
 const sq=new Map(),terms=[];
 for(let x=0;x<q;x+=2)for(let y=0;y<q;y+=2){
   const v=[];let m=0,c=0;
   for(let i=0;i<4;i++){const a=x^(i&1),b=y^(i>>1),j=a?mark[mul(b,inverse[a])]:b?-3:-1;v.push(j);if(j<0)c^=-j-1;else m^=1<<j;}
   const k=m*4+c;sq.set(k,(sq.get(k)||0)+1);terms.push(v);
 }
 return {R,sq,terms,mark,mul,inverse};
}
function quart(){
 const BB=board(5,37), q=32,L=31,{mark,mul,inverse,R}=BB;
 const rot=i=>((mul((i>>4)*2,(i>>4)*2)>>1)*16)+(mul((i&15)*2,(i&15)*2)>>1);
 const tr=x=>{let a=0;for(let i=0;i<5;i++,x=mul(x,x))a^=x;return a;};
 const rep=[],orb=[],see=new Set();
 for(let i=0;i<256;i++)if(!see.has(i)){const s=[];let j=i;do{see.add(j);s.push(j);j=rot(j)}while(j!==i);rep.push(i);orb.push(s);}
 const pc=i=>{let z=0;while(i){z++;i&=i-1}return z;};
 const basis=new Map,add=(B,z,c=0n)=>{while(z){const d=z&-z;if(B.has(d)){let [e,f]=B.get(d);z^=e;c^=f;}else{B.set(d,[z,c]);return true}}return false;};
 const quotient=(B,z)=>{let w=0n,c=0n;while(z){const d=z&-z;if(B.has(d)){let [e,f]=B.get(d);z^=e;c^=f;}else{w^=d;z^=d;}}return [w,c];};
 const at=(i,a)=>BigInt(a)<<BigInt(2*(i-1));
 for(let i=1;i<256;i++)if(pc(i)<=4){
   let z=0n;for(let j=1;j<orb.length;j++)if(orb[j].reduce((m,k)=>m^+((k&i)===i),0))z|=at(j,1);
   add(basis,z);add(basis,z<<1n);
 }
 if(basis.size!==68||rep.length!==52)throw Error("code");
 const summaries={fixed:[1e6,0,0],adapt:[1e6,0,0],nonadapt:[1e6,0,0]}, totals={};
 let bestEx=null; const hists={},fix=[];
 const minupd=(k,c,f,query)=>{if(c>summaries[k][0])return;if(c<summaries[k][0])summaries[k]=[c,0,0];summaries[k][1]++;summaries[k][2]+=f;if(k==="nonadapt")bestEx=query;};
 for(let n=0;n<4096;n++){
  let P=Array.from({length:6},(_,i)=>n>>2*i&3),N=Array(4).fill(0);for(const a of P)N[a]++;if(N.some(a=>!(a&1)))continue;
  const B=new Map(basis), rec=[],f=[0,0,0],deps=[];let baseline=0,base=0n,nd=0;
  for(let i=1;i<rep.length;i++){
   const x=(rep[i]>>4)*2,y=(rep[i]&15)*2,h=tr(x)^2*tr(y),v=[];
   for(let j=0;j<4;j++){const a=x^(j&1),b=y^(j>>1),t=a?mark[mul(b,inverse[a])]:b?-3:-1;v.push((t<0?-t-1:P[t])^j^h);}
   const muls=Array(4).fill(0);for(const j of v)muls[j]++;
   const M=Math.max(...muls), ref=muls.indexOf(M),T=[];
   for(let a=0;a<4;a++)if(muls[a]===M)T.push(a^ref);
   for(const d of T)if(d){const [rem,used]=quotient(B,at(i,d));if(rem===0n){const k=used^at(i,d);if(k&&!deps.includes(k))deps.push(k);}else add(B,at(i,d),at(i,d));}
   nd+=Math.log2(T.length);baseline+=5*(4-M);base^=at(i,ref);
   for(let e=1;e<4;e++)for(let j=0;j<4;j++)if(j<(j^e)&&v[j]!==v[j^e])f[e-1]++;
   rec.push({i,M,ref,T,v,muls});
  }
  if(baseline!==500)continue;
  const opt=[],s0=quotient(B,base)[0],Lifts=2**(68+nd-B.size);
  let J0=[0,0,0];
  for(const t of rec){
   const Js=a=>[1,2,3].map(e=>t.v.reduce((s,x,j)=>s+ +(j<(j^e)&&x!==t.v[j^e]&&x!==a&&t.v[j^e]!==a),0));
   const S=Js(t.ref);J0=J0.map((x,j)=>x+S[j]);let done=new Set();
   for(let a=0;a<4;a++)if(t.M-t.muls[a]>0&&t.M-t.muls[a]<=2&&!done.has(a)){
    for(let b of t.T)done.add(a^b);
    const z=at(t.i,a^t.ref),temp=Js(a);
    opt.push({i:t.i,a,w:t.M-t.muls[a],J:temp.map((x,j)=>x-S[j]),z,s:quotient(B,z)[0]});
   }
  }
  let out=[];
  const addOpt=O=>{const mt=O.reduce((b,o)=>b^o.z,base),r=quotient(B,mt);if(r[0]!==0n)throw Error("bad lift");out.push({V:f.map((a,j)=>5*(a+J0[j]+O.reduce((z,o)=>z+o.J[j],0))),code:mt^r[1]});};
  for(const o of opt)if(o.w===2&&o.s===s0)addOpt([o]);
  const one=opt.filter(o=>o.w===1),table=new Map();
  for(const o of one){for(const p of table.get(o.s^s0)||[])if(o.i!==p.i)addOpt([o,p]);if(!table.has(o.s))table.set(o.s,[]);table.get(o.s).push(o);}
  if(!out.length)continue;
  let histMin=[Math.min(...out.map(o=>o.V[1])),Math.max(...f.map((_,e)=>Math.min(...out.map(o=>o.V[e])))),Math.min(...out.map(o=>Math.max(...o.V)))];
  let best=out.find(o=>Math.max(...o.V)===histMin[2]);
  const tape=(x)=>Array.from({length:52},(_,i)=>i?Number(x>>BigInt(2*(i-1))&3n):0).join("");
  ["fixed","adapt","nonadapt"].forEach((k,i)=>{const c=histMin[i];
   const count=i===0?out.filter(o=>o.V[1]===c).length:i===2?out.filter(o=>Math.max(...o.V)===c).length:0;
   minupd(k,c,count*Lifts,{P,V:best.V,code:tape(best.code)});
  });
  if(histMin[0]<=470) for(const o of out)if(o.V[1]<=470){const words=[o.code]; for(const d of deps)words.push(...words.map(x=>x^d));if(words.length!==Lifts)throw Error('lifts');for(const w of words)fix.push({P,V:o.V,code:tape(w),Lifts:1})};
  const t=histMin.join(",");hists[t]=(hists[t]||0)+1;
 }
 return {summaries,bestEx,hists,fix};
}
function midDeg(z,delta=null){
 const b=board(5,37),{mark,mul,inverse}=b;
 const rot=i=>((mul((i>>4)*2,(i>>4)*2)>>1)*16)+(mul((i&15)*2,(i&15)*2)>>1);
 const tr=x=>{let a=0;for(let i=0;i<5;i++,x=mul(x,x))a^=x;return a;};
 const ix=Array(256).fill(-1);let id=0;for(let i=0;i<256;i++)if(ix[i]<0){let x=i;do{ix[x]=id;x=rot(x)}while(x!==i);id++;}
 const P=(x,y)=>{const j=x?mark[mul(y,inverse[x])]:y?-3:-1;return j<0?-j-1:z.P[j];};
 const F=new Uint8Array(512),opts=new Map();let f=0,D=0;
 for(let x=0;x<32;x++)for(let y=0;y<32;y+=2){
 const base=tr(x)^2*tr(y),a=P(x,y)^base,b=P(x,y^1)^base^2,
 c=Number(z.code[ix[16*(x>>1)+(y>>1)]]);
 const i=16*x+(y>>1); F[i]=a===b?a:c; if(a===b&&a!==c){let xx=x,yy=y,j=i;for(let t=0;t<4;t++){xx=mul(xx,xx);yy=mul(yy,yy)&30;j=Math.min(j,16*xx+(yy>>1));}if(!opts.has(j))opts.set(j,[]);opts.get(j).push([i,a^c]);if(delta===j)F[i]=c;}
 f+=(a!==F[16*x+(y>>1)])+(b!==F[16*x+(y>>1)]);
 D+=(a!==c)+(b!==c);
 }
 const deg=(pp,N)=>{const A=[...pp];for(let s=1;s<N;s*=2)for(let i=0;i<N;i++)if(i&s)A[i]^=A[i^s];let k=0;for(let i=1;i<N;i++)if(A[i]){let v=i,d=0;while(v){d++;v&=v-1}k=Math.max(k,d);}return k};
 let end=Array.from({length:256},(_,i)=>Number(z.code[ix[i]]));return {opts:[...opts].map(([j,a])=>[j,a.length]),f,D,mid:deg(F,512),end:deg(end,256)};
}

const lo={},hi={};for(const z of quart().fix){const p=midDeg(z);if(p.D!==510||p.f!==z.V[1]||p.end!==4)throw Error("endpoint");if(p.f<=465)lo[p.mid]=(lo[p.mid]||0)+1;hi[p.mid]=(hi[p.mid]||0)+1;if(p.f===460)for(const [j,k] of p.opts){if(k!==5)throw Error("orbit");const w=midDeg(z,j);if(w.f!==470)throw Error("charge");hi[w.mid]=(hi[w.mid]||0)+1;}}
if(JSON.stringify(lo)!=='{"9":12}'||JSON.stringify(hi)!=='{"7":2,"8":28,"9":94}')throw Error("census");
```

This gives a finite next step in the edit-budget/degree tradeoff, not an integral descent result.
