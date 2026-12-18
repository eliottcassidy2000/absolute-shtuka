# Eight determinant bits, two lies: seven adaptive prime checks, eight fixed

The [one-lie determinant scheme](./split-witt-determinant-squareclass-optimal-fault-checks.md) begins with eight native bits (the real sign and seven possible odd valuation flags). Fresh unit checks are arbitrary binary parities of the native bits: choose an odd auxiliary prime outside the support with the desired Legendre symbols by quadratic reciprocity, CRT and Dirichlet's theorem. Infinitely many primes realize any row, so a parity can be asked again on a different prime if necessary. The adversary may corrupt at most two native or auxiliary answers in total.

**Optimal costs:** seven extra parity checks with feedback, eight fixed. Feedback can use the first eight reports to place its zero, while the fixed construction is a shortened length-17 quadratic-residue code.

## Lower bounds and fixed construction

After a given transcript of the eight native bits, its differences from the candidate true words have weights 0,1,2 with multiplicities 1,8,28. If r additional binary questions remain, unique correction needs at least
```
(1+r+binom(r,2)) + 8(1+r) + 28
```
distinct transcripts. This counts all legal lie-position patterns; even for adaptive questions different patterns for the same word give different paths. At r=6 this is 106>64; thus at least seven checks are needed.

A fixed linear bank of seven checks would be a binary [15,8,≥5] code. Take a minimum-weight word of weight w≥5 and puncture its whole support. The kernel has dimension one: any other nonzero word supported there would have to use all w positions and be that word. For any word outside this kernel, the word and its translate by the chosen word have total weight 2j+w, where j is the weight after puncture. Both had weight at least w, so j≥ceil(w/2)≥3. This would give a binary [15−w,7,≥3] code of length at most 10, violating the one-error sphere bound at each possible length 7 through 10. More than one check cannot be saved by dropping a report, since puncturing a hypothetical shorter fixed code's zero padding yields the same contradiction at length 15.

An explicit fixed code consists of the 256 binary polynomials f(X)(1+X³+X⁴+X⁵+X⁸) for deg f<8. The first eight coefficients are an invertible, lower-triangular read of f (constant term of the multiplier is 1), so put the eight native bits there and use the last eight coefficients as parity queries. A direct enumeration gives minimum nonzero weight 5. This is also the [standard shortened quadratic-residue construction](https://www.codetables.de/BKLC/BKLC.php?q=2&n=16&k=8).

## A seven-check strategy

Relative to the first transcript, a candidate pair (x,j) stores the difference word and the number of lies already spent. A parity result disagreeing with x increments j. Discard j>2. The following standalone exact replay finds a winning parity for both children of every retained decision, at depth seven. The initial chosen parity is mask 31 (five coordinates); the final output converts the remaining singleton back from its relative coordinates. No probabilistic primality claim or numeric arithmetic is needed for the decision tree. The prime selection merely realizes its parity queries.

```js
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
const W=Array.from({length:8},(_,r)=>[1+r+r*(r-1)/2,1+r,1]);
const B=Array.from({length:256},(_,m)=>
  Array.from({length:256},(_,x)=>pop(m&x)&1));
const A=Array.from({length:256},(_,x)=>[x,pop(x)]).filter(x=>x[1]<=2);
const M=new Map();
function go(a,r){
  if(a.length<=1)return 0;
  if(!r)return -1;
  const sum=a.reduce((s,z)=>s+W[r][z[1]],0);
  if(sum>2**r)return -1;
  const key=r+":"+a.map(([x,j])=>3*x+j).join(",");
  if(M.has(key))return M.get(key);
  const options=[],seen=new Set(),w=W[r-1];
  for(let m=1;m<256;m++){
    let yes=0,k=0n;
    const bi=B[m],u=bi[a[0][0]];
    for(const [x,j] of a){
      const bit=bi[x]^u;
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
      const [good,bad]=B[m][x]?[a1,a0]:[a0,a1];
      good.push([x,j]);if(j<2)bad.push([x,j+1]);
    }
    const [u,v]=a0.length>=a1.length?[a0,a1]:[a1,a0];
    if(go(u,r-1)>=0&&go(v,r-1)>=0){M.set(key,m);return m;}
  }
  M.set(key,-1);return -1;
}
if(go(A,7)!==31)throw Error("feedback replay");
let min=16;
for(let f=1;f<256;f++){
  let c=0;
  for(let j=0;j<8;j++)if(f>>j&1)c^=313<<j;
  min=Math.min(min,pop(c));
}
if(min!==5)throw Error("fixed replay");
```

Only the determinant squareclass is recovered. The model neither reconstructs full local frames nor corrects arbitrary non-parity-valued probes.
