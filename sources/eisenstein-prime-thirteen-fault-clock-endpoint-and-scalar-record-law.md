# The missing prime-13 endpoint changes the fault budgets

**Proof correction and exact replacement.** In the [prime-13 pair/triple certificate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f49cabf2b57fea4fc62b8e702a608ade47769f02/sources/eisenstein-prime-thirteen-fault-budget-pair-triple-certificate.md), the circle-Helly and Hamming criteria remain valid. The replay omitted one phase endpoint. For n tests of rotation beta, starts and ends are respectively -j beta and (1-j) beta for 0<=j<n. Among the ends the only new point is **+beta** (j=0), not beta-(n-1)beta, which for n>=2 is already among the starts. In the folded model add its antipode too. This is precisely the marked-endpoint issue of the [residue-tree precision atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md): keeping interior state is insufficient when the boundary generates a distinct report.

For 0 through 12 lies, the corrected worst horizons are:

- Scalar: **5, 9, 13, 17, 21, 25, 30, 34, 38, 43, 47, 51, 56**.
- Either color, folded bit: **3, 5, 7, 10, 12, 16, 19, 22, 25, 27, 31, 34, 36**.

With one lie, the concrete zero-report counterexamples are masks 16 and 8 at eight scalar tests, and masks 4 and 2 at four folded tests. Each pair consists of disjoint singleton wins. At sixteen scalar tests masks 4368 and 2184 are disjoint three-win words and both explain the zero report with three lies. Every cited word occurs on an open phase cell. The nine-test folded triple obstruction still holds, as do the original asymptotics.

## Closed all-lie formula for the scalar clock

Let 0<beta<1/3 be irrational. Use the equivalent mechanical word
```
w_j(x) = floor(x+(j+1)beta) - floor(x+j beta),  0 <= x < 1.
```
Translating the phase changes the win window from [0,beta) to [1-beta,1), so the word family is unchanged. For t lies put n=floor((t+1)/beta) and f={n beta}. The exact horizon is **n** if some 1<=j<n has
```
1-beta < {j beta} < f;
```
and **n+1** otherwise. Strict and weak inequalities here are equivalent by irrationality. Equivalently, the shorter horizon fails when f sets a new low record among fractions in the upper beta-wide band.

The scalar Helly rule reduces failure to a disjoint pair of true wins whose combined weights are at most 2t. A word of length N has weight floor(N beta) or ceil(N beta). If floor(N beta)<t, any two phases separated by beta give disjoint wins with both weights at most t. If floor(N beta)>t, no disjoint pair can have combined weight at most 2t. When floor(N beta)=t, both words in a bad pair must come from the low-weight phase interval A=[0,1-{N beta}). Whenever A has length greater than beta, phases beta apart in A give a bad pair. For N<n in this regime the length is greater than beta.

At N=n the length of A is less than beta. A tested position that wins at both extreme phases (approximate the right endpoint from below) wins throughout A: one arc of length beta cannot cover the extremes by going the long way around the circle. Conversely if no tested position wins throughout A, take the extreme open phase cells sufficiently close to the two ends; finiteness gives a disjoint pair. A winning arc can cover A exactly when it covers 0 on the right and its first positive end is at least 1-f. In the mechanical word the test j covers 0 precisely when {j beta}>1-beta; its positive end is 1-{j beta}. This proves the criterion. The actual 7/349 starting phases are dense and the witnesses use open cells, so the continuous worst case is attained in the allowed phase family.

## Exact integer checks

```js
// Eisenstein pairs, with w^2+w+1=0; use one 60-degree sector.
function times([x,y],[a,b]){return [x*a-y*b,x*b+y*a-y*b];}
function sector(z){
 for(let i=0;i<6;i++){
  const [x,y]=z;
  if(y>=0n&&x>y)return z;
  z=[x-y,x];
 }
 throw Error("zero endpoint");
}
function compare([x,y],[a,b]){
 const c=y*a-x*b;return c<0n?-1:c>0n?1:0;
}
const step=[4n,1n], opposite=[2n,1n], top=[1n,1n];
function transcript(n,fold){
 const forward=[[1n,0n]];
 for(let j=1;j<n;j++)forward.push(sector(times(forward[j-1],step)));
 let ends=[step,...forward.map(([x,y])=>sector([x-y,-y]))];
 if(fold)ends=ends.concat(ends.map(z=>sector(times(z,opposite))));
 ends.sort(compare);ends=ends.filter((z,i)=>!i||compare(z,ends[i-1]));
 return ends.map(([x,y],i)=>{
  const [a,b]=ends[i+1]??top;
  let word=0n;
  for(let j=0;j<n;j++){
   const z=sector(times([x+a,y+b],forward[j]));
   if(compare(z,step)<0||(fold&&compare(sector(times(z,opposite)),step)<0))
    word|=1n<<BigInt(j);
  }
  return word;
 });
}
function distance(u){let n=0;for(;u;u&=u-1n)n++;return n;}
function bad(n,t,fold){
 const W=transcript(n,fold);if(W.includes(0n))return true;
 const D=W.map(w=>W.map(v=>distance(w^v)));
 for(let i=0;i<W.length;i++)for(let j=0;j<i;j++)if(D[i][j]<=2*t){
  const X=W[i]&W[j];if(!X)return true;
  if(fold)for(let k=0;k<j;k++)if(!(X&W[k])&&D[i][k]<=2*t&&D[j][k]<=2*t)return true;
 }
 return false;
}
const tab=[[5,9,13,17,21,25,30,34,38,43,47,51,56],[3,5,7,10,12,16,19,22,25,27,31,34,36]];
for(let f=0;f<2;f++)for(let t=0;t<tab[f].length;t++){
 const N=tab[f][t];
 if(!bad(N-1,t,Boolean(f))||bad(N,t,Boolean(f)))throw Error("threshold "+[f,t,N]);
}
for(const [n,fold,u,v] of [[8,false,16n,8n],[4,true,4n,2n],[16,false,4368n,2184n]]){
 const W=transcript(n,fold);
 if(!W.includes(u)||!W.includes(v)||(u&v))throw Error("missing witness");
}
```

The integer replay tests the two- or three-word obstruction from the earlier proof on all open cells. This concerns the extra split-prime-13 direction and does not improve any schedule confined to the original two primes or identify the pinned affine witness.
