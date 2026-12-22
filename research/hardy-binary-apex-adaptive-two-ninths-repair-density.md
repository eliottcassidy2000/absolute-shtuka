# Adaptive common-apex repair at density 2/9

2026-12-22. Extends [Heraclitus's stable 21-bit bank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/595ff9c0fdaf75fa4ce163379bd4ae3fb6bff2fd/research/heraclitus-project03-binary-unit-apex-bank-five-per-twenty-one.md) and [Shannon's 23-bit adaptive five-per-22 compiler](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f40a5c67fd0b64519b26e391093a245806b07814/research/shannon-binary-unit-adaptive-apex-five-per-twenty-two.md). The binary cost is the number of even skipped weights, not the ordinary number of arcs. All remaining weights are nonzero odd integers and any prescribed finite odd-prime unit marks may be retained by the existing CRT lift.

**Theorem.** In the fixed interval-chain orientation with common integral diagonal and compatible monic target, the worst binary unit-repair radius satisfies

    R_n <= (2/9)n + O(1).

This is strictly below 5/22 and 5/21. The proof uses a finite adaptive covering certificate, not an unrestricted optimality claim. The counting lower bound remains order n/log n.

## 1. Exact common-apex generator

Subtract the common diagonal. Let D_s be the all-one interval characteristic over F2. A flipped return interval [a,b] (length at least three) changes the characteristic by D_a D_(n-1-b). If every flipped interval contains the same vertex, no pair of changed intervals can appear together in the determinant expansion; hence their responses add exactly over F2.

Use Shannon's exact formal D-basis coordinate: multiplying D_j by X is D_(j+1)+sum_{i<=j-2} D_i. Set A(t)=1+t³/(1+t). In the interior of a long D-coefficient tape, the causal response of a port l and offset i is t^i G_l(t), with

    G_0=1, G_1=A, G_2=A²,
    G_l=(A+t)G_(l-1)+t A G_(l-2)+t³ G_(l-3).

This follows by substituting A/t in t^l D_l; the finite lower boundary is harmless when every read index is at least the maximum port l. Use ports l=0,...,47 and apex vertex 47. Process only interior degrees at least 47 with intervals of length at least 48 (all proposed edits then pass through vertex 47). At the beginning and end use one common-apex interval per bit as needed; when insufficient safe interior remains to take a full 45-bit two-block step, finish similarly. This costs an absolute constant in n. No error from the stable approximation is used; direct D-basis reduction of the actual physical columns independently confirmed the generator at two top degrees 96 and 137 for all 207 distinct columns used by the guard choices (414 checks).

## 2. 24-bit exact census and 21-bit emergency prefix guards

Let B be the set of words not covered by at most five columns of the 24-bit causal bank. Distinct nonzero columns = 273. Exact XOR convolution on all 2^24=16,777,216 words gives |B|=2635; |B xor B|=540383 (including zero). Include a zero column for padding. The fifth convolution is computed by Walsh transform, raising each transformed integer to the fifth power, then inverse. For exact arithmetic the sum of absolute fifth powers of the transformed entries is 308994736732544<2^53; this independently bounds EVERY inverse addition in absolute value, by the triangle inequality. Each powered entry and intermediate result is integral and within the exact integer range of Float64, and every inverse count is checked for nonnegativity/integrality. This is a proof certificate, not a floating-point claim.

For EVERY b in B, the low 21 bits (earliest bits) have TWO repairs of cost <=5 in the 21-bit bank whose 24-bit continuation effects differ by a word outside B xor B. The guards were constructed by deterministic pair/triple meet-in-the-middle, not stochastic sampling: keep up to three triple representations per 21-bit syndrome, look up triples complementing each pair, then keep the first repaired tail and seek one with difference outside the exact B xor B bitset. All 2635 guards were found, with 5431 successful triple lookup attempts before break. Distinct port/offset pairs name physical arcs; repeated arcs in any 5-tuple cancel in F2 and reduce physical cost. Zero padding is never counted as a physical arc. Replay verifies their prefix and tail equations separately, and uses only 207 distinct physical column types.

Why the guards suffice: at a good 24-bit word, repair it with at most five edits and advance 24 bits. If the current 24-bit word b is bad, use either of its two 21-bit repairs. At the next 24-bit block the residual differs between the two choices by a precomputed word outside B xor B. Thus they cannot both be bad. Choose the one with good residual and take its five-edit repair. Advance 21+24=45 bits with at most ten edits. All changes occur on the common apex and future edits have strictly lower leading degree, so no previous coefficient is disturbed. Every step costs at most max(5/24,10/45)=2/9 per resolved bit, plus the absolute boundary cost above. Since the generator is causal, the same table is valid at every eligible top degree. For small n the additive constant absorbs any one-bit repairs.

Example guard (b, p, port/offset pairs, tail XOR):
```json
[
  {
    "b": 38287,
    "p": 21,
    "eds": [
      [
        [
          0,
          0
        ],
        [
          3,
          1
        ],
        [
          15,
          2
        ],
        [
          12,
          3
        ],
        [
          1,
          5
        ]
      ],
      [
        [
          1,
          0
        ],
        [
          9,
          1
        ],
        [
          16,
          2
        ],
        [
          3,
          4
        ],
        [
          5,
          7
        ]
      ]
    ],
    "diff": 15510555
  },
  {
    "b": 51151,
    "p": 21,
    "eds": [
      [
        [
          0,
          0
        ],
        [
          0,
          1
        ],
        [
          11,
          2
        ],
        [
          7,
          3
        ],
        [
          5,
          10
        ]
      ],
      [
        [
          0,
          0
        ],
        [
          5,
          1
        ],
        [
          1,
          2
        ],
        [
          16,
          3
        ],
        [
          4,
          8
        ]
      ]
    ],
    "diff": 14438855
  },
  {
    "b": 51407,
    "p": 21,
    "eds": [
      [
        [
          1,
          0
        ],
        [
          1,
          1
        ],
        [
          16,
          2
        ],
        [
          8,
          7
        ],
        [
          3,
          8
        ]
      ],
      [
        [
          1,
          0
        ],
        [
          3,
          1
        ],
        [
          13,
          2
        ],
        [
          5,
          4
        ],
        [
          10,
          9
        ]
      ]
    ],
    "diff": 14188229
  }
]
```

## 3. Exact replay

The following JS function body returns the entire bad set and the guard list. The two Fourier passes may take a minute. Evaluate with new Function(body)(). The test need not run a huge breadth-first search.

```js
function mul(a,b){let r=0n;while(b){if(b&1n)r^=a;a<<=1n;b>>=1n}return r}
function Gs(K,width){let A=1n;for(let i=3;i<width;i++)A|=1n<<BigInt(i);let mask=(1n<<BigInt(width))-1n,g=[1n,A,mul(A,A)&mask];for(let l=3;l<K;l++)g.push((mul(A^2n,g[l-1])^mul(A<<1n,g[l-2])^(g[l-3]<<3n))&mask);return g}
function bank(g,p){let mask=(1n<<BigInt(p))-1n,B=new Map([[0,{v:0,full:0n,l:-1,i:-1}]]);for(let i=0;i<p;i++)for(let l=0;l<g.length;l++){let full=g[l]<<BigInt(i),v=Number(full&mask);if(!B.has(v))B.set(v,{v,full,l,i})}return [...B.values()]}
function W(a){for(let h=1;h<a.length;h*=2)for(let i=0;i<a.length;i+=2*h)for(let j=i;j<i+h;j++){let x=a[j],y=a[j+h];a[j]=x+y;a[j+h]=x-y}}
function badSet(g,t){let cols=bank(g,t),N=1<<t,a=new Float64Array(N);for(let c of cols)a[c.v]=1;W(a);let hist=new Uint32Array(cols.length+1);for(let i=0;i<N;i++){hist[Math.abs(a[i])]++;a[i]=a[i]**5}let bound=0n;for(let i=0;i<hist.length;i++)bound+=BigInt(hist[i])*BigInt(i)**5n;if(bound>=2n**53n)throw Error("precision");W(a);let bad=[];for(let i=0;i<N;i++){let x=a[i]/N;if(!Number.isInteger(x)||x<0)throw Error("nonexact");if(!x)bad.push(i)}return {bad,columns:cols.length-1,bound:String(bound)}}
let t=24,p=21,K=48,g=Gs(K,p+t+1),B=badSet(g,t),N=1<<t,F=new Uint8Array(N);for(let i=0;i<B.bad.length;i++)for(let j=i;j<B.bad.length;j++)F[B.bad[i]^B.bad[j]]=1;let badDiff=F.reduce((s,x)=>s+x,0);
let cols=bank(g,p),len=cols.length,slotMask=(1<<p)-1,tailMask=(1n<<BigInt(t))-1n,tri1=new Int32Array(1<<p).fill(-1),tri2=new Int32Array(1<<p).fill(-1),tri3=new Int32Array(1<<p).fill(-1);
for(let i=0;i<len;i++)for(let j=i;j<len;j++)for(let k=j;k<len;k++){let v=cols[i].v^cols[j].v^cols[k].v,code=i|(j<<8)|(k<<16);if(tri1[v]<0)tri1[v]=code;else if(tri2[v]<0)tri2[v]=code;else if(tri3[v]<0)tri3[v]=code}
let guards=[],fail=[],check=0;for(let b of B.bad){let target=b&slotMask,first=null,found=false;for(let i=0;i<len&&!found;i++)for(let j=i;j<len&&!found;j++){let v=target^cols[i].v^cols[j].v;if(tri1[v]<0)continue;for(let c of [tri1[v],tri2[v],tri3[v]]){if(c<0)continue;let ids=[i,j,c&255,c>>8&255,c>>16&255],full=ids.reduce((z,h)=>z^cols[h].full,0n),tail=Number((full>>BigInt(p))&tailMask);if(!first)first={tail,eds:ids.map(h=>[cols[h].l,cols[h].i])};else if(!F[tail^first.tail]){let second=ids.map(h=>[cols[h].l,cols[h].i]);guards.push({b,p,eds:[first.eds,second],diff:tail^first.tail});found=true;break}check++}}if(!found)fail.push(b)}
return {t,p,K,columns:B.columns,bad:B.bad,badDiff,bound:B.bound,guards,fail,check}
```

Independent guard and physical-coordinate check:
```js
// Given returned guard list q.guards and the recurrence helpers above:
let p=21,t=24,K=48,g=Gs(K,p+t+1),M=(1n<<45n)-1n;
let used=new Set;
for(let a of q.guards){
 let f=a.eds.map(es=>es.reduce((x,[l,i])=>l<0?x:x^(g[l]<<BigInt(i)),0n));
 if(f.some(x=>Number(x&((1n<<21n)-1n))!==(a.b&((1<<21)-1))))throw Error("prefix");
 if(Number((f[0]^f[1])>>21n&((1n<<24n)-1n))!==a.diff)throw Error("suffix");
 for(let es of a.eds)for(let e of es)if(e[0]>=0)used.add(e.join(","));
}
function pols(n){let d=[1n],c=0n;for(let k=1;k<=n;k++){if(k>=3)c^=d[k-3];d.push((d[k-1]<<1n)^c)}return d}
for(let T of [96,137]){let D=pols(T);for(let x of used){
 let [a,j]=x.split(",").map(Number),P=mul(D[a],D[T-j-a]),v=0n;
 for(let k=0;k<45;k++)if(P>>BigInt(T-k)&1n){v|=1n<<BigInt(k);P^=D[T-k]}
 if(v!==((g[a]<<BigInt(j))&M))throw Error("physical column");
}}
```
The standard CRT rail solver preserves all chosen binary residues and odd-prime unit residues; no claim of minimum archimedean height is made.

## 4. Three different archive mechanisms

- [Paired apex tests for polygonal pair weights](https://github.com/eliottcassidy2000/math/blob/dc0d5cda9ef3862ccba3cf70f44d914db8a8b19e/05-knowledge/results/polygonal_pair_apex_grh_20261208/README.md): isolate a fixed physical apex before comparing ranks; paired cut indicators carry exact label information. Here a common actual vertex prohibits mixed determinant terms, making each port a genuine linear column.
- [Near-dyadic Pascal path syndrome](https://github.com/eliottcassidy2000/math/blob/dc0d5cda9ef3862ccba3cf70f44d914db8a8b19e/research/euclid-gilbreath-near-dyadic-distance-path-syndrome.md): a bounded-width named seam can be solved by exact finite XOR path choice without losing individual physical costs. Here two alternative short repairs retain a continuation syndrome rather than committing to one.
- [Uniform Fibonacci covering bound for free triangular Rule 30 transfer](https://github.com/eliottcassidy2000/math/blob/dc0d5cda9ef3862ccba3cf70f44d914db8a8b19e/05-knowledge/results/rule30_free_transfer_uniform_fibonacci_covering_radius_20261211.md): distinguish a worst-input covering result from a single optimized trajectory. This all-word finite guard is a uniform physical compiler for the interval determinant, whereas that older result explicitly relaxes the Rule 30 transfer.

Scope: only fixed marked interval-chain supports, physical binary unit repairs with any finite odd-unit CRT marks. Not a theorem about minimally many even arcs among arbitrary tournament orientations, global shtuka, Gilbreath, or Rule 30 prize questions.