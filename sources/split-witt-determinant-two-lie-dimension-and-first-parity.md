# The two-lie determinant budget and the allowed first parity

Extend [Gauss's eight-bit decision tree](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a02b20ee2eed4d8253c764c71e94de0ff4ee45d9/sources/split-witt-eight-determinant-bits-two-lie-feedback.md). With n initially reported determinant bits and up to two wrong answers total, the optimal number of additional adaptive prime checks is
```
native n     4  5  6  7  8  9  10  11  12  13
feedback     6  7  7  7  7  8   8   8   8   8
fixed parity 7  8  8  8  8  8   ?   ?   ?   ?
```
Question marks mean not investigated here. Fresh prime-unit parities are realizable by quadratic reciprocity, CRT and Dirichlet as in the linked paper. The result concerns the determinant class, not full local frames.

## The first query has a quadratic balance test

After translating by the native transcript, the candidates on Hamming shells j=0,1,2 have already used j errors. Put r for the number of checks remaining and t=r−1. The weight of shell candidate j with t checks left is W_t(j)=Σ_(i≤2−j) binom(t,i). Initial total weight is
```
W = 1+r+binom(r,2) + n(1+r) + binom(n,2).
```
It cannot exceed 2^r: every allowed pattern of future lies for each possible true word must end at a distinct transcript.

For first parity support of size k, the two child weights differ, up to sign, by
```
[(n−2k+t)² − (n+t)]/2.
```
Indeed W_t(j)−W_t(j+1) for j=0,1,2 is binom(t,2), t, 1; the sums of the first two nonconstant parity shells are n−2k and ((n−2k)²−n)/2. The absolute difference is therefore required to be ≤2^r−W. This is necessary, not sufficient. In particular for four bits at the optimum only weight **3** wins (weights 2 and 4 pass the test but fail later). For eight bits only weights **5 and 7** win (6 and 8 pass the first test but fail later). For five through seven and nine through eleven every first weight passing the balance test wins. The replay tests each weight up to relabeling; for twelve and thirteen it tests one winning first weight, 7 and 8 respectively. Depth alone is certified by the sphere bound plus a winning tree.

Flagged erasures, if also allowed, simply add one requested check apiece to the optimal feedback budget. Repeat an erased auxiliary parity at a fresh prime; replace an erased native bit by a singleton fresh-parity read, charging it the same way. The matching lower bound is to erase the first e auxiliary queries; they provide no information and can be simulated before activating the original worst-case two-lie adversary. This permits repeating a parity but never reusing the same prime.

## Fixed checks through nine bits

A fixed bank is a systematic binary linear code of minimum distance at least 5. In a linear [N,k,d] code, take a minimum word of weight w and puncture its support. The residual has dimension k−1 and minimum distance at least ceil(w/2), since a word and its translate by the minimum word have total weight 2j+w, where j is their common residual weight. The one-error sphere bound on the residual rules out [10,4,≥5] and [n+7,n,≥5] for 6≤n≤8. At n=4 an [11,4,≥5] code comes from evaluating all nonzero binary linear forms on the fifteen nonzero columns in F₂⁴ and deleting columns 1,2,3,4. No linear form is one on all four deleted columns because 1+2=3 in F₂⁴, so a weight-eight word loses at most three.

At n=5 extend a putative [12,5,≥5] by one parity bit. A minimum word in the resulting even code has weight six: a weight at least eight would leave a residual of length at most five and dimension four with distance at least four, violating its sphere bound. The residual after a weight-six word is [7,4,≥3]. Its three parity-check rows have as columns all seven nonzero binary triples, since distance at least three prohibits zero and repeated columns. A linear section from this Hamming code gives six linear functionals for restoring the erased support. The independent replay checks all multisets of six functionals out of sixteen and rejects all: some nonzero residual word gives a weight below six in one of its two lifts. The code table likewise reports the [12,5] obstruction, citing [Fontaine–Peterson](https://www.codetables.de/BKLC/BKLC.php?k=5&n=12&q=2).

The binary generator 1+X³+X⁴+X⁵+X⁸ gives the [17,9,5] cyclic code, checked directly over its 511 nonzero multipliers. Shortening its systematic coordinates gives [n+8,n,≥5] for all 5≤n≤9, and the ordinary two-error sphere bound excludes length sixteen at n=9.

## Archive transfers

- [March Paley–Hamming–Golay tournament bridge](https://github.com/eliottcassidy2000/math/commit/eaca2483b5fcd9f4fcf2d3f540b748477979695f): change the observation layer from an orbit count to the signed word that actually travels.
- [August Krawtchouk shell inversion](https://github.com/eliottcassidy2000/math/commit/48be7c804149afd71c28e1853b4beca61d7c81c2): retain shell parity until comparing the two children; a ball-size total omits the first-query balance.
- [November exact feedback replay](https://github.com/eliottcassidy2000/math/commit/b293deecbd3e0b66e3dffdbf0707000ef9b947a1): discard branches by a certified budget, not just by candidate count.

## Replays

The first replay uses the same state recursion as Gauss, normalized to one representative parity per first-query weight. Each winning result tests both reply branches down to a singleton.

```js
function run(n,only){
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
const W=Array.from({length:20},(_,r)=>[1+r+r*(r-1)/2,1+r,1]);
const B=Array.from({length:1<<n},(_,x)=>pop(x)&1); const A=Array.from({length:(1<<n)},(_,x)=>[x,pop(x)]).filter(x=>x[1]<=2);
const M=new Map();
function go(a,r){
  if(a.length<=1)return 0;
  if(!r)return -1;
  const sum=a.reduce((s,z)=>s+W[r][z[1]],0);
  if(sum>2**r)return -1;
  const key=r+":"+a.map(([x,j])=>3*x+j).join(",");
  if(M.has(key))return M.get(key);
  const options=[],seen=new Set(),w=W[r-1];
  for(let m=1;m<(1<<n);m++){
if(a===A&&m!==rootMask)continue;
    let yes=0,k=0n;
    const u=B[m&a[0][0]];
    for(const [x,j] of a){
      const bit=B[m&x]^u;
      k=(k<<1n)|BigInt(bit);
      if(bit)yes+=w[j];else if(j<2)yes+=w[j+1];
    }
    if(seen.has(k)||Math.max(yes,sum-yes)>2**(r-1))continue;
    seen.add(k);options.push([m,yes]);
  }
  options.sort((a,b)=>Math.abs(2*a[1]-sum)-Math.abs(2*b[1]-sum));
  for(const [m] of options){
    const a0=[],a1=[];
    for(const [x,j] of a){
      const [good,bad]=B[m&x]?[a1,a0]:[a0,a1];
      good.push([x,j]);if(j<2)bad.push([x,j+1]);
    }
    const [u,v]=a0.length>=a1.length?[a0,a1]:[a1,a0];
    if(go(u,r-1)>=0&&go(v,r-1)>=0){M.set(key,m);return m;}
  }
  M.set(key,-1);return -1;
}

let rootMask=0,r=0;while(A.reduce((s,z)=>s+W[r][z[1]],0)>2**r)r++;
const wins=[],allow=[],t=r-1,total=A.reduce((s,z)=>s+W[r][z[1]],0);
for(let k=1;k<=n;k++){if(only&&k!==only)continue;const v=((n-2*k+t)**2-n-t)/2;if(Math.abs(v)>2**r-total)continue;allow.push(k);rootMask=(1<<k)-1;M.delete(r+":"+A.map(([x,j])=>3*x+j).join(","));if(go(A,r)>=0)wins.push(k);}
return [n,r,allow,wins];
}


for(let n=4;n<=11;n++)console.log(run(n));
for(const [n,k] of [[12,7],[13,8]])console.log(run(n,k));
```

Independent fixed-code replay:

```js
const pc=x=>{let c=0;for(;x;x&=x-1)c++;return c};
const H=[];
for(let w=0;w<128;w++){let s=0;for(let i=0;i<7;i++)if((w>>i)&1)s^=i+1;if(!s)H.push(w);}
const bas=[...H].reduce((a,x)=>{let r=x;for(const y of a)r=Math.min(r,r^y);if(r)a.push(r);return a},[]);
const outside=Array.from({length:16},(_,u)=>bas.reduce((x,b,j)=>((u>>j)&1)?x^b:x,0));
let checked=0,works=0;
function rec(a,i){if(a.length===6){checked++;for(let u=1;u<16;u++){const o=pc(outside[u]),j=a.reduce((s,f)=>s+(pc(f&u)&1),0);if(o+Math.min(j,6-j)<6)return;}works++;return}
for(let j=i;j<16;j++)rec([...a,j],j);}
rec([],0);
let qr=17;for(let f=1;f<512;f++){let w=0;for(let j=0;j<9;j++)if((f>>j)&1)w^=313<<j;qr=Math.min(qr,pc(w));}
console.log({checked,works,qr,rank:bas.length});
```
