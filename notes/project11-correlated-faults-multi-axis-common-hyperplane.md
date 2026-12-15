# Correlated Ferrers faults with several affine collision axes

The [one-axis correlated fault result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/af2102f57254cfca513c98e6326caa211d0fc5ff/sources/heraclitus-correlated-ferrers-faults-reed-solomon-agreement-20261215.md) uses a graph of heavy sites to show why treating rows independently fails. With several affine collision axes the geometry is a common **hyperplane normal**, not just a common scalar root polynomial. There is an exact formula for completely arbitrary nonnegative site weights.

Work over a DVR with residue field F_q and uniformizer π. Take one x-site per residue, and y_i=π^a times a lift of every residue independently for i=1,…,m, all at the same a≥0. Take precision a+1 and primitive coefficient vectors for the bank P(x)+Σ c_i y_i, deg P≤d<q, with all c_i independent of x. Write w(x,y) for the site weights indexed by the residue y of the scaled lift. Let W be their total, V_d the sum of the d heaviest row weights, and define
```
B = max over c ∈ F_q^m nonzero and g ∈ F_q[x], deg g ≤ d
       of Σ_x Σ_{y : c·y = g(x)} w(x,y).
```
Then the minimum weighted visible support is exactly W−max(V_d,B).

## Proof

If all c_i are nonunits, the auxiliary term vanishes at the requested precision. Primitivity makes P primitive, so only the at most d roots of its reduction can lose any data. The heaviest d whole rows can be made invisible by a product of linear factors through their chosen lifts (set every c_i=0).

If some c_i is a unit but P is not coefficientwise divisible by π^a, a unit Vandermonde on any d+1 row lifts shows that at most d row values P(x) can be divisible by π^a. Only those rows can lose sites, so the loss is at most V_d.

In the remaining case divide by π^a and reduce. The invisible sites form one affine hyperplane per row, sharing the nonzero normal c, with intercept g of degree at most d. Conversely every such family lifts with primitive coefficients (lift c and set P=−π^a·lift(g)). This gives B exactly, with no product-weight assumption.

## Moment-curve marks give an explicit and sharp gap

Set weight one everywhere and add a bonus M≥0 at a single site in each row, the site marked by F(x)=(x^(d+1),…,x^(d+m)). If d+m≤q, for any nonzero c the bonus agreement is at most d+m (a nonzero polynomial with degree between d+1 and d+m). This is sharp: split the monic product of any d+m distinct linear factors into its terms of degree above d (the vector c) and the remainder (−g). Thus the minimum support is
```
min{ (q−d)(q^m+M), q(q^m−q^(m−1))+(q−d−m)M }.
```
A rowwise hyperplane optimizer discards the bonus in every row, giving only q(q^m−q^(m−1)). Whenever d+m<q, the gap grows without bound. For q=5, d=1, m=2, M=2, the true distance is 104 versus the rowwise 100. This is a common-normal Reed–Solomon agreement test, not a geometric shtuka or a way to recover missing arithmetic frames. Unlike the [integral digit losses](https://github.com/eliottcassidy2000/abstract-structures/blob/65c255f4fa6b64179781b50517c71562dc272247/abstract-concepts/raw-derivative-collision-and-usable-digits.md), the obstruction persists after enough digits are supplied; it is the inconsistent choice of a mark, not a Smith denominator.

## Replay

Enumerated every primitive vector modulo p^(a+1) in 42 small arbitrary-weight tests, comparing to the common-normal formula, including two and three auxiliary axes.

```js
function check(){
 let tests=0,seed=13579;const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed>>>16};
 const digs=(x,n,p)=>Array.from({length:n},()=>{const y=x%p;x=(x-y)/p;return y});
 const pow=(x,e,p)=>{let z=1;for(let i=0;i<e;i++)z=z*x%p;return z};
 for(const [p,m,d,a,t] of [[2,2,0,1,9],[3,2,0,2,9],[3,2,1,1,9],[3,3,0,1,9],[5,2,0,1,3],[5,2,1,0,3]]){
  const Q=p**(a+1),s=p**a,Y=p**m,L=m+d+1,site=[];
  for(let x=0;x<p;x++)for(let y=0;y<Y;y++)site.push([...Array.from({length:d+1},(_,j)=>pow(x,j,Q)),...digs(y,m,p).map(v=>s*v)]);
  for(let z=0;z<t;z++){
   const w=site.map(()=>rand()%13),row=Array.from({length:p},(_,x)=>w.slice(x*Y,(x+1)*Y).reduce((a,b)=>a+b,0));
   let predicted=row.slice().sort((a,b)=>b-a).slice(0,d).reduce((a,b)=>a+b,0);
   for(let key=p**(d+1);key<p**L;key++){
    const v=digs(key,L,p);for(let i=0;i<=d;i++)v[i]*=s;let u=0;
    for(let j=0;j<site.length;j++)if(site[j].reduce((z,x,i)=>z+x*v[i],0)%(p*s)===0)u+=w[j];
    predicted=Math.max(predicted,u);
   }
   let best=-1;
   for(let key=0;key<Q**L;key++){
    const v=digs(key,L,Q);if(v.every(x=>x%p===0))continue;
    let u=0;for(let j=0;j<site.length;j++)if(site[j].reduce((z,x,i)=>z+x*v[i],0)%Q===0)u+=w[j];
    best=Math.max(best,u);
   }
   if(predicted!==best)throw Error('weights '+[p,m,d,a,z,predicted,best]);tests++;
  }
 }
 return tests;
}
const got=check();
if(got!==42)throw Error('wrong check count');
console.log(got);
```
