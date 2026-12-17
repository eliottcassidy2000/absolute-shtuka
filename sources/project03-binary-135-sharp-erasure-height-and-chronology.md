# One wrong binary read: erasures separate height from read count

For known roots (1,3,5), recover the first coefficient bit from sample values modulo 16, allowing one wrong reply and h flagged erasures. Times are distinct nonnegative integers. The [unrestricted read optimum](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8ac2bbab71ef484c799b25b33aa6b26a8470dded/sources/project03-binary-three-root-universal-clean-feedback.md) is 6+h. Keeping that optimum, the minimum possible largest time is:

| flagged erasures h | exact reads | random access | chronological access |
|---|---:|---:|---:|
| 0 | 6 | 6 | 6 |
| 1 | 7 | 8 | 10 |
| 2 | 8 | 12 | not tested |

For h=1 the fixed eight-read bank ends at 7; spending only seven adaptive reads necessarily moves the last time later. For h=2, allowing one extra read gets back to time 10: **nine** adaptive reads suffice at time 10, while a fixed bank at that height needs eleven. The reported minima with erasures are exact finite decision-tree results, not an upper bound for arbitrary roots or higher target precision. Their impossibility halves lift to every target precision by multiplying coefficients and reports by 2^(t−1).

## Finite state and exact recurrence

All evaluation rows repeat modulo 4 at sample precision 16. There are 256 possible four-residue reading words and each maps unambiguously to a target parity vector. A state has lists A and B of words with respectively zero and one disagreements among the nonerased reports. The time capacity is the number of remaining available times of each residue. With chronological access it suffices to query the earliest remaining representative of any chosen residue: a later one has the same reports and leaves no additional future choices. With random access, counts alone suffice.

A node wins immediately if the union of the candidates has only one target or is empty. Otherwise try each available third-party-independent choice of query, and require success on every residue-valued reply and, when allowed, on erasure. An erasure leaves A and B unchanged and reduces h. On reply z, retain in A the matching words from A, and in B the matching words from B plus the disagreeing words from A. Every retained word can still explain the full transcript. Thus the recursion gives necessary and sufficient conditions, not merely a search for strategies with a prescribed shape.

The [chronological shared-clock result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/e03dc0b124dcfc348fe11a85889a23ae7e28fd17/sources/hardy-project03-chronological-shared-clock-one-erasure-height.md) tracks future sibling slots for an erasure with no wrong tuple. Here the chronological resource is separated on a single binary cluster, in the presence of a wrong answer.

## Replay

The argument of cap(n) is one plus the largest allowed time. Monotonicity in the number of available times makes checking the neighboring losing and winning caps sufficient.

```js
const dict=new Map();
for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let c=0;c<16;c++){
  const y=Array.from({length:4},(_,j)=>(a+b*3**j+c*5**j)%16), k=y.join(",");
  const g=a%2+2*(b%2)+4*(c%2);
  if(dict.has(k)&&dict.get(k)[1]!==g)throw Error("target ambiguity");
  dict.set(k,[y,g]);
}
const C=[...dict.values()], I=C.map((_,i)=>i), memo=new Map();
function cap(n,next=0){
  return [0,1,2,3].map(j=>Math.max(0,1+Math.floor((n-1-next-(j-next%4+4)%4)/4)));
}
function win(A,B,d,h,c,n,next){
  const g=C[A[0]??B[0]]?.[1];
  if(A.every(i=>C[i][1]===g)&&B.every(i=>C[i][1]===g))return true;
  if(d<=h)return false;
  const key=[A,B,d,h,c,n,next].join("|");
  if(memo.has(key))return memo.get(key);
  for(let j=0;j<4;j++)if(c[j]){
    let p=c.slice(), nt=0;
    p[j]--;
    if(n){nt=next+(j-next%4+4)%4+1;if(nt>n)continue;p=cap(n,nt);}
    if(h&&!win(A,B,d-1,h-1,p,n,nt))continue;
    let ok=true;
    for(let z=0;z<16;z++){
      const U=A.filter(i=>C[i][0][j]===z);
      const V=A.filter(i=>C[i][0][j]!==z).concat(B.filter(i=>C[i][0][j]===z)).sort((a,b)=>a-b);
      if(!win(U,V,d-1,h,p,n,nt)){ok=false;break;}
    }
    if(ok){memo.set(key,true);return true;}
  }
  memo.set(key,false);return false;
}
if(C.length!==256)throw Error("word count");
for(const [h,d,n,chron,expected] of [
  [0,6,6,false,false],[0,6,7,true,true],
  [1,7,8,false,false],[1,7,9,false,true],
  [1,7,10,true,false],[1,7,11,true,true],
  [2,8,12,false,false],[2,8,13,false,true],
  [2,9,11,false,true]
]){
  if(win(I,[],d,h,cap(n),chron?n:0,0)!==expected)throw Error([h,d,n,chron,expected]);
}
```

The horizon 10 for nine reads with two erasures cannot be lowered even with unlimited feedback: the [clean fixed-budget lower bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/da09b153c4b7a566590daf8c54eb441977447a0e/sources/project03-binary-cluster-all-noise-optimal-residue-balancing.md) rules out any fixed pool of ten times, and a protocol using only that pool could be simulated from all its replies. These are local sampling frontiers and do not assert a change to the Lean verifier.
