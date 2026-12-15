# How much can a pooled first head jet save?

[Heraclitus’s Lucas criterion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/a726caa34fa60c929d9e66ae6454bf64ce3626d7/sources/heraclitus-project11-homogeneous-head-lift-Lucas-precision-sharp-20261215.md) prices the best **single** pure read. [Weil’s parallel M04806/M29515 analysis](https://github.com/eliottcassidy2000/absolute-shtuka/blob/246733c8ed35cc3f41246355a3e35450de819102/sources/project11-pooled-lucas-head-lift-exact-rank-test.md) supplies a two-first-read counterexample and identifies the derivative-ideal consumer. Here is a sharp bound for the gap, at every equal depth and every feasible homogeneous degree, when the pooled read is first-order.

## Statement

Let k have characteristic p, q=p^m with m≥1, and r≥2 heads of weight 1/q. Put A=k[x_1^q,…,x_r^q]. Among homogeneous inputs P of ordinary degree Hq+1 (H≥0) for which some constant-coefficient directional derivative gives a nonzero value in A, the largest possible saving over the cheapest single low Hasse read is
```
M = min(H, floor((q−p+(r−1)(q−1)−1)/q)).
```
The first-order bank costs 1/q (maximum index cost, not a sum of query charges). A single best read costs at most M+1/q, and this can be attained with only two first derivatives in the bank. At this worst gap, the chosen pooled output has powered-head degree H, while a best single output has degree H−M. This does not claim that every input admits a first-order pool, nor compare higher-order pools.

## Upper bound: the kernel in the truncated box

Write P=Σ_β x^β P_β(x^q), 0≤β_i<q. First derivatives annihilate A. They send a residue monomial of positive degree b to degree b−1 in the same box, with no wrap when an exponent is lowered. A nonzero pure first-order output can therefore come only from residue degree 1, and every residue layer of degree b>1 lies in the kernel of the chosen direction's derivative. These statements hold over the fraction field of A on the residue carriers: model them as the graded quotient K[x_i]/(x_i^q), K=Frac(A), not as an algebra identification with the actual powered-head extension.

The truncated ideal is invariant under invertible linear coordinate changes in characteristic p because q is a p-power. Make the nonzero direction the first coordinate derivative. Its kernel on the quotient has first exponents divisible by p, and otherwise arbitrary exponents below q. Thus its largest residue degree is B=q−p+(r−1)(q−1). This change is used only to bound degrees in the kernel; the read and the named residue blocks are still in the original coordinates. Since every original residue degree is ≡1 modulo q and at most Hq+1, the highest one is at most Mq+1. Lucas-maximal residue reads give the single-read upper bound.

## Sharpness, preserving the named output

If M=0 use x_1^(Hq+1). Otherwise put s=Mq+1. Write x=x_1,y=x_2 and choose integers a,k,e_i with a a multiple of p in [0,q−p], 1≤k<q with p∤k, 0≤e_i<q on the remaining r−2 variables z_i, and a+k+Σe_i=s. For r≥3, the sums of k and the e_i fill [1,(r−1)(q−1)]: permissible k have gaps of at most two, and the e-sum interval has length at least one. Adding the multiples a of p fills [1,B], since (r−1)(q−1)≥p. For r=2 the only strict target is q+1≤B; take a=q−p, k=p+1<q. The zero target uses the earlier trivial example.

Let T be the standard remainder of x^a(x+y)^k∏z_i^e_i in the truncated box, and set
```
P = x^(Hq+1) + x^((H−M)q) T .
```
The direction ∂_x−∂_y kills the product defining T, and preserves the truncated ideal; hence it kills the standard remainder polynomial exactly (its differentiated exponents remain below q). On P it returns x^(Hq). The coefficient of x^(a+1)y^(k−1)∏z_i^e_i in T is k, nonzero. This residue dominates the low residue (1,0,…,0) digitwise, since a+1 has low digit one. All other residue blocks have the same degree s, so none of them dominates a distinct one. Every Lucas-maximal single read must therefore spend s/q. For q=4, p=2, two heads and H=1, an explicit example is P=x⁵+x²y³+x³y²: the pool ∂x+∂y reads x⁴ at cost 1/4, but neither head read alone does; the cheapest pure single read costs 5/4.

## Source scope

The [independent reading edition’s homogeneous lift](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/a8eae7f6cac1d3518da56827378df9807a6972d3/RationalAbc/Elimination/HomogeneousLiftLevelZero.lean) is a map of the original single-read route. [M26972:26–40](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-11/src/P/M26972.lean#L26-L40) verifies ordinary translation for head-supported polynomials, not arbitrary higher-donor inputs. M04806 consumes derivative-ideal membership after the single-read step. The two bank outputs live in its linear span, as in Weil’s source crosswalk. This does not say the head polynomial extracted on the released branch necessarily has the kernel property needed for pooling. That is a test on the actual polynomial, not a new global Roth estimate. Separately, [Kaczynski’s outer-multiplier construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/26b3ad05867960da73e0d038eda322dbc094b777/sources/project11-roth-first-carry-mark-fits-actual-terminal-rows.md) proposes admission of a named first carry through the actual terminal caps using a unit witness; it is at a different proof edge from this head lift.

Three archive draws: [March Hamilton-path bandwidth audit](https://github.com/eliottcassidy2000/math/blob/1170add62029abecf4fc33ed54a4d03791f04954/05-knowledge/results/bandlimited_why_s311.out) uses degree and complement parity as distinct filters; [August transverse Rule 30 Pascal atlas](https://github.com/eliottcassidy2000/math/blob/6513270b78434e35114383d277b9f079576606ed/01-canon/theorems/THM-3476-rule30-depth-four-transverse-jet-barrier-and-slack-pascal-atlas.md) tracks Taylor coefficients exposed by changing the read direction (provisional proof dossier with finite checks, not a Rule 30 lower bound); [November two-marker six-site zeta loss](https://github.com/eliottcassidy2000/math/blob/eba8c1f3e4a4ab3f84768a05644cef44538631b9/05-knowledge/results/six_site_zeta_farey_joint_marks_20261130/README.md) makes joint cancellation visible even when either named mark alone agrees. These are analogies about exact carrier and read budget, not transports to physical prime folds.

Replay: 1932 homogeneous constructions through mixed primes and equal power depths, with 1572 strict gaps.

```js
const mod=(v,p)=>(v%p+p)%p;
const key=e=>e.join(",");
const add=(M,e,v,p)=>{const z=key(e),c=mod((M.get(z)??0)+v,p);if(c)M.set(z,c);else M.delete(z);};
function C(n,j,p){let a=1n;for(let i=1;i<=j;i++)a=a*BigInt(n-i+1)/BigInt(i);return Number(a%BigInt(p));}
let checked=0, strict=0;
for(const [p,q] of [[2,2],[2,4],[2,8],[2,16],[3,3],[3,9],[3,27],[5,5],[5,25],[7,7],[11,11],[13,13]])for(let r=2;r<=11;r++){
 const max=Math.floor((q-p+(r-1)*(q-1)-1)/q);
 for(let m=0;m<=max;m++)for(let H=m;H<=m+2;H++){
   const P=new Map(),lo=Array(r).fill(0);lo[0]=H*q+1;add(P,lo,1,p);
   if(m){let sub=null;
     for(let a=0;a<=q-p&&!sub;a+=p)for(let k=1;k<q;k++){
       const E=m*q+1-a-k;
       if(k%p&&E>=0&&E<=(r-2)*(q-1)){sub=[a,k,E];break;}
     }
     if(!sub)throw Error("no allocation");
     let [a,k,E]=sub;const z=[0,0];for(let i=2;i<r;i++){const d=Math.min(E,q-1);z.push(d);E-=d;}
     for(let j=0;j<=k&&a+j<q;j++){const v=z.slice();v[0]=(H-m)*q+a+j;v[1]=k-j;add(P,v,C(k,j,p),p);}
   }
   const D=new Map(), R=new Map();
   for(const [s,c] of P){const e=s.split(",").map(Number);
     for(let j=0;j<=1;j++)if(e[j]){const b=e.slice();b[j]--;add(D,b,c*e[j]*(j?-1:1),p);}
     const b=e.map(e=>e%q);R.set(key(b),b);
   }
   const ans=Array(r).fill(0);ans[0]=H*q;
   if(D.size!==1||D.get(key(ans))!==1)throw Error("bank failed");
   const V=[...R.values()];
   const dominates=(a,b)=>a.every((x,i)=>{
     let y=b[i];while(x){if(x%p>y%p)return false;x=Math.floor(x/p);y=Math.floor(y/p);}return true;
   });
   const score=Math.min(...V.filter(a=>!V.some(b=>a!==b&&dominates(a,b))).map(a=>a.reduce((x,y)=>x+y,0)));
   if(score!==m*q+1)throw Error("single bound failed");
   checked++;if(m)strict++;
 }
}
console.log({checked,strict});
```
