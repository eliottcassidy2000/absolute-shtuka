# Exactly three caps break both operations on the smallest donor chart

The [sharp order and arc floors](https://github.com/eliottcassidy2000/abstract-structures/blob/ab918d8dbb3548f8840c2a41ccf8a80aeeb3d5cd/concepts/shared-height/donor-mass-simultaneous-meet-join-minimum-period-two.md) for a simple strong period-two donor chart at span L=B are B+4 vertices and 3B+4 arcs. At those two floors the graph is **unique up to relabeling**. Across its marked fractional phases, exactly three integer caps break both meet and join:

| Fractional phase digits (left,right) | Cap | Number of accepted lifts |
|---|---:|---:|
| (0,1) | B²+B+1 | 8 |
| (1,0) | 2B²+3B−1 | 2^(B+1)+2 |
| (1,0) | 3B²+2B−2 | 2^(B+1)+7 |

For B=3 the complete list is **13, 26, 31**, at seven vertices and thirteen arcs. The result is at those *two* structural minima and span B; it does not minimize across larger charts or use the original Lean coefficient gate.

## Uniqueness of the arc-minimal chart

A meet failure needs two different negative-weight carries, by comparing accepted lifts with their rejected meet. The sharp order proof forces them onto a size-three shore a,b,p; the opposite shore has B+1 vertices. The two negative vertices a,b each have all B+1 opposite in-neighbors and exactly one outgoing arc. Equality in the arc count forces p to have indegree one and every right vertex to have indegree one. Thus a,b point to different right vertices r_a,r_b and p points to all other right vertices. Every right vertex already points to a,b; exactly one also points to p. It must be r_a or r_b: otherwise p and its only predecessor cannot be reached from a or b. Swapping a and b if necessary makes it r_b. This is the exhibited chart, with no remaining choices except labels.

The weights of a,b are −1, that of p is W=B²−B−1, ordinary right weights are V=2B−1, and r_b has weight 3B−1. Denote the sum on the right by Z=2B²+2B−1. All carries are binary. In a rejected meet with two accepted supersets, the two difference supports must each contain a negative carry. In this chart that means they consist **only** of a and b, respectively: a positive weight already exceeds one. Therefore the cap is exactly one below the meet's mass.

## The three possibilities

**Phase (0,1).** Each right carry requires every adjacent left carry. A meet without a,b cannot contain any right carries. Thus its only choices are empty or {p}. The baseline is Q=2B+3. At cap Q−1 no lift using a positive-weight carry passes, so joins cannot fail. At cap Q+W−1, lifts {p,a} and {p,b} pass and their meet fails. For a join witness take {p,a} and {r_a,a,b}; both pass, but their union costs more. Accepted lifts consist of five without p (the four subsets of a,b and {r_a,a,b}) plus three with p (at least one of a,b, no right carry).

**Phase (1,0).** Each left carry requires every adjacent right carry, so the meet before adding a or b must contain the entire right shore. Its only choice is whether to contain p. The baseline is B+1. With C=(B+1)+Z−1, the two meet-failing caps are C and C+W. At C, split the right shore into two proper subsets and take no left carries: both pass but their join fails. At C+W, combine the lift containing p and all right vertices except r_a with the singleton lift {r_a}; their union fails. At C, all proper right subsets with no left carry pass, as do the full right shore with any nonempty subset of a,b. At C+W, all p-free lifts pass, along with four p-containing lifts (one missing r_a, and three using the full shore plus at least one of a,b).

**Other phases.** The two equal digit words 00 and 11 force uniform carries by strong connectivity. If one digit is at least two, its shore is pinned to carry zero at span B. A zero-digit left shore leaves only one positive-weight vertex available, which precludes join failure; a zero-digit right shore has only positive weights, precluding meet failure. All other words pin both shores. This exhausts the cases.

## Exact replay

```js
function chart(B){
 const n=B+4,E=[[1,3],[2,4],[4,0]];
 for(let j=3;j<n;j++){E.push([j,1],[j,2]);if(j>=5)E.push([0,j]);}
 return [n,E];
}
function census(B){
 const [n,E]=chart(B),T=B*E.length,ans=[];
 for(let d=0;d<B;d++)for(let f=0;f<B;f++)if(d!==B-1||f!==B-1){
  const W=new Int32Array(1<<n).fill(-1),G=[];
  for(let h=0;h<W.length;h++){
   const L=E.map(([i,j])=>(i<3?d:f)+B*(h>>i&1)-(h>>j&1));
   if(L.every(x=>x>=0&&x<=B)){W[h]=L.reduce((s,x)=>s+x,0);G.push(h);}
  }
  const M=new Int32Array(T+2),J=new Int32Array(T+2);
  for(let i=0;i<G.length;i++)for(let j=0;j<i;j++){
   const A=G[i],B=G[j],base=Math.max(W[A],W[B]),u=W[A&B],v=W[A|B];
   if(u>base){M[base]++;M[u]--;}
   if(v>base){J[base]++;J[v]--;}
  }
  const caps=[];let m=0,j=0;for(let c=0;c<=T;c++){m+=M[c];j+=J[c];if(m&&j)caps.push(c);}
  if(caps.length)ans.push([d,f,caps]);
 }
 return ans;
}
for(let B=3;B<=8;B++){
 const expected=[[0,1,[B*B+B+1]],[1,0,[2*B*B+3*B-1,3*B*B+2*B-2]]];
 if(JSON.stringify(census(B))!==JSON.stringify(expected))throw Error(B);
}
```
