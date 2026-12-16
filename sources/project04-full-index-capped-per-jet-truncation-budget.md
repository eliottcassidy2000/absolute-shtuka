# Exact hidden-index budget with both total and per-jet truncation caps

This extends the [whole-report faults plus total truncation budget](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8f85fd33b3e035a1d10911f41d75d24744886a2a/sources/project04-full-index-faults-plus-truncated-jets.md). Keep the [same separable positive-characteristic pencil sector](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3fa69a9c44e1f8f0d9d022ea263d13cf8f0209cc/sources/project04-sharp-positive-characteristic-full-hidden-index.md), degree d and prime-to-characteristic radical R of d. A bank purchases N positive jet lengths. Up to t whole reports can be wrong, e can be erased, and an adversary may trim at most L≥1 final digits total with at most c≥1 from any one report. Truncated lengths are flagged, and length zero means no data. This is local, not an index-specialization theorem.

Put f=2t+e and k=N−f. If k≤0 no bank works. For the k shortest purchased lengths h_i set S=Σh_i and b_i=max(0,h_i−c), B=Σb_i. The exact recovery criterion is the **union** of two tests:
```
S ≥ d+L + [R>1 and k≥2],
or
B>d, or B=d and R divides every b_i.
```
The first is the usual total-budget guarantee. The second licenses joint exhaustion of every per-report cap, even if that joint exhaustion is more loss than the adversary can use. There is no third hybrid guarantee.

## Proof of the exact union

For flagged erasures and truncations, two source words can be confused by at most t whole errors each exactly when they can agree on a k-subset of positions; the other positions can be erased or split between the two received answers. It suffices to test the k shortest lengths: on any other k-subset the lengths sorted coordinatewise dominate the shortest ones. Given any allowed losses there, trim each shortest coordinate by the same loss, capped at its available length. This is allowed too, and its retained data are coordinatewise no longer than those of the other subset. Decoding is monotone under reading more digits.

For the shortest subset the adversary can achieve minimum retained total max(B,S−L), because the allowed integral retained vectors fill the box b_i≤v_i≤h_i above the plane Σv_i=S−L. At retained total d the clean criterion is precisely R|v_i for every i (including zero). If the minimum is above d, all patterns work, and if below d, some pattern fails. At equality:
* If B=d, the only vector attaining d is b. The tame divisibility test is exactly the second branch, unless the total branch already forced larger precision.
* If B<d, equality forces S−L=d, so B<d<S. Translate the box by b. Each side of the translated box has positive length. When k≥2, some unit of retained thickness can be moved from one coordinate to a different nonsaturated coordinate at the same sum. Otherwise the only possible donor and recipient would coincide and every other positive-capacity coordinate would have to be both zero and saturated. The two attainable vectors differing by that move cannot both be coordinatewise divisible by R>1. For R=1 equality works, and for k=1 its sole entry d is divisible by R. This is exactly the first branch.

## Sharp purchase cost

For the total-budget branch write T=max(k,d+L+[R>1 and k≥2]). Its minimum is T+f ceil(T/k), achieved by balancing the k shortest lengths and repeating their largest length f times.

For the cap-budget branch choose (D,r)=(d,R) on the tame boundary or (d+1,1) above it. Choose the number j of positive baselines among the k shortest jets. Then its exact cost is the least of
```
(k−j) + c·j + D + f(c + r·ceil(D/(r·j))),
1 ≤ j ≤ min(k,D/r).
```
The k−j zero-baseline probes are cheapest at one purchased digit. The positive baselines cost c on top of the retained length and require total D. The smallest possible largest baseline comes from distributing D/r units across j positions as evenly as possible, each unit worth r digits. The last f length purchases must each be at least this largest purchased length, and equality attains the bound. If a design uses B>d+1, its positive baselines can be decreased to total d+1, allowing zero baselines if needed, so this cannot beat the minimization. Taking the smaller of the two branch costs is globally sharp.

**Example.** In characteristic two and degree six, with four probes, one wrong report, at most ten lost digits from any probe, and total cap L=20, the exact optimum costs **49**: lengths (1,16,16,16). The two shortest baselines are (0,6), which satisfy the tame divisor 3 at equality. Any budget that uses only the total cap costs 55. For L=17 the optimum instead follows the total branch and costs 48; at L=18 it switches to the 49-digit cap design. The one-digit probe is useful as a way of meeting the required bank size, not as a source of surviving precision in the worst case.

This is analogous to the [erasure bank that keeps thickness separate from probe names](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/meet-closed-erasure-two-loss-chain-or-six.md) and the [separate lane precision at a Frobenius step](https://github.com/eliottcassidy2000/absolute-shtuka/blob/70a731e79c05c44e84a8a247a6a77d9127ae5c52/sources/project04-positive-characteristic-index-exact-individual-coefficient-jet-budgets.md), but here every report reads the whole polynomial.

## Independent box enumeration

```js
const sum=a=>a.reduce((s,x)=>s+x,0);
function theorem(h,d,R,L,c){
 const k=h.length,b=h.map(x=>Math.max(0,x-c)),S=sum(h),B=sum(b);
 return S>=d+L+(R>1&&k>=2?1:0)||B>d||B===d&&b.every(x=>x%R===0);
}
function brute(h,d,R,L,c){
 const k=h.length;
 function walk(i,left,S,tame){
  if(i===k)return S>d||S===d&&tame;
  for(let t=0;t<=Math.min(left,c,h[i]);t++)if(!walk(i+1,left-t,S+h[i]-t,tame&&(h[i]-t)%R===0))return false;
  return true;
 }
 return walk(0,L,0,true);
}
function opt(d,R,L,c,k,f){
 const T=Math.max(k,d+L+(R>1&&k>=2?1:0));
 let X=[T+f*Math.ceil(T/k),0,T];
 for(const [D,r] of [[d,R],[d+1,1]])for(let j=1;j<=Math.min(k,D/r);j++){
  const v=(k-j)+c*j+D+f*(c+r*Math.ceil(D/(r*j)));
  if(v<X[0])X=[v,j,D,r];
 }
 return X;
}
let n=0;
for(let k=1;k<=4;k++)for(let c=1;c<=3;c++)for(let L=1;L<=7;L++)for(let d=1;d<=9;d++)for(let R=1;R<=d;R++)if(d%R===0){
 const a=[];function walk(m){
  if(a.length===k){n++;if(theorem(a,d,R,L,c)!==brute(a,d,R,L,c))throw Error(a);return;}
  for(let x=m;x<=6;x++){a.push(x);walk(x);a.pop();}
 }
 walk(1);
}
if(n!==100947||String([17,18,20].map(L=>opt(6,3,L,10,2,2)[0]))!=="48,49,49")throw Error("check");
```
