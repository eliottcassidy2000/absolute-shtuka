# Binary reciprocal arms: one witness pair attains distance two except at four degrees

This answers the binary case of the [signed reciprocal-arm metric](https://github.com/eliottcassidy2000/math/blob/main/research/project11_two_reciprocal_arms_signed_recurrence_fault_distance_20261215.md). Work over F2. A head P has degree n and both end coefficients 1. On each side read the n+1 coefficients (degrees 0 through n) of 1/P and 1/P*, where P*(t)=t^n P(1/t). Then the minimum Hamming distance is:

- 4 in degrees 2 and 3;
- 3 in degrees 6 and 11;
- 2 in every other degree n≥2.

Degree 1 has only one head. These are normalized quotient symbols, after removal of any known anchor; multiplication back by an anchor need not preserve distance.

## One pair and its two fault addresses

Every full arm alone determines P by series inversion, so each arm contributes at least one difference. For a pair P,Q with Q=P+t^k, it contributes exactly one difference on each side if
```
PQ = 1 mod t^(n-k+1),    P*Q* = 1 mod t^(k+1).
```
Indeed, the forward reciprocal difference is t^k/(PQ) and the reverse difference is t^(n-k)/(P*Q*). These give the actual fault addresses k and n−k.

For n=4m, take k=2m and P=1+t^m+t^(3m)+t^n. Both P and Q are palindromic. In PQ=P²+t^kP, the degree-2m terms cancel, and there is no earlier term but the constant. This also handles n=4.

For n=4m+r with 1≤r≤3 and m>r, take k=2m and P=1+t^m+t^n. The first nonconstant term in PQ is at degree 3m>n−k. The reversed product has no nonconstant terms at degree ≤k because n−k>k and 2(n−m)>k. These cover all but n=2,3,5,6,7,10,11,15. For degrees 5,7,10 the following explicit binary polynomial encodings work, with bit i the coefficient of t^i: (39,57), (223,251), (1037,1053). Replacing t by t³ in the degree-five pair gives degree fifteen exactly; the first fifteen coefficients keep only the corresponding multiples of three.

The four exceptional distances are exhaustive finite statements. The replay below visits all unordered pairs at those degrees plus the three explicit cases. In degree 11 it checks 523,776 pairs; the pair (2049,2065) attains distance three. Any subbank of the two complete arms inherits the upper bound from the same full witness, with only the two named positions able to differ in the generic construction. This neither selects a released pivot nor proves a claim about unnormalized or longer arms.

```js

function arm(n){const mask=(1<<(n+1))-1,N=1<<(n-1);
function inv(P){let R=1,X=1;for(let i=1;i<=n;i++){X>>>=1; if((R&(1<<i))===0)R^=(P<<i)&mask, R|=1<<i;}return R;}
function inv2(P){let r=0,w=1;for(let i=0;i<=n;i++)if((w>>i)&1){r|=1<<i;w^=P<<i;}return r;}
function rev(P){let Q=0;for(let i=0;i<=n;i++)Q|=((P>>i)&1)<<(n-i);return Q;}
function wt(x){let d=0;while(x){x&=x-1;d++;}return d;}
const b=Array.from({length:N},(_,j)=>{const P=1+(1<<n)+2*j;return [inv2(P),inv2(rev(P)),P]});
let d=1e9,z=[],cnt=0;for(let i=0;i<N;i++)for(let j=0;j<i;j++){
 let c=wt(b[i][0]^b[j][0])+wt(b[i][1]^b[j][1]);if(c<d){d=c;z=[];cnt=0;}if(c===d){cnt++;if(z.length<8)z.push([b[j][2], b[i][2],b[j][0]^b[i][0],b[j][1]^b[i][1]]);}
}return [n,d,cnt,z];}

const expected={2:4,3:4,5:2,6:3,7:2,10:2,11:3};
for(const [n,d] of Object.entries(expected)){const v=arm(+n);if(v[1]!==d)throw Error(v);console.log(v.slice(0,3));}
```
