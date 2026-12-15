# One added mark repairs the nonsplit optimal F4 bank and raises distance

Start from [Neményi's exceptional 11-label bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c3d3ac5d58c260d89d5e96c11ec251c1fc3fcaf4/notes/project11-f4-optimal-bank-frobenius-stable-orbit-without-involution.md) in PG(2,4). Its projective orbit is stable under squaring σ, but no member is itself stable. The exact repair that retains all old labels is **one extra point after reframing**. The result is a squaring-stable 12-label bank of distance **eight**, itself optimal at that stronger distance. There are 168 members of the 6,048-element orbit that admit a one-point closure. They give 84 distinct closures, two old members per closure.

The original affine coordinate representative needs two new points if one refuses to reframe. A swap constitutes a different repair: 840 frames have two one-swap descended replacements and 168 have four; no other frames do. All replacements still attain distance seven. The 2,352 ordered one-swap repairs count labeled pairs, not charts or prime tuples.

## Why one retained mark suffices, and why distance rises

Any original bank B misses a unique projective line L and has no singleton line intersection. If |B∖σB|=1 then |B∩σL|≤1, necessarily zero. Hence σL=L. An F₂ projectivity moves it to infinity. In that affine chart, U=B∪σB is stable, still avoids infinity, and adds exactly one label. All line intersections of U have size at most 4, so its distance is 12−4=8 (there are full affine lines). Eleven labels at distance eight are impossible: each of the five lines through a point would contain exactly three labels, because it must account for the ten others with line cap three. The resulting 55 incidences with trisecants cannot be divisible by three. Ten or fewer do not help: extend to eleven, which cannot decrease distance as adding one label increases any line count by at most one.

To count such U, work on each of the seven rational lines L. The four omitted affine points of U form a stable four-arc A. Extending A by one point must make a five-arc. If A is the affine F₂ plane, every nonrational point lies with two of its points on a rational line, preventing extension. If A contains two rational points and one conjugate pair, its pair's line must avoid those two points. Normalize to rational points (0,0),(1,0) and pair (a,1),(a+1,1). At y=a the four cross secants exhaust the four x-values; conjugation gives the same at y=a+1. No extension is possible.

Thus A is two conjugate pairs on distinct rational affine lines. If those lines are parallel, normalize to y=0,1 and the pair x-values to a,a+1. At either remaining height, the four cross secants again exhaust the possible x-values (the two interpolation coefficients are linearly independent over F₂). If the lines are nonparallel, normalize to x=0 and y=0. The omitted four points are (0,a),(0,a+1),(a,0),(a+1,0); checking the nine points with both coordinates nonzero gives exactly two extensions (a,a),(a+1,a+1). The two are conjugate and give the two original 11-label banks. These five-arc complements belong to Neményi's orbit by its unique line histogram in the original census. There are six rational affine lines in three parallel pairs, so there are binom(6,2)−3=12 nonparallel pairs. Multiply by seven rational empty lines to get 84 closures.

## The stabilizer extension is nonsplit, not just a bad choice of comparison

The projective stabilizer induces ten distinct permutations on the five omissions; their orders are one identity, five involutions, four 5-cycles. The semilinear coset induces ten more, **all of order four**. Thus the full group embeds in S5 with order20 and is the normalizer of its unique Sylow-5 subgroup: AGL(1,5). Its projective index-two subgroup is D10 (order ten), and the outside coset projects nontrivially to Gal(F4/F2) but has no involution. This sharpens the statement that one supplied comparison T has order four: **every** comparison in that Frobenius coset has order four.

The computation below enumerates only the 2,880 affine maps per semilinearity bit for that stabilizer (because the empty line is unique), plus the orbit for the optional one-swap census. A stable 12-point superset does not turn the old 11-point subset into a stable marked subobject: σ exchanges the two ways to delete the newly paired point. This is a finite descent-and-repair calculation, not a construction of an absolute shtuka or a claim about a Lean declaration.

```js
const report=(()=>{

 const mul=(x,y)=>{let z=0;while(y){if(y&1)z^=x;y>>=1;x<<=1;if(x&4)x^=7;}return z;},inv=[0,1,3,2];
 const norm=v=>{const x=v.find(Boolean);return v.reduce((s,y)=>(s<<2)|mul(y,inv[x]),0);};
 const P=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++){let v=[a,b,c];if(v.find(Boolean)===1)P.push(v);}
 const ids=new Map(P.map((v,i)=>[norm(v),i]));
 const L=P.map(v=>P.reduce((s,w,i)=>v.reduce((z,x,j)=>z^mul(x,w[j]),0)?s:s|(1<<i),0));
 const G=[([a,b,c])=>[b,c,a],([a,b,c])=>[b,a,c],([a,b,c])=>[a^b,b,c],([a,b,c])=>[mul(2,a),b,c]].map(f=>P.map(v=>1<<ids.get(norm(f(v)))));
 const frob=P.map(v=>1<<ids.get(norm(v.map(x=>mul(x,x)))));
 const F=frob.reduce((u,v,i)=>u|(v===(1<<i)?v:0),0); const act=(x,g)=>{let r=0;while(x){let b=x&-x;x^=b;r|=g[31-Math.clz32(b)];}return r;};
 const pop=x=>{let i=0;while(x){x&=x-1;i++}return i;};
const S0=[[3,2],[2,3],[2,1],[1,1],[1,2]], Sset=new Set(S0.map(([x,y])=>4*x+y));
const B=P.reduce((m,[x,y,z],i)=>!z||Sset.has(4*mul(x,inv[z])+mul(y,inv[z]))?m:m|(1<<i),0);
const orbit=new Set([B]),Qs=[B];for(let i=0;i<Qs.length;i++)for(const g of G){let w=act(Qs[i],g);if(!orbit.has(w)){orbit.add(w);Qs.push(w);}}
const hist={}, cntRep={}, ex={}, closures=new Map();let best=11,bestSwap=11,minGood=[];
for(const w of Qs){const sw=act(w,frob),d=pop(w&~sw);hist[d]=(hist[d]??0)+1;ex[d]??=w;best=Math.min(best,d); if(d===1){const v=w|sw;if(Math.max(...L.map(l=>pop(l&v)))!==4)throw Error('distance');closures.set(v,(closures.get(v)??0)+1);} 
let c=0;for(let i=0;i<21;i++)if(w>>i&1)for(let j=0;j<21;j++)if(!(w>>j&1)){
 const v=w^(1<<i)^(1<<j);if(act(v,frob)===v&&!L.some(l=>(l&v)===l))c++;
}if(c){cntRep[c]=(cntRep[c]??0)+1;if(d===1)minGood.push([w,c]);}}
function perms(){
 const rs=[[],[]];for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++)for(let d=0;d<4;d++)if(mul(a,d)^mul(b,c))for(let u=0;u<4;u++)for(let v=0;v<4;v++)for(let s=0;s<2;s++){
  const pi=S0.map(([x,y])=>{if(s){x=mul(x,x);y=mul(y,y);}
    const X=mul(a,x)^mul(b,y)^u,Y=mul(c,x)^mul(d,y)^v;
    return S0.findIndex(([h,k])=>h===X&&k===Y);
  });if(pi.every(j=>j>=0))rs[s].push(pi);
 }return rs;
}
const C=perms();
const order=p=>{let q=p.slice(),n=1;while(q.some((v,i)=>v!==i)){q=q.map(x=>p[x]);n++;}return n;};
const types=C.map(A=>A.reduce((z,p)=>{const d=order(p);z[d]=(z[d]??0)+1;return z;},{}));
if(closures.size!==84||[...closures.values()].some(k=>k!==2))throw Error("closures");
return {hist,cntRep,types,closures:closures.size};
})();
console.log(report);
```
