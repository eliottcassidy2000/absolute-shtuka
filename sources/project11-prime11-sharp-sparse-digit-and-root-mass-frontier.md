# The sharp sparsity–mass trade at the 89-root minimum, all depths

This follows [Archimedes's named-origin census](https://github.com/eliottcassidy2000/absolute-shtuka/blob/07062aec5fcc258f747596f32f243b650f10f1af/sources/project11-prime11-moving-origin-second-digit-cost.md) and the [exact 89-root count](https://github.com/eliottcassidy2000/absolute-shtuka/blob/01192adf73fb095f2e3ba644a16aae3ace4666ff/sources/project11-fully-split-wild-determinant-minimum-at-eleven.md), and adapts the [shallow-depth mass lift at 23](https://github.com/eliottcassidy2000/math/blob/426a1b3f2484f609458d03931769809d826c5818/research/littlewood-wild-root-mass-all-cluster-depths-at-23.md). The conclusions here cover **all twenty** minimum inventories at 11, including the other dilation orbit.

At exactly 89 nonzero integer roots in the first-wild constant-transcript comparison, the minimum number of nonzero second base-11 digits of the normalized roots is seven, at every cluster depth. The smallest total absolute root mass is:
```
depth e=1, at most seven moved digits:         11^11
all e≥2, at most seven moved digits:         2·11^(11e)
all e≥2, at most eight moved digits:           11^(11e)
```
All minima have lifts with a common sign. This is root mass and digit sparsity in a fixed determinant model, not terminal auxiliary-polynomial existence.

## Exact local conic price

For p≥5 and a nonzero residue cluster, record S=Σδ and Q=Σδ² over F_p. The minimum number of nonzero displacements is 0 for (0,0), 1 for Q=S² with S≠0, 2 in the remaining cases where 2Q−S² is a square including 0, and 3 otherwise. In the 2 case use the difference of the two entries, whose square is 2Q−S². In the 3 case translate by S/3 and work in the trace-zero plane. The square sum there is a nondegenerate binary quadratic form, since p≠2,3; every value is represented (a split product or a quadratic norm, including zero). In the latter two cases a zero entry would contradict minimality. This replaces the inner shortest-path search in the named-sparsity replay with a discriminant. Every cluster has p m≥5 slots, so zeros are available as well as a nonzero move in any heterogeneous cluster. The spare at residue zero is treated separately and costs one move.

## Census and signed multiplier

The exact all-support elimination gives ten inventories with eight occupied residues including the spare, and ten with nine; at each size the mark g ranges once through F_11^*. The syndrome and lift test of the named-origin proof gives minimum moves as follows (g sorted 1 through 10):
```
8 sites, depth 1:   7 7 8 8 8 8 8 8 8 8
8 sites, depth ≥2:  9 7 9 9 9 8 9 9 9 8
9 sites, depth 1:   9 9 9 9 9 9 9 9 9 9
9 sites, depth ≥2: 10 10 10 10 10 10 9 10 10 10
```
The residue of the integer root sum divided by 11^(11e) is −g mod 11: on the top coefficient layer the wild contrast is g(z−z^11), as is also seen by reducing the p-packets modulo p and extracting their first z^p coefficient. Therefore absolute root mass is at least min(g,11−g)·11^(11e). The table gives the lower bounds on the frontier. For upper bounds use g=1 at e=1, g=2 for e≥2 with seven moves, and g=10 for e≥2 with eight moves. Do not dilate after the digit optimization, because multiplying or reflecting the integers can change their canonical digits.

## Same-sign attainment without changing the moves

For all 20 residue supports U, including the zero spare, four sums of (u,u²) fill F_11². At eight sites the successive sizes are 8,36,94,121, at nine they are 9,45,110,121. Repetitions are allowed; the replay checks every support. Also U+U=F_11 because |U|>11/2.

Set p=11 and start with the lift realizing the chosen sparse chart. Let the desired normalized root sum be N=c·p^(e(p−1)), where c is the signed least representative of −g, c≠0. Replace each normalized root by a representative mod B with the sign of c and magnitude in [1,B]. The deficit to N, measured in units of B with the same sign, is a nonnegative integer k. In all cases below k≥p²−89=32. Modify only by signed multiples of B. Because p² divides B, the second-digit positions do not move.

- For e≥2 use B=p^(e(p−2)). The normalized powers from 3 upward stay fixed at their required precision. The second power asks for a single residue Σu_i t_i modulo p, where t_i are nonnegative increments summing to k (the common sign is absorbed in the target). Reserve two increments and allocate the others arbitrarily. The two-sum property supplies any remaining residue.
- For e=1 use B=p^(p−3). Starting at the signed representatives, power 2 requires Σv_i t_i mod p² and power 3 requires Σv_i² t_i mod p, with v_i the signed representatives themselves. Powers 4 upward keep their required precision. Reserve two p-bundles of increments. Spend k−2p≥10 ordinary increments: all but four can go at a fixed slot, and the four-sum property of (u,u²) supplies any remaining pair mod p. Assign the two bundles first at a fixed reference. Moving each entire bundle changes the second-power register by p times a residue difference, without changing either low register. U+U fills the remaining high digit.

These steps enforce the exact desired first sum, keep all higher required moment congruences and the degree-p elementary sum modulo p, and preserve the normalized second digits; Newton's identities for j<p finish the verification. The sign choice of representatives and increments proves attainment of the lower bound as total absolute mass too.

## Archive transfers

[Pollock's five-target moment fibers](https://github.com/eliottcassidy2000/math/blob/cdb5875f98a429e9726155470070e12c37f3079b/05-knowledge/results/cauchy_pollock_five_consecutive_two_moment_fibers_20261211.md) join pair and triple lists on two moments; here the same two moments have an exact finite-field conic decoder. [The 89-row Zeckendorf prefix trie](https://github.com/eliottcassidy2000/math/blob/cdb5875f98a429e9726155470070e12c37f3079b/05-knowledge/results/shannon_zeckendorf_89_prefix_tournament_smith_and_runner_intervals_20261212.md) separates genuine changes of label from those that preserve a retained prefix; here the entire mass improvement takes place above a frozen two-digit prefix. [Mondrian prescribed valuations](https://github.com/eliottcassidy2000/math/blob/3dd232bb893c9023e99db6f252c5bb3a2e96f1ca/research/mondrian-bezout-frontier-prescribed-prime-valuations.md) distinguish least measurement cost from independently minimizing local signatures; here seven moves and least mass cease to attain simultaneously immediately after the first depth.

## Replay of both orbits and four-sum coverage

```js

const p=11, mod=x=>(x%p+p)%p;
function pow(u,j){let n=1;for(;j-->0;)n=n*u%p;return n;}
const inventories=[];const H=Array.from({length:9},()=>[0,0]);
for(let mask=1;mask<1024;mask++){
  const U=Array.from({length:10},(_,i)=>i+1).filter(i=>mask>>(i-1)&1), L=U.length;
  if(L>8)continue;
  const A=Array.from({length:9},(_,k)=>[...U.map(u=>(k+2)*pow(u,k+1)%p),...U.map(u=>mod(-pow(u,k+2)))]);
  for(let i=0;i<L;i++){
    const j=A.findIndex((r,k)=>k>=i&&r[i]);
    if(j<0)throw Error("Vandermonde");
    [A[i],A[j]]=[A[j],A[i]];
    const z=pow(A[i][i],p-2);A[i]=A[i].map(v=>v*z%p);
    for(let t=0;t<A.length;t++)if(t!==i&&A[t][i]){
      const w=A[t][i]; A[t]=A[t].map((v,k)=>mod(v-w*A[i][k]));
    }
  }
  const m=[];
  const dot=r=>mod(m.reduce((s,x,i)=>s+x*r[L+i],0));
  function rec(j,B){
    if(j<L){
      for(let x=1;B+x+L-j-1<=8;x++){m[j]=x;rec(j+1,B+x);}
      return;
    }
    const t=mod(m.reduce((z,x,i)=>z+x*U[i],0));
    if(!t||A.slice(L).some(dot))return;
    H[B][0]++;if(B===8)inventories.push({g:t,base:[3,...Array.from({length:10},(_,i)=>m[U.indexOf(i+1)]??0)]});
    if(!mod(t+A.slice(0,L).reduce((z,r)=>z+dot(r),0)))H[B][1]++;
  }
  rec(0,0);
}
if(H.some(([x,y],i)=>x!==(i===8?20:0)||y))throw Error("lower ledger");


function originCosts(base){
 const p=11,M=x=>(x%p+p)%p, I=[0], ell=Array(p).fill(0);
 const pow=(x,k,n=p)=>{let a=1;while(k-->0)a=a*x%n;return a};
 for(let x=1;x<p;x++)I[x]=pow(x,p-2);
 for(let x=1;x<p;x++)for(let j=1;j<p;j++)ell[x]=M(ell[x]+pow(x,j)*I[j]);
 const orig=base, H=orig.flatMap((v,u)=>v===0?[u]:[]);
 const G=a=>a?M(a*orig.reduce((z,m,u)=>z+m*ell[u*I[a]%p],0)):0;
 const charge=G(H[0]), out=[];
 for(let a=0;a<1;a++){
   const U=[], h=[];
   for(let u=1;u<p;u++){const m=orig[M(a+u)];if(m)U.push({u,m});else h.push(u);}
   const W=U.reduce((z,r)=>z+r.m,0), g=M(U.reduce((z,r)=>z+r.u*r.m,0));
   const S0=M(G(a)-charge), d=U.length;
   const R=Array.from({length:d},(_,i)=>U.map(({u})=>(i+2)*pow(u,i+1)%p).concat(M(-U.reduce((s,{u,m})=>s+m*pow(u,i+2),0))));
   for(let j=0;j<d;j++){const k=R.findIndex((r,i)=>i>=j&&r[j]);if(k<0)throw Error('rank');
     [R[k],R[j]]=[R[j],R[k]];R[j]=R[j].map(x=>x*I[R[j][j]]%p);
     for(let i=0;i<d;i++)if(i!==j){const q=R[i][j];R[i]=R[i].map((x,k)=>M(x-q*R[j][k]));}
   }
   U.forEach((r,i)=>r.S=R[i][d]);
   for(let j=1;j<p;j++)if(M(U.reduce((z,{u,m,S})=>z+m*pow(u,j)+j*S*pow(u,j-1),0)+(j===1?S0:0)))throw Error('second digit');
   if(!g)throw Error('top');
   let A=[1];for(const u of U.map(r=>r.u).concat(S0?[0]:[])){A.push(0);for(let i=A.length-1;i>=0;i--)A[i]=M((A[i-1]??0)-u*A[i]);}
   const target=[], depths=[1,2];let mandatory=U.filter(r=>r.S).length+Number(!!S0);
   for(const e of depths){
     const J=e===1?p-2:p-1,D=J+1-A.length, R=Array(J+1).fill(0), modulus=p**3;
     for(let j=1;j<=J;j++){
       const v=(pow(p*S0,j,modulus)+U.reduce((z,{u,m,S})=>z+(p*m-1)*pow(u,j,modulus)+pow(u+p*S,j,modulus),0))%modulus;
       if(v%p**2)throw Error('premature');R[j]=v/p**2;
     }
     const rhs=Array.from({length:D},(_,h)=>M(-A.reduce((z,c,i)=>z+c*I[i+h+1]*R[i+h+1],0)));
     let bank=new Map([['0,'.repeat(D).slice(0,-1),{v:Array(D).fill(0),w:!!S0?1:0, Q:[]}]]);
     for(const {u,m,S} of U){
       const col=rhs.map((_,h)=>M(I[2]*pow(u,h)*A.reduce((z,b,k)=>k?z+k*b*pow(u,k-1):z,0)));
       const dist=Array.from({length:p*p},(_,i)=>{let x=Math.floor(i/p),q=i%p,z=M(2*q-x*x);return !x&&!q?0:q===x*x%p?1:Array.from({length:p},(_,j)=>j*j%p).includes(z)?2:3;});
       const B=new Map();for(const {v,w,Q} of bank.values())for(let q=0;q<p;q++)if(dist[S*p+q]<p*m){
         const y=v.map((val,i)=>M(val+(q-S*S)*col[i])),k=y.join(','),weight=w+dist[S*p+q];
         if(weight<(B.get(k)?.w??Infinity))B.set(k,{v:y,w:weight,Q:[...Q,q]});
       }bank=B;
     }
     const best=bank.get(rhs.join(','));if(!best)throw Error('DP');
     const hetero=best.Q.reduce((z,q,i)=>z+Number(q!==0||U[i].S!==0),0);
     if(d+Number(!!S0)+hetero<J)throw Error('not enough named pairs');
     target.push(best.w);
   }
   out.push({a,W,spare:+!!S0,mandatory,cost:target});
 }return out.sort((a,b)=>a.a-b.a);
}

const Y=inventories.map(({g,base})=>{
 const U=base.flatMap((v,i)=>v?[i]:[]), a=originCosts(base)[0];
 let P=new Set([0]), sizes=[];
 for(let d=1;d<=4;d++){
   P=new Set([...P].flatMap(k=>U.map(u=>11*mod(Math.floor(k/11)+u)+mod(k%11+u*u))));
   sizes.push(P.size);
 }
 if(sizes.join()!==(U.length===8?"8,36,94,121":"9,45,110,121"))throw Error(sizes);
 return [U.length,g,a.cost];
}).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
const expected=["7788888888","9799989998","9999999999","10,10,10,10,10,10,9,10,10,10"];
if(Y.length!==20||[0,1].some(d=>Y.slice(0,10).map(x=>x[2][d]).join("")!==expected[d])||
   Y.slice(10).map(x=>x[2][0]).join("")!==expected[2]||
   Y.slice(10).map(x=>x[2][1]).join(",")!==expected[3])throw Error(JSON.stringify(Y));
console.log(Y);
```
