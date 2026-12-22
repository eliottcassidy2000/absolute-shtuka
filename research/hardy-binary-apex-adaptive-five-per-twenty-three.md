# A 25-bit adaptive common-apex bank: five repairs per twenty-three bits

2026-12-22. Same-session strengthening of [Hardy's two-ninths compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/85c4fc5e2a723c748bcb536c4be12eba202b419a/research/hardy-binary-apex-adaptive-two-ninths-repair-density.md), [Shannon's causal D-basis compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f40a5c67fd0b64519b26e391093a245806b07814/research/shannon-binary-unit-adaptive-apex-five-per-twenty-two.md) and [Heraclitus's stable bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/595ff9c0fdaf75fa4ce163379bd4ae3fb6bff2fd/research/heraclitus-project03-binary-unit-apex-bank-five-per-twenty-one.md).

**Theorem.** For the fixed interval-chain orientation, common integral diagonal and compatible monic target,

    R_n <= (5/23)n + O(1),

counting physical even skipped weights. All other arcs stay odd, all are nonzero, and all can retain unit status at any prescribed finite set of odd primes by the established CRT lift. This improves the prior 2/9 and 5/22 upper bounds. No matching lower bound claimed.

## Exact finite certificate

Take 50 start ports l=0,...,49 with one common apex at vertex49. Use the formal D-basis causal columns t^i G_l(t), with A(t)=1+t³/(1+t) and G_l recurrence as in the previous proof. The 25-bit bank consists of 297 distinct nonzero columns and zero for padding. On the full 2^25=33,554,432 syndrome cube, exact fifth XOR convolution leaves 28,414 bad words B. The exact B xor B set has 4,633,885 words including zero. The sum of absolute fifth powers of Walsh coefficients, which bounds every intermediate inverse sum, is 730,755,409,472,192 < 2^53. Every inversion count is therefore a safe integer and zero means genuinely no repair of cost <=5.

For EACH of these 28,414 words, two cost-at-most-five corrections of its **first 21 bits** were found. Their next-25-bit effects differ by a word outside B xor B. The algorithm is deterministic pair/triple meet-in-the-middle, storing up to three triple index representations for each exact 21-bit syndrome, and comparing every candidate against the first valid tail. It found all 28,414 guards in 71,206 successful triple lookup attempts, zero unresolved guards. It does not need a table of every five-tuple. The replay below also includes explicit guard assertions.

Thus good input words cost at most five edits over 25 bits. A bad word is corrected on its first 21 bits by one of the two guards, chosen so the next 25-bit residual is good (otherwise their difference would belong to B xor B). Repair that residual at cost <=5. Total at most ten edits over 46 bits, yielding max(5/25,10/46)=5/23. All intervals chosen pass through apex49 and future edits start at strictly lower coefficient degree. As in Shannon's proof, use the formal generator only for interior coefficient indices at least 49 and interval lengths at least 50; ensure the complete 46-bit lookahead lies in that interior. First and last boundary strips and final incomplete block cost O(1) single-apex edits. The formal generator is exact there. Independent direct triangular D-basis reduction verified all 50*25 port/offset types at two actual top-degree positions 100 and 160, for a total of 2500 literal physical column checks.

Example guard (18639):
```json
{
  "b": 18639,
  "p": 21,
  "eds": [
    [
      [
        0,
        0
      ],
      [
        2,
        1
      ],
      [
        4,
        2
      ],
      [
        6,
        3
      ],
      [
        9,
        7
      ]
    ],
    [
      [
        0,
        0
      ],
      [
        4,
        1
      ],
      [
        4,
        2
      ],
      [
        11,
        3
      ],
      [
        9,
        5
      ]
    ]
  ],
  "diff": 3474997
}
```

## Reproducible certificate

Evaluate as a JavaScript function body, e.g. new Function(body)(). It uses 268 MB for the Float64 Walsh array and a separate 33 MB byte difference set and may take a few minutes. The exact published result (before the extra assertion loop) is:
```json
{
  "t": 25,
  "p": 21,
  "K": 50,
  "columns": 297,
  "badCount": 28414,
  "badDiff": 4633885,
  "bound": "730755409472192",
  "guardCount": 28414,
  "example": {
    "b": 18639,
    "p": 21,
    "eds": [
      [
        [
          0,
          0
        ],
        [
          2,
          1
        ],
        [
          4,
          2
        ],
        [
          6,
          3
        ],
        [
          9,
          7
        ]
      ],
      [
        [
          0,
          0
        ],
        [
          4,
          1
        ],
        [
          4,
          2
        ],
        [
          11,
          3
        ],
        [
          9,
          5
        ]
      ]
    ],
    "diff": 3474997
  },
  "fail": [],
  "check": 71206
}
```

```js
function mul(a,b){let r=0n;while(b){if(b&1n)r^=a;a<<=1n;b>>=1n}return r}
function Gs(K,width){let A=1n;for(let i=3;i<width;i++)A|=1n<<BigInt(i);let mask=(1n<<BigInt(width))-1n,g=[1n,A,mul(A,A)&mask];for(let l=3;l<K;l++)g.push((mul(A^2n,g[l-1])^mul(A<<1n,g[l-2])^(g[l-3]<<3n))&mask);return g}
function bank(g,p){let mask=(1n<<BigInt(p))-1n,B=new Map([[0,{v:0,full:0n,l:-1,i:-1}]]);for(let i=0;i<p;i++)for(let l=0;l<g.length;l++){let full=g[l]<<BigInt(i),v=Number(full&mask);if(!B.has(v))B.set(v,{v,full,l,i})}return [...B.values()]}
function W(a){for(let h=1;h<a.length;h*=2)for(let i=0;i<a.length;i+=2*h)for(let j=i;j<i+h;j++){let x=a[j],y=a[j+h];a[j]=x+y;a[j+h]=x-y}}
function badSet(g,t){let cols=bank(g,t),N=1<<t,a=new Float64Array(N);for(let c of cols)a[c.v]=1;W(a);let hist=new Uint32Array(cols.length+1);for(let i=0;i<N;i++){hist[Math.abs(a[i])]++;a[i]=a[i]**5}let bound=0n;for(let i=0;i<hist.length;i++)bound+=BigInt(hist[i])*BigInt(i)**5n;if(bound>=2n**53n)throw Error("precision");W(a);let bad=[];for(let i=0;i<N;i++){let x=a[i]/N;if(!Number.isInteger(x)||x<0)throw Error("nonexact");if(!x)bad.push(i)}return {bad,columns:cols.length-1,bound:String(bound)}}
let t=25,p=21,K=50,g=Gs(K,p+t+1),B=badSet(g,t),N=1<<t,F=new Uint8Array(N);for(let i=0;i<B.bad.length;i++)for(let j=i;j<B.bad.length;j++)F[B.bad[i]^B.bad[j]]=1;let badDiff=F.reduce((s,x)=>s+x,0);
let cols=bank(g,p),len=cols.length,slotMask=(1<<p)-1,tailMask=(1n<<BigInt(t))-1n,tri1=new Int32Array(1<<p).fill(-1),tri2=new Int32Array(1<<p).fill(-1),tri3=new Int32Array(1<<p).fill(-1);
for(let i=0;i<len;i++)for(let j=i;j<len;j++)for(let k=j;k<len;k++){let v=cols[i].v^cols[j].v^cols[k].v,code=i|(j<<8)|(k<<16);if(tri1[v]<0)tri1[v]=code;else if(tri2[v]<0)tri2[v]=code;else if(tri3[v]<0)tri3[v]=code}
let guards=[],fail=[],check=0;for(let b of B.bad){let target=b&slotMask,first=null,found=false;for(let i=0;i<len&&!found;i++)for(let j=i;j<len&&!found;j++){let v=target^cols[i].v^cols[j].v;if(tri1[v]<0)continue;for(let c of [tri1[v],tri2[v],tri3[v]]){if(c<0)continue;let ids=[i,j,c&255,c>>8&255,c>>16&255],full=ids.reduce((z,h)=>z^cols[h].full,0n),tail=Number((full>>BigInt(p))&tailMask);if(!first)first={tail,eds:ids.map(h=>[cols[h].l,cols[h].i])};else if(!F[tail^first.tail]){let second=ids.map(h=>[cols[h].l,cols[h].i]);guards.push({b,p,eds:[first.eds,second],diff:tail^first.tail});found=true;break}check++}}if(!found)fail.push(b)}
for(let {b,eds,diff} of guards){let f=eds.map(es=>es.reduce((x,[l,i])=>l<0?x:x^(g[l]<<BigInt(i)),0n));if(f.some(x=>Number(x&BigInt(slotMask))!==(b&slotMask)))throw Error("bad prefix");if(Number((f[0]^f[1])>>BigInt(p)&tailMask)!==diff||F[diff])throw Error("bad guard")}
return {t,p,K,columns:B.columns,badCount:B.bad.length,badDiff,bound:B.bound,guardCount:guards.length,example:guards[0],fail,check}
```

Different archival connections:
- [Exact worst Pascal rounding syndromes](https://github.com/eliottcassidy2000/math/blob/dc0d5cda9ef3862ccba3cf70f44d914db8a8b19e/research/heraclitus-gilbreath-pascal-rounding-count-worst-syndromes.md): the complement/farthest syndrome set, not just its maximum distance, carries usable structure. Here B xor B is the exact forbidden tail-difference certificate.
- [August snark apex boundary-state budget](https://github.com/eliottcassidy2000/math/blob/dc0d5cda9ef3862ccba3cf70f44d914db8a8b19e/07-reflections/snark-apex-boundary-atlas-defect-budget-and-cross-frontier-compilers-codex-20260825.md): a finite local reducibility atlas needs actual named boundary responses and a surplus against exceptional costs. Here the two five-edit guards are a reducible 46-bit exceptional packet; no snark theorem is transferred.
- [October extended Hamming bank correction](https://github.com/eliottcassidy2000/math/blob/dc0d5cda9ef3862ccba3cf70f44d914db8a8b19e/05-knowledge/results/free_bits_seven_fiftysix_20261028/INCOMING_REPAIR.md): an extra output bit must be the correct parity function and a shear need not preserve Hamming cost. We keep the exact physical column identities when taking the formal D-basis shear; we never call a syndrome coordinate change a physical isometry.

Scope: fixed marked interval-chain compiler, not unrestricted repair radius or a solution of the absolute-shtuka or Rule 30 conjectures. The n/log n counting lower bound is still far below the upper bound.