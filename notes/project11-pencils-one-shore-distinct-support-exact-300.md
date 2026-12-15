# Strict one-shore pencil coding: 288 with repeated supports, 300 with distinct supports

[Independent 192-digit ternary chart](https://github.com/eliottcassidy2000/absolute-shtuka/commit/669d99277cb9a807860dcfa8abfe08de6075f9f0) · [288 with pairs allowed anywhere on either named bank](https://github.com/eliottcassidy2000/absolute-shtuka/commit/0ca470c0709c62f38bc155d6c75a5c002907e963). We impose a different, stricter routing rule: choose the **left** bank once; each coded read mixes digits from different meetings on one left graph line. The observer cannot route among two left graph lines via a common right neighbor. Coefficients may be ±1. This is about recovering the fixed chart's report, not imposing the incidence itself.

There are twelve left graphs with three graph–graph meetings and fifteen with four, so they give disjoint groups of six or eight free scalar digits. Those degree counts can be recovered from the [labeled incidence replay](https://github.com/eliottcassidy2000/math/commit/21dd96648d78e2d2e9a63cea0b2dda93d99fadc0).

## Reusing a support with a different sign is enough for 288

At one graph with d=3 or 4 meetings, name their two digits a_i,b_i with cyclic integer indices. Pair a_i with b_(i+1), reading both their sum and difference. Add the d cross-links from b_(i+1) to a_(i+2), each read as a difference. Every read pairs **different meetings**. There are 3d distinct linear reads, although the sum and difference use the same two positions.

After removing any two replies, every intact sum/difference pair forces both digits to zero in the remaining kernel. There is at least one intact pair. If the erasures hit different pairs, all cyclic cross-links survive; a surviving equation in each affected pair propagates zero from the intact one. If both erasures hit the same pair, both its outer links survive, so each endpoint is attached to an intact pair. If only one internal reply is erased and one cross-link erased, the affected pair still has a surviving cross-link and a surviving internal equation. If both lost replies are cross-links all pairs are intact. Thus the code has distance three. The coordinate-incidence lower bound gives 3d, so the total exactly 288 remains attainable without right-bank routing.

## If each pair of digit addresses may be used only once, the exact price is 300

At a three-meeting graph the allowed support graph is K_(2,2,2). Nine scalar queries would force a cubic simple graph on six vertices: each input needs at least three incident reads. There are eight such graphs in the allowed host. For each and each of its 512 signings, a full-support ternary input can agree with all but at most two signed comparisons. The exact check views its signs as a cut and enumerates only 32 cuts up to complementation. Therefore nine are impossible. The replay exhibits ten distinct supports with cut distance at least three for every proper nonempty support and full-support signed distance at least three. At each four-meeting graph a signed cube in K_(2,2,2,2) attains twelve; it uses opposite cube vertices for the two components of each meeting. The sum is 12·10+15·12=300. Neither the 300 lower bound nor the routing restriction applies when right-bank transit is allowed.

## Local replay

The output sign c in (i,j,c) means read x_i+c x_j. For the upper bound the code verifies every cut and every full-support sign pattern; for the lower bound only full-support inputs are needed. The support graph is unweighted and simple in the second model.
```js
function local(d){
 const n=2*d,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((i>>1)!==(j>>1))E.push([i,j]);
 const pop=x=>{let c=0;for(;x;x&=x-1)c++;return c;};
 function test(edge){
   let C=[];
   for(let a=0;a<(1<<(n-1));a++){
    let c=0;edge.forEach(([i,j],b)=>c|=((a>>i^a>>j)&1)<<b);C.push(c);
   }
   if(C.slice(1).some(x=>pop(x)<3))return null;
   for(let s=0;s<1<<edge.length;s++)if(C.every(a=>pop(a^s)>=3))return edge.map(([i,j],k)=>[i,j,((s>>k)&1)?1:-1]);
   return null;
 }
 const rejectToNine=()=>{
 let count=0;
 for(let m=0;m<1<<E.length;m++)if(pop(m)===9){
  const G=E.filter((_,i)=>m>>i&1);
  if(Array.from({length:6},(_,i)=>G.filter(e=>e.includes(i)).length).some(t=>t!==3))continue;
  count++;
  const C=Array.from({length:32},(_,a)=>G.reduce((z,[i,j],k)=>z|(((a>>i^a>>j)&1)<<k),0));
  for(let s=0;s<512;s++)if(C.every(x=>pop(x^s)>=3))throw Error([G,s]);
 }
 if(count!==8)throw Error(count);return count;
};
 if(d===3){const rejected=rejectToNine();for(let m=0;m<1<<E.length;m++)if(pop(m)===10){const x=test(E.filter((_,i)=>m>>i&1));if(x)return {d,rejected,x};}}
 if(d===4){const lab=[0,2,4,6,7,5,3,1];let cube=[];for(let i=0;i<8;i++)for(const k of [1,2,4])if(!(i&k))cube.push([lab[i],lab[i+k]]);return {d,x:test(cube)};}
}
console.log(local(3),local(4));
```
