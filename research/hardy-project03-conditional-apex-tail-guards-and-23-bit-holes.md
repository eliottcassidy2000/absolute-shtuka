# Condition the apex tail guard on the two bits already read

Continues [Heraclitus's 10/47 compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/10e5bcbd3855df5e7a56fec938edd5f769b868cc/research/heraclitus-project03-tiered-apex-ten-per-forty-seven.md) and our 5/23 construction. This is a sharper finite guard and an exact obstruction to a fixed five-edit 23-bit prefix; it does NOT improve the worst-case rate 10/47 yet.

## Exact conditional guard

Let B be the 28,414 bad 25-bit words from the common-apex column bank. We have read a bad 25-bit input b. Try two physical repairs of at most 5 arcs, correcting the first p=23 bits; their next 25-bit response tails are u,v. The actual unseen tail word z already has its first two bits given by b>>23.

The previous sufficient guard u XOR v notin B XOR B discards those two known bits. Define the marked difference table

    F[d] = bitmask of r in {0,1,2,3} for which
           exists y in B, y mod 4 = r, y XOR d in B.

Then the two repairs guarantee at least one good 25-bit successor for EVERY compatible unseen tail exactly when

    (F[u XOR v] & (1 << ((u XOR (b>>23)) & 3))) == 0.

Proof: both repairs fail iff some y=z XOR u lies in B, y XOR (u XOR v) lies in B, and y mod 4 equals (u XOR (b>>23)) mod 4. Conversely any such y recovers a compatible z. The marked table is computed by iterating all unordered pairs in B, marking both endpoint residues. Thus this is an iff for the pair, not only a sufficient distance test. For general p with 25-p known low bits, replace mod 4 by mod 2^(25-p).

The same logic extends to any number of candidate corrections: intersect their B-translates inside the known input coset. Empty intersection suffices even if no pair works. It also gives a direct exact finite verifier for a longer packet with known initial marks.

## Replay and scope

The bank at prefix width 23 has 250 distinct nonzero columns. The fixed first-candidate, three-triple-record search with all named one-column replacements certifies 26259 of 28414 bad inputs by the exact conditioned guard. 2155 remain unguarded by this search. Heraclitus reported 2,575 unresolved with his earlier unconditioned width-23 attempt; this is a different search so the 420 difference is not promoted to a universal optimality comparison.

Of the residuals, 460 have NO five-edit 23-bit prefix repair at all in this bank. They project to exactly 115 distinct prefixes, with all four possible extensions bad. This latter count is exhaustive, not a search failure: list every sum of three columns (with zero included); a five-column sum exists iff any pair has complementary syndrome in that table. If no representation exists, all four extensions must be bad because truncating any good 25-bit repair gives a prefix repair. Thus enumeration over B detects every absent 23-bit prefix. The other 1,695 unguarded inputs have at least one five-edit prefix repair but we have not excluded a better choice or three-way guard.

The search used 98,304 candidate checks. Each accepted guard was replayed using actual named arcs and the exact marked difference table. The prior 10/47 bound remains the best proved density. To improve to 5/24, need an amortized treatment of these 115 impossible prefixes (e.g. six edits across at least 28 before a guaranteed good 25-bit successor), along with a full multi-guard or replacement bank for the remaining conditional fibers.

## Three distinct historical mechanisms

* [Bott nonzero component-syndrome exact tree searches](https://github.com/eliottcassidy2000/math/blob/710822ea9d79669770262c70f2118acc6bdfe8f0/research/bott-mixing-forest-exact-cross-syndrome-tree-search.md): continuation cost is conditional on the observed syndrome, not the full candidate set. Here the already-read tail marks select a row of the overlap table.
* [Weil's dyadic live-packet named diagonal](https://github.com/eliottcassidy2000/math/blob/710822ea9d79669770262c70f2118acc6bdfe8f0/research/weil-gilbreath-live-packet-syndrome-collapses-to-diagonal.md): separates the old suffix from genuinely incoming bits on a fixed cutoff. Here only two bits of a nominal successor are old, so treating all 25 as new loses information.
* [Ramanujan's fixed 193-sum prefix erasure obstruction](https://github.com/eliottcassidy2000/math/blob/710822ea9d79669770262c70f2118acc6bdfe8f0/research/ramanujan_project11_every_fixed_erasure_prefix_needs_two_fresh_sums.md): a genuine fixed-prefix failure must be separated from a failed search. Here the 115 absent prefixes have an exhaustive same-bank sum obstruction; this does not exclude an adaptive different physical chart.

## Exact replay (JS function body)

```js
function mul(a,b){let r=0n;while(b){if(b&1n)r^=a;a<<=1n;b>>=1n}return r}
function Gs(K,width){let A=1n;for(let i=3;i<width;i++)A|=1n<<BigInt(i);let mask=(1n<<BigInt(width))-1n,g=[1n,A,mul(A,A)&mask];for(let l=3;l<K;l++)g.push((mul(A^2n,g[l-1])^mul(A<<1n,g[l-2])^(g[l-3]<<3n))&mask);return g}
function bank(g,p){let mask=(1n<<BigInt(p))-1n,B=new Map([[0,{v:0,full:0n,l:-1,i:-1}]]);for(let i=0;i<p;i++)for(let l=0;l<g.length;l++){let full=g[l]<<BigInt(i),v=Number(full&mask);if(!B.has(v))B.set(v,{v,full,l,i})}return [...B.values()]}
function W(a){for(let h=1;h<a.length;h*=2)for(let i=0;i<a.length;i+=2*h)for(let j=i;j<i+h;j++){let x=a[j],y=a[j+h];a[j]=x+y;a[j+h]=x-y}}
function badSet(g,t){let cols=bank(g,t),N=1<<t,a=new Float64Array(N);for(let c of cols)a[c.v]=1;W(a);let hist=new Uint32Array(cols.length+1);for(let i=0;i<N;i++){hist[Math.abs(a[i])]++;a[i]=a[i]**5}let bound=0n;for(let i=0;i<hist.length;i++)bound+=BigInt(hist[i])*BigInt(i)**5n;if(bound>=2n**53n)throw Error("precision");W(a);let bad=[];for(let i=0;i<N;i++){let x=a[i]/N;if(!Number.isInteger(x)||x<0)throw Error("nonexact");if(!x)bad.push(i)}return {bad,columns:cols.length-1,bound:String(bound)}}
let t=25,p=23,K=50,g=Gs(K,56),B=badSet(g,t),N=1<<t,F=new Uint8Array(N);for(let i=0;i<B.bad.length;i++){let a=B.bad[i],aa=1<<(a&3);for(let j=i;j<B.bad.length;j++){let b=B.bad[j];F[a^b]|=aa|(1<<(b&3))}}
let cols=bank(g,p),len=cols.length,slotMask=(1<<p)-1,tailMask=(1n<<BigInt(t))-1n,tri1=new Int32Array(1<<p).fill(-1),tri2=new Int32Array(1<<p).fill(-1),tri3=new Int32Array(1<<p).fill(-1);let ts=cols.map(c=>Number((c.full>>BigInt(p))&tailMask));
for(let i=0;i<len;i++)for(let j=i;j<len;j++)for(let k=j;k<len;k++){let v=cols[i].v^cols[j].v^cols[k].v,code=i|(j<<9)|(k<<18);if(tri1[v]<0)tri1[v]=code;else if(tri2[v]<0)tri2[v]=code;else if(tri3[v]<0)tri3[v]=code}
let variants=Array.from({length:len},()=>[]),idx=new Map(cols.map((c,h)=>[c.v,h]));for(let i=0;i<p;i++)for(let l=0;l<K;l++){let full=g[l]<<BigInt(i),v=Number(full&BigInt(slotMask)),h=idx.get(v),tail=Number(full>>BigInt(p)&tailMask);if(!variants[h].some(c=>c.tail===tail))variants[h].push({tail,l,i})};
let guards=[],fail=[],norep=[],check=0;for(let b of B.bad){let target=b&slotMask,first=null,found=false;outer:for(let i=0;i<len;i++)for(let j=i;j<len;j++){let v=target^cols[i].v^cols[j].v;if(tri1[v]<0)continue;for(let c of [tri1[v],tri2[v],tri3[v]]){if(c<0)continue;let ids=[i,j,c&511,c>>9&511,c>>18&511],tail=ids.reduce((a,h)=>a^ts[h],0),eds=ids.map(h=>[cols[h].l,cols[h].i]);if(!first)first={tail,eds,mark:1<<((tail^(b>>p))&3)};if(!(F[tail^first.tail]&first.mark)){guards.push({b,eds:[first.eds,eds],diff:tail^first.tail});found=true;break outer}
for(let z=0;z<5;z++)for(let alt of variants[ids[z]]){let tt=tail^ts[ids[z]]^alt.tail;if(!(F[tt^first.tail]&first.mark)){let ed=eds.slice();ed[z]=[alt.l,alt.i];guards.push({b,eds:[first.eds,ed],diff:tt^first.tail});found=true;break outer}}check++}}if(!found){fail.push(b);if(!first)norep.push(b)}}
for(let {b,eds,diff} of guards){let f=eds.map(es=>es.reduce((x,[l,i])=>l<0?x:x^(g[l]<<BigInt(i)),0n));if(f.some(x=>Number(x&BigInt(slotMask))!==(b&slotMask)))throw Error("prefix");let d=Number((f[0]^f[1])>>BigInt(p)&tailMask),mk=1<<((Number(f[0]>>BigInt(p)&tailMask)^(b>>p))&3);if(d!==diff||F[diff]&mk)throw Error("guard")}
if(guards.length+fail.length!==B.bad.length)throw Error("coverage");return {p,columns:len-1,bad:B.bad.length,guard:guards.length,fail,norep,check,example:guards[0]};
```
