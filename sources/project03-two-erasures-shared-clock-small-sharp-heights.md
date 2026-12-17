# Two erasures break the simultaneous height law, even without a window restriction

The [one-erasure shared-clock theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/067ff284447dde4584e5120fd6c46a51ce1d7e04/sources/project03-one-erasure-shared-clock-sharp-physical-height.md) minimizes queries and physical height together. With two erasures, the query optimum is M+2, and if more queries are allowed the height optimum is 3M−1. These two optima cannot in general be combined: already ranks 4 and 3 force maximum time 12 at the optimal six reads, whereas height 11 works with unrestricted reads. This is not a restriction to consecutive surviving banks.

Here are exact optima at the optimal query count for the rank list 1,...,M, with two erasures:
```
M                    2   3   4   5   6
minimum height       5   8  12  20  30
height slack         0   0   1   6  13  (over 3M−1)
```
At each displayed M, the adjacent pair M,M−1 already forces the same lower bound. For example these are realized by the corresponding split root cosets over distinct primes 2,3,7,13,11,19 for ranks 1 through 6. The upper bounds apply to every qualifying root list at those ranks and every clean target precision.

## Exact reduction and minimax

By the [root-coset single-class signature theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6b1993bdec409767ea1f73699f3a2b784944f390/sources/project03-root-coset-shared-physical-time-fault-budget.md), recovery from good reads is precisely coverage of every residue at every local rank. Sufficiency holds for every transcript; necessity for strategy lower bounds uses the all-zero transcript and a target-changing signature in a missing class. Rank M gives a lower bound of M successful reads. A strategy at count M+2 can never query a class mod M that already has a success: the adversary can answer success, then spend *all* its remaining erasures on subsequent queries, leaving fewer than M distinct successful classes. There are thus exactly M successful readings, each in a different class. This restriction is a consequence of the budget, not a consecutive-window hypothesis.

State (S,E,k) retains actual successful times, actual erased times, and unused erasures. To win, choose an unused time from an as yet unsuccessful mod-M class. Require both continuations to win (when k=0, only success is possible); the terminal predicate is full coverage at every rank. All-zero good values show that no value-adaptive protocol can do better. Conversely the computed choices are value-independent and work for every input. Check the last failing and first succeeding height; monotonicity excludes every smaller height. At unrestricted read count the consecutive bank at height 3M−1 has three reads per class at every rank; any smaller height has a rank-M class with at most two available slots, which the adversary can erase.

Exact replay (Node; no numerical approximation):
```js
function game(M,H,h,ranks){
 const T=H+1, b=Array.from({length:T},(_,i)=>1n<<BigInt(i)), cls=Array.from({length:M},(_,i)=>b.reduce((z,x,t)=>t%M===i?z|x:z,0n));
 const bank=Array.from({length:T},(_,t)=>ranks.map(m=>1<<(t%m)));
 let memo=new Map(), calls=0;
 function solve(S,E,c,k){
   calls++;
   if(c===M){let a=ranks.map(()=>0); for(let t=0;t<T;t++)if(S&b[t]) a=a.map((v,i)=>v|bank[t][i]); return a.every((x,i)=>x===(1<<ranks[i])-1);}
   const key=S+":"+E+":"+k;
   if(memo.has(key))return memo.get(key);
   for(let j=0;j<T;j++){
     if((S&cls[j%M])||(E&b[j]))continue;
     if(!solve(S|b[j],E,c+1,k))continue;
     if(k&&!solve(S,E|b[j],c,k-1))continue;
     memo.set(key,j);return true;
   }
   memo.set(key,-1);return false;
 }
 const old=memo.get.bind(memo);memo.get=k=>old(k)>=0;
 const v=solve(0n,0n,0,h);return {M,H,h,v,first:old("0:0:"+h),calls};
}
for(const [M,H] of [[2,5],[3,8],[4,12],[5,20],[6,30]]){
 if(!game(M,H,2,Array.from({length:M},(_,i)=>i+1)).v ||
     game(M,H-1,2,[M,M-1]).v)throw Error("case "+M);
}
```

The finite game distinguishes a collection of local optimal schedules from a single shared physical schedule. This is an exact obstruction in the finite product model; it gives neither a general height formula nor an arithmetic non-gluing theorem.
