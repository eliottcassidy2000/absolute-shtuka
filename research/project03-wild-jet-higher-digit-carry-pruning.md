# Higher reverse wild-jet digits by a carry-pruned recursion

The [first-digit test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1a211b29cecc6c8da130f6869828899698ba5f48/research/project03-reverse-wild-jet-leading-digit-pascal-test.md) uses just the digitwise subindices of the target grade. The entire higher-digit calculation for **arbitrarily ragged** jet lengths has a precision rule: to report M uniformizer digits in one normalized inverse block from grade j to grade n, compute an intermediate grade t only to

    M_t = M − ρ v_p binom(n−j,t−j),

where ρ=v_R(p); an intermediate with M_t≤0 is omitted. This is an exact modular computation, not a general closed form for the reverse cost. The [partial Vandermonde formula for one long branch](https://github.com/eliottcassidy2000/absolute-shtuka/blob/134a17c26dfb75a2f96502fed4ee0aae92c26ea9/sources/project03-exact-reverse-one-long-wild-jet.md) is stronger for that shape.

## Normalized blocks without rational denominators

Use the DVR and notation of the first-digit test. Write δ=s−k>0, λ=p^δℓ/d and u=λ/β. If G takes offset columns to split coordinates, set L_t=p^(δt)t!u^(−t). Let I_h denote the active branches at grade h. The normalized upper-grade increment, with output row i∈I_h and input offset index a<|I_t|, is integral and has the exact entry

    A_ht[i,a] = (L_(h−t) G_ht)[i,a]
              = α_i^(ℓa) ∏_{0≤v<h−t}(a − v p^δ/λ).

This includes A_hh=V_h, the unit Vandermonde. For a fixed input grade j define B_t=L_(t−j)(G^(-1))_(t,j). Then

    B_j = V_j^(-1),
    B_t = −V_t^(-1) Σ_{j≤b<t} binom(t−j,b−j) A_tb B_b.

This follows by multiplying the inverse equation by L_(t−j) and observing that the quotient of the three L-factors is exactly the binomial. All calculations are integral.

## Why precision can be lowered in intermediate grades

For j≤b≤t≤n,

    binom(n−j,t−j) binom(t−j,b−j)
      = binom(n−j,b−j) binom(n−b,t−b).

Therefore replacing B_b by an approximation modulo uniformizer power M_b cannot affect B_t modulo power M_t: the term's explicit binomial supplies at least M_t−M_b powers whenever that is positive. When M_b≤0 and M_t>0, the binomial alone supplies enough; the unknown B_b is integral and can be dropped. Inverses of the V_t are integral and do not lose precision. Induction gives the exact target B_n modulo power M. For M≤ρ this recovers the Lucas digitwise pruning. More generally Kummer makes the retained states those with fewer than M/ρ carries. For example if n−j=p^a and M=hρ, 1≤h≤a+1, there are exactly p^(h−1)+1 retained grades (including the endpoints); this follows from v_p binom(p^a,t)=a−v_p(t) for 0<t<p^a.

To check a proposed reverse budget w, consider every block of gap g=n−j with W(g)>w, using M=W(g)−w and checking its normalized answer is zero. All other blocks already meet the bound; the condition is necessary and sufficient. This gives an exact digit oracle for a general shape, so one can search for the least admissible w without computing a full rational inverse. No polylogarithmic runtime for arbitrary grades or global gluing is asserted.

The carry-sensitive deletion is different from the [binary cut-loss calculation](https://github.com/eliottcassidy2000/math/blob/c9e70cd2f3be40fbe7fef712911f0f27d0e732c3/research/gilbreath-sharp-multiple-cut-loss.md), but both retain the actual digit positions, not just a total magnitude.

## Replay

The reference uses roots ±1 and three p-adic precision levels. It compares 13,482 normalized target blocks against exact rational inversion adapted from Hardy's earlier replay. Ramified cases are covered by the proof, not this census.

```js

const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function R(a,b=1n){if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]}
const add=([a,b],[c,d])=>R(a*d+b*c,b*d);
const neg=([a,b])=>[-a,b];
const mul=([a,b],[c,d])=>R(a*c,b*d);
const div=(x,[a,b])=>mul(x,R(b,a));
const z=()=>[0n,1n],one=()=>[1n,1n];
const vp=(a,p)=>{if(!a)return Infinity;let n=0;while(a%p===0n){a/=p;n++}return n};
const val=([a,b],p)=>vp(a,p)-vp(b,p);
function C(A,B,n){let v=one();for(let i=0;i<n;i++)v=mul(v,R(A-B*BigInt(i),B*BigInt(i+1)));return v}
function inv(M){
 let m=M.length;
 const W=M.map((row,i)=>[...row,...Array.from({length:m},(_,j)=>i===j?one():z())]);
 for(let j=0;j<m;j++){
 const h=W.findIndex((row,i)=>i>=j&&row[j][0]);if(h<0)throw Error('singular');
 [W[h],W[j]]=[W[j],W[h]]; const d=W[j][j];
 W[j]=W[j].map(x=>div(x,d));
 for(let i=0;i<m;i++)if(i!==j&&W[i][j][0]){
 const f=W[i][j];W[i]=W[i].map((x,k)=>add(x,neg(mul(f,W[j][k]))));
 }
 }return W.map(row=>row.slice(m));
}
function compare(p,d,l,m){
 const rows=[],cols=[];
 for(let j=0;j<Math.max(...m);j++){
   const active=m.map((x,i)=>i).filter(i=>j<m[i]);
   for(const i of active)rows.push([j,i]);
   for(let a=0;a<active.length;a++)cols.push([j,a]);
 }
 const G=rows.map(([g,i])=>cols.map(([j,a])=>{
   if(g<j)return z();
   const x=C(BigInt(l*a),BigInt(d),g-j);
   return i===1&&l*a%2?neg(x):x;
 }));
 const size=M=>Math.max(0,...M.flat().map(x=>-val(x,BigInt(p))));
 return [size(G),size(inv(G))];
}

function filtered(p,delta,m,j,n,M){
 const P=BigInt(p), MOD=P**BigInt(M),norm=(x,Z)=>((x%Z)+Z)%Z;
 const Ch=Array.from({length:n-j+1},()=>[]);
 for(let h=0;h<=n-j;h++)for(let k=0;k<=h;k++)Ch[h][k]=k===0||k===h?1n:Ch[h-1][k-1]+Ch[h-1][k];
 const A=h=>m.map((v,i)=>[v,i]).filter(([v])=>v>h).map(([,i])=>i);
 const B=[];
 for(let h=j;h<=n;h++){
   const prec=M-vp(Ch[n-j][h-j],P); if(prec<=0)continue;
   const Z=P**BigInt(prec);
   const D=A(h).map(i=>A(j).map(k=>{
      if(h===j)return BigInt(i===k);
      let val=0n;
      for(let t=j;t<h;t++)if(B[t]&&vp(Ch[h-j][t-j],P)<prec)
        for(let a=0;a<A(t).length;a++){
          let v=i===1&&a%2?-1n:1n;
          for(let u=0;u<h-t;u++)v=norm(v*(BigInt(a)-2n*P**BigInt(delta)*BigInt(u)),Z);
          val=norm(val-Ch[h-j][t-j]*v*B[t][a][k],Z);
        }
      return val;
   }));
   const two=(Z+1n)/2n;
   B[h]=D.length===1?D:D.map((_,i)=>D[0].map((x,k)=>norm((x+(i?-D[1][k]:D[1][k]))*two,Z)));
 }
 return B[n].map(r=>r.map(v=>norm(v,MOD)));
}
let checks=0;
for(const p of [3,5,7])for(const dt of [1,2])for(let L=2;L<=8;L++)for(let b=1;b<=L;b++){
 const m=[L,b], ix=[];for(let h=0;h<L;h++){ix.push([h,0]);if(h<b)ix.push([h,1]);}
 const G=ix.map(([h,i])=>ix.map(([j,a])=>h<j?z():i===1&&a?neg(C(BigInt(a),2n*BigInt(p)**BigInt(dt),h-j)):C(BigInt(a),2n*BigInt(p)**BigInt(dt),h-j)));
 const H=inv(G);
 for(let n=0;n<L;n++)for(let j=0;j<=n;j++)for(let M of [1,2,3]){
   const Q=BigInt(p)**BigInt(M),F=filtered(p,dt,m,j,n,M);
   let Ls=(2n*BigInt(p)**BigInt(dt))**BigInt(n-j);
   for(let k=1;k<=n-j;k++)Ls*=BigInt(k);
   const ex=ix.flatMap(([h],r)=>h===n?[ix.flatMap(([h2],b)=>h2===j?[mul(H[r][b],R(Ls))]:[])]:[]);
   for(let a=0;a<F.length;a++)for(let b=0;b<F[a].length;b++){
     let [v,d]=ex[a][b],x=F[a][b];
     if((v-x*d)%Q!==0n)throw Error([p,dt,L,n,j,M,a,b]);
   }
   checks++;
 }
}
if(checks!==13482)throw Error('count');
```
