# The fixed-jet deficit at each extension depth in cyclic prime degree

This specializes [Riemann's Smith formula for fixed and descending unit jets](https://github.com/eliottcassidy2000/absolute-shtuka/blob/58d488bb6d6273ce45d4369990faa2440201aa30/research/riemann-wild-fixed-jet-exact-smith-defect-count.md), but also handles extension-ideal depths that are not powers of the base maximal ideal. It quantifies the gap in [Heraclitus's ramified projective observation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1c27c9bf8aac77bd418bfd0f77e4fa871187293c/research/heraclitus-ramified-projective-descent-wild-fixed-jet.md). These are ordinary local valuation-ring statistics, not absolute-shtuka or cross-prime descent.

Let K/F be totally ramified cyclic of degree p with residue characteristic p and residue field size q. Normalize v_K on K, take uniformizer π of K and generator σ, and put t=v_K(σπ−π)−1. Then t≥1: the reduction of σπ/π is multiplicative on the cyclic group (which fixes the residue field), while the residue field unit group has order prime to p.

For extension depth d≥1 let
```
E(d) = #{ j : max(0,d−t) ≤ j < d, p does not divide j }.
```
Exactly q^(−E(d)) of the Galois-fixed **unit** jets in O_K/(π^d) come from O_F. The fixed additive jet count is q^(ceil(d/p)+E(d)). Starting at d≥t the defect is periodic in d mod p, and **need not stabilize on the extension-ideal filtration**. It stabilizes on each phase, including the base-ideal phase. At d=mp the pivots for σ−1 over O_F are exactly
```
s_i = floor((t+i)/p),  i=1,...,p−1.
```
The base-depth defect sum is Σ_i min(m,s_i). If t=pu+r with 0≤r<p there are r pivots u+1 and p−1−r pivots u. No coefficient of the extension beyond t enters these counts.

## Proof by distinct valuations

The elements 1,π,...,π^(p−1) have distinct value classes modulo p and give the integral power basis: F(π) cannot be a proper subfield and integrality of an expansion is equivalent to integrality of every coefficient by the distinct valuations. Write δ=σπ−π. For 1≤i<p, expand (π+δ)^i−π^i. The first term iπ^(i−1)δ has valuation i+t (i is a unit); every later term has strictly larger valuation since t≥1. Hence
```
v_K((σ−1) Σ a_i π^i) = min_(1≤i<p) [p v_F(a_i)+i+t].
```
There is no minimum cancellation because the candidate residues modulo p are distinct. Being fixed by σ modulo π^d is equivalent to being fixed by the group. The coefficient a_i in a jet is read to depth max(0,ceil((d−i)/p)), and its fixedness requires divisibility to depth max(0,ceil((d−t−i)/p)). The difference counts exactly the exponents j≡i (mod p) in the displayed interval. The base coefficient contributes ceil(d/p) digits; its lowest digit decides whether the jet is a unit. Restricting to units thus does not change the descending fraction.

For the Smith statement, divide each nonzero image column by the base-uniformizer power s_i. Their valuations modulo p become distinct numbers between 0 and p−1; their reductions are independent over the residue field by the same minimal-valuation argument. Thus the normalized columns extend to an O_F-basis and the extracted powers are precisely the Smith pivots. Stacking all σ^j−1 adds no new pivots since σ^j−1=(1+σ+⋯+σ^(j−1))(σ−1) and one block is σ−1 itself.

## Example and replay

For the equal-characteristic degree-p equation y^p−y=T^(−1), the root has valuation −1/p on the base scale (so the extension is degree p and totally ramified) and π=1/y. The generator sends π to π/(1+π), so t=1. At every d≥2 the descending fraction is 1 when d≡1 mod p and 1/q otherwise. In particular the formula at powers of the base uniformizer alone cannot see the phase with no obstruction. Over the prime fields p=2,3,5 the following direct substitution replay checks 4,330 jets up to depth five.

```js
function replay(){
 let words=0;
 for(const p of [2,3,5])for(let d=1;d<=5;d++){
  const v=Array.from({length:d},(_,i)=>i===0?0:(i%2?p-1:1)); // pi/(1+pi) starts with +pi: set signs below
  for(let i=1;i<d;i++)v[i]=i%2?1:p-1;
  const prod=(a,b)=>Array.from({length:d},(_,i)=>a.slice(0,i+1).reduce((s,x,j)=>(s+x*b[i-j])%p,0));
  const power=[Array.from({length:d},(_,i)=>+(i===0))];
  for(let i=1;i<d;i++)power.push(prod(power.at(-1),v));
  let fixed=0,units=0;
  for(let z=0;z<p**d;z++){
    const a=Array.from({length:d},(_,i)=>Math.floor(z/p**i)%p);words++;
    if(a.every((x,j)=>a.reduce((s,y,i)=>(s+y*power[i][j])%p,0)===x)){fixed++;if(a[0])units++;}
  }
  const f=Math.ceil(d/p),E=Number(d>=2&&(d-1)%p!==0);
  if(fixed!==p**(f+E)||units!==(p-1)*p**(f-1+E))throw Error(JSON.stringify({p,d,fixed,units}));
 }
 return words;
}
console.log(replay());
```
