# Exact all-degree ranks of the dyadic wild-jet discrepancy

The [first 2-adic layer](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7dcac50e1d73c397aa6bab4b01ff2fa0137eba05/research/project03-first-2adic-wild-layer-dyadic-iterate-rank.md) identifies its dyadic powers modulo two with substitution by Z+Z^Q minus identity, for Q=2^K and K a power of two. Its first approximate invariant gives the initial rank window. **Exact orbit norms give every subsequent pivot as well.** In fact the calculation works over any field of characteristic p when Q>1 is a power of p.

For g(Z)=Z+Z^Q write Δ(P)=P(g(Z))−P(Z), truncated through degree N. For k≥0 set q_k=Q^(p^k) and X_k=N+1−q_k. Then

    rank Δ = Σ_(k≥0, q_k≤N) [ floor(X_k/p^k)−floor(X_k/p^(k+1)) ].

In particular in the first exceptional wild layer this gives the rank of the K-th power for every dyadic K and every truncation, not only up to Q²+1. For K=1, at N=5,17,32,257 the ranks are 3,12,25,222 respectively. It is still a mod-2 computation, not the full integral Smith list.

## Orbit products give a complete triangular pivot basis

Iterating the additive polynomial g is applying 1+F, with F the Q-power Frobenius. In characteristic p one has (1+F)^(p^k)=1+F^(p^k), so

    g^(p^k)(Z) = Z + Z^q_k,

where the superscript on g denotes composition. Define the finite orbit product

    P_k(Z) = ∏_(i=0)^(p^k−1) g^i(Z).

Its leading term is Z^(p^k). Shifting the entire product by one step telescopes *exactly*:

    P_k(g(Z)) = P_k(Z) · [g^(p^k)(Z)/Z]
              = P_k(Z) · (1+ Z^(q_k−1)).

Now label each positive degree n by k=v_p(n). Use the basis vector P_k^(n/p^k), with leading term Z^n, and also the constant 1. These form one triangular basis through every truncation. The leading term of its image under Δ is a nonzero multiple of Z^(n+q_k−1), because n/p^k is a unit in the coefficient field. Such an image vanishes precisely when that pivot exceeds N. Pivot degrees for different k cannot coincide: after adding one the degree is n+q_k, of p-adic valuation k since v_p(q_k)>k. Within a fixed k the pivot degree is strictly increasing with n. All surviving images are therefore independent, and counting their labels gives the formula.

The older quadratic near-invariant is exactly P_1 when p=2: Z·g(Z)=Z²+Z^(Q+1). The new products retain every higher valuation band. For fixed p,Q the nullity is Θ(N/log_Q N). Indeed if h is the largest k with q_k≤N, all degrees divisible by p^(h+1) are missing, giving the lower bound since p^(h+1) is comparable to log_Q N. For the upper bound add the tail deficits from the earlier classes. Class k loses at most (q_k−1)/p^k+1 possible pivots, and the sum for k<h is O(h N^(1/p)); the h-th class and the missing higher classes cost O(N/p^h). Constants and integer rounding do not affect the order.

The proof uses the actual orbit products rather than treating Jordan ranks at dyadic powers as enough to reconstruct arbitrary non-dyadic powers. It also does not identify marked integral lifts of the mod-p basis.

## Replay

Compares the count against direct finite-field elimination in 680 truncations over p=2,3,5,7.

```js
console.log((()=>{
function formula(p,Q,N){
 let r=0;for(let t=1,q=Q;q<=N;t*=p,q=q**p){
  const m=N+1-q;r+=Math.floor(m/t)-Math.floor(m/(p*t));
 }return r;
}
function check(p,Q,N){
 const powers=Array.from({length:N+1},()=>new Uint8Array(N+1));powers[0][0]=1;
 for(let j=1;j<=N;j++)for(let i=j;i<=N;i++)powers[j][i]=(powers[j-1][i-1]+(i>=Q?powers[j-1][i-Q]:0))%p;
 const rows=[];
 for(let j=1;j<=N;j++){
  const x=powers[j];x[j]=(x[j]+p-1)%p;
  for(let i=j;i<=N;i++)if(x[i]){
   if(!rows[i]){
    let a=1;while((a*x[i])%p!==1)a++;
    for(let k=i;k<=N;k++)x[k]=x[k]*a%p;
    rows[i]=x;break
   }
   const c=x[i];for(let k=i;k<=N;k++)x[k]=(x[k]+p*p-c*rows[i][k])%p;
  }
 }
 return rows.filter(Boolean).length;
}
let checked=0;
for(const p of [2,3,5,7])for(const Q of [p,p*p]){
 for(const N of [...Array.from({length:80},(_,i)=>i+1),128,192,257,320,513]){
  if(check(p,Q,N)!==formula(p,Q,N))throw Error([p,Q,N]);checked++;
 }
}
return {checked,examples:[5,17,32,257,1024].map(n=>[n,formula(2,2,n),formula(2,4,n),formula(2,16,n)])};
})())
```
