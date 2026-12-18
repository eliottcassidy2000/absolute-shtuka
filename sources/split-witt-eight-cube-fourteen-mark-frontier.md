# The eight-cube fourteen-mark frontier is 22 centers

The [coupled frontier for seven through thirteen marks](https://github.com/eliottcassidy2000/math/blob/d50c30b188c5c04c12248022fdb305deccbb2bd4/research/split-witt-eight-cube-coupled-mark-frontier.md) extends one further step. The exact maximum for fourteen marked centers is **22 total centers**.

For the lower bound take the earlier 24-center witness with six named contacts (and hence twelve marks). Delete one endpoint from each of two distinct contacts. Each deletion exposes its partner as a new mark and does not remove a previous mark. Thus 22 centers with fourteen marks remain.

For the upper bound it is enough to exclude 23 centers: any larger witness can discard unmarked vertices to reach 23. A shore of size at least 14 completes and forces at most nine marks by the combined deficit rule. A 13+10 split has at most four marks on the smaller side by the 13-shore census. If the smaller side attained four, at least ten marks would be required on the larger side; then the larger side has at most three nonmarked vertices, while the six nonmarked vertices on the smaller side require six distinct contacts. This is impossible. Equivalently at 23 the unmatched count is odd, and six forced contacts leave at most eleven marks. Hence only 12+11 can matter.

At 12+11, swap parity and use an isometry to make the 12-side normalized even. If the smaller side carries seven or more marks, the earlier 12-shore census forces the 12-side into its unique high-capacity orbit. If instead the smaller side carries at most six, it supplies at least five contacts, so at most thirteen marks remain. Thus it is necessary to inspect the known orbit representative Astar only. For fourteen marks we can even rule out thirteen *specified* unmatched centers on that orbit with the smaller side having seven or eight of them. The replay tests those two choices together with every compatible completion of the smaller side.

```js
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const O=Array.from({length:256},(_,x)=>x).filter(x=>pop(x)&1);
const A=[0,15,51,60,85,106,150,169,195,216,228,255];
const U=O.filter(x=>A.every(y=>pop(x^y)>1));
function cl(L,k,f,S=[]){
  if(!k)return f(S);
  for(let i=0;i+k<=L.length;i++)
    if(cl(L.slice(i+1).filter(y=>pop(L[i]^y)>=4),k-1,f,[...S,L[i]]))return true;
  return false;
}
const N={};
for(const k of [7,8]){
  N[k]=0;
  const hit=cl(U,k,P=>{
    const L=O.filter(x=>P.every(y=>pop(x^y)>=4));
    if(L.length<11-k)return false;
    return cl(A,13-k,Q=>{
      N[k]++;
      return cl(L.filter(x=>Q.every(y=>pop(x^y)>1)),11-k,()=>true);
    });
  });
  if(hit)throw Error(k);
}
if(N[7]!==473088 || N[8]!==6336)throw Error(JSON.stringify(N));
```

This checks precisely the same named shore on both sides of the conditioning: P is already outside A's contact graph, and every edge to Q is forbidden during completion of the other shore. It does not equate the two marginal capacities. This finite split-Witt result does not concern full frame descent.
