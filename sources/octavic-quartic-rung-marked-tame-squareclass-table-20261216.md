# Exact marked tame squareclasses in the empty-support octavic quartic rung

Extend the [unramified marked splitting construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8642b990474879635703addfc2c65018882065b8/sources/octavic-quartic-rung-local-profile-realization-20261216.md). For odd integral r take β=(9−r²)/2 and let
```
f_+(r)=(r+1)²−8,       f_-(r)=(r−1)²−8.
```
The comparison field is Q(√f_+,√f_−), with the radicals named. At odd p write U+ and U− for the two valuation-even squareclasses (square and nonsquare unit part), and R+ and R− for the valuation-odd ones.

## Every marked pair away from the collision

At p≠2,7 with 2 not a square, no ramified marked profile occurs because neither polynomial has a root. At p≠2,7 with 2 a square, choose s with s²=8 in F_p. Exactly one radical can ramify, since the two roots sets are disjoint. If f_+ ramifies, the possible squareclasses on the other side are the **unit signs**
```
χ_p(1−s), χ_p(1+s).
```
The same pair of choices holds for f_- ramified, by r↦−r. To see this, the roots of f_+ are r=±s−1, and substitution gives f_-≡4(1∓s). Each simple root lifts to any prescribed positive valuation with any nonzero leading residue, so the ramified coordinate has either R sign independently. This gives every remaining profile: the known unramified table supplies all four unit pairs at p≥11, and only (++ ) is absent among the unit pairs at 3 and 5.

The product of the two option signs is χ_p(−7), so a nonsquare −7 gives both options, whereas a square −7 locks the other generator to a single sign. The locked sign is not determined by the two rational quadratic checks alone. For example p=23 is locked to U−, whereas p=71 is locked to U+; p=17 allows both.

### Density of the three ramified-profile menus

Over K=Q(√2), the two classes 1±2√2 are independent. Each has rational norm −7, so it is not a square, and their product −7 is not a square in the real field K. The two roots generate a biquadratic extension of K with conjugation swapping its two marked factors. Explicitly the swap can be chosen of order two by interchanging the two square roots in the defining basis. The Galois group over Q is the order-eight dihedral group. Its subgroup for primes split in K gives the two sign coordinates: the identity (locked U+) and the simultaneous sign flip (locked U−) are singleton conjugacy classes; the two single flips (both options) make one class of size two. By [Chebotarev](https://www.college-de-france.fr/media/jean-pierre-serre/UPL9140953003901187132_14___Lectures_on_N_X.pdf#page=26), these menus have natural densities 1/8, 1/8, 1/4, respectively, among all primes. The remaining half cannot ramify in this rung. These are densities of *available menus*, not of attained profiles for a fixed r.

## At 7 there are 14 of the 16 ordered marked squareclass pairs

The only missing pairs are (R+,U−) and (U−,R+).

- Off r≡0,±2 the two factors are units. At r≡±2 we can lift the one simple vanishing factor to any squareclass of positive valuation, while the other stays U+ (its reduction is 1). This gives the missing (++ ) unit pair and all single-ramification profiles with the other side U+.
- At r=7t the factors are 7(7t²±2t−1). Unless t≡±4, both parenthetical units are nonzero. Their signs run through all four ordered pairs: take t=0,1,2,5. This gives all four pairs of ramified classes.
- At t≡4 or −4, one parenthesis has a simple root, and the other reduces to −2, a nonsquare. Hence the nonvanishing coordinate stays R−, and the lifting coordinate can independently realize either unit sign or either ramified sign. These give exactly the single-ramification profiles with nonsquare unramified partner that were still possible. They cannot give R+ paired with U−.

All the conditions require just finite precision. For any finite list of attainable marked local profiles, CRT therefore realizes them simultaneously in the same r with odd parity. To ensure full biquadratic degree, impose two fresh distinguishable ramified primes with one named factor ramified at each (use p≡±1 mod 8 outside the list). Each global squareclass and their product is then nontrivial. Taking r large in its residue class keeps both real radicands positive if desired. The empty-support unit construction is unchanged; this controls the comparison field, not global shtuka descent.

## Replay

The finite 7-adic census uses representatives mod 7⁴. The analytic case distinction is what rules out additional types at higher precision.
```js
const mod=(a,p)=>((a%p)+p)%p;
const chi=(a,p)=>mod(a,p)===0?0:
  (Array.from({length:p},(_,x)=>mod(x*x-a,p)).includes(0)?1:-1);
const sc=(a,p)=>{
  if(!a)throw Error('zero radicand');
  let e=0;while(a%p===0){a/=p;e++;}
  return (e%2?'R':'U')+(chi(a,p)>0?'+':'-');
};
const got=new Set;
for(let r=0;r<7**4;r++)got.add([sc((r+1)**2-8,7),sc((r-1)**2-8,7)].join());
const all=['U+','U-','R+','R-'];
const missing=all.flatMap(a=>all.map(b=>[a,b].join())).filter(k=>!got.has(k));
if(got.size!==14||missing.sort().join(';')!=='R+,U-;U-,R+')throw Error(missing);
for(let [p,s,key] of [[17,5,'-1,1'],[23,10,'-1,-1'],[71,24,'1,1']]){
  if(mod(s*s-8,p)||[chi(1-s,p),chi(1+s,p)].sort().join()!==key)throw Error(p);
}
```
