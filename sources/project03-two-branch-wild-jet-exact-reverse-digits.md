# All reverse denominator digits for two wild jets

The [leading Pascal test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1a211b29cecc6c8da130f6869828899698ba5f48/research/project03-reverse-wild-jet-leading-digit-pascal-test.md) detects whether the reverse comparison pays its whole wild-jet bound. For exactly two branches, there is a closed expression for **every** nontrivial inverse entry's denominator, including all the digits saved when the leading test cancels.

Use the same marked chart, and replace y by y/β (a unit rescaling). Write a=ℓ/d, D=−v_p(a)>0, e=v_R(p), T=(1+y)^a, and r and s for the two unit marks with r−s a unit. The long jet has length N+1 and the short jet length b≤N. The denominator cost for the inverse matrix is exactly

    e max over b≤h≤N, 0≤j<b of
      [ D(h−j) + v_p((h−j)!) − v_p binom(h−j−1,b−j−1) ].

In particular the top output from a grade-zero source loses exactly v_p binom(N−1,b−1) p-digits relative to W(N)/e. The full bank takes the maximum across the outputs; the exact short length b=2 gives

    reverse cost = W(N) − e min(D,v_p(N−1)),
    W(N)=e[DN+v_p(N!)].

So the p=3, D=1, lengths (5,2) example has reverse cost 4 and forward cost 5 in p-digits. Larger savings are possible: at b=2, N=p^t+1 and D≥t, the reverse budget saves exactly t p-digits.

## Proof

The samples are f=x+rTz modulo y^(N+1) and g=x+sTz modulo y^b. The grade ranges are x of length N+1 and z of length b, as in the marked staircase. Solve explicitly:

    z = trunc_<b ((f−g)/((r−s)T)),     x=f−rTz.

For a grade-j monomial input with j<b and output degree h≥b the nontrivial coefficient in x is a unit times the prefix sum S(l,B), l=h−j, B=b−j:
    
    S(l,B) = sum_(i=0)^(B−1) binom(−a,i) binom(a,l−i).

Set T_i=binom(−a,i)binom(a,l−i). The discrete difference of −i(a−l+i)T_i/(al) is T_i; this follows directly from T_(i+1)/T_i, so

    S(l,B) = −B(a−l+B)/(al) · binom(−a,B)binom(a,l−B).

The p-valuation of a−l+B equals that of a, since v_p(a)<0. Each binomial in ±a has denominator valuation D times its degree plus the factorial valuation. Substitution and B/l · binom(l,B)=binom(l−1,B−1) prove the formula. Inside the common grades, the x coefficients have no wild denominators because T times its inverse cancels modulo y^b. The z coefficients cost at most W(b−1), and are already beaten by the term (h,j)=(b,0), which costs W(b). Monomials at j≥b give only the identity on the long branch. Equal lengths have the separate cost W(N) as in the cited test.

For b=2, the top grade-zero coefficient has cost W(N)−e v_p(N−1). If v_p(N−1)>0, degree N−1 hits W(N−1) exactly and W(N)−W(N−1)=eD. All entries except the top grade-zero coefficient cost at most W(N−1), because they have degree difference at most N−1. If v_p(N−1)=0, the top already hits W(N). This proves the stated full-bank formula.

The connection to the [shifted Pascal depth cuts](https://github.com/eliottcassidy2000/math/blob/2aa55a8f71d58499f41f019a75d74c0ce55a0b97/research/gilbreath-shifted-dyadic-band-exact-weighted-decode.md) is that an incomplete Pascal convolution is where information is retained. Here telescoping turns the lost digits into a binomial carry count, not a parity-only test. This remains a same-prime marked-lattice result.

## Replay: 10,800 exact coefficient comparisons

```js
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function q(a,b=1n){if(b<0n){a=-a;b=-b;}const d=gcd(a,b);return [a/d,b/d];}
const mul=([a,b],[c,d])=>q(a*c,b*d),add=([a,b],[c,d])=>q(a*d+b*c,b*d);
function bin(a,d,n){let b=q(1n);for(let j=0;j<n;j++)b=mul(b,q(a-d*BigInt(j),d*BigInt(j+1)));return b;}
function vp(b,p){if(!b)return Infinity;let v=0;while(b%p===0n){b/=p;v++;}return v;}
const val=([a,b],p)=>vp(a,p)-vp(b,p);
let checks=0;
for(const p of [2n,3n,5n,7n])for(let D=1;D<=3;D++)for(const u of [1n,-1n,11n]){
 if(u%p===0n)continue;
 const d=p**BigInt(D),L=24,A=Array.from({length:L+1},(_,n)=>bin(u,d,n)),B=Array.from({length:L+1},(_,n)=>bin(-u,d,n));
 for(let n=1;n<=L;n++){
   let s=q(0n);
   for(let b=1;b<=n;b++){
     s=add(s,mul(B[b-1],A[n-b+1]));
     const closed=mul(mul(B[b],A[n-b]),q(-BigInt(b)*(u-BigInt(n-b)*d),u*BigInt(n)));
     if(String(s)!==String(closed))throw Error([p,D,n,b]);
     let w=D*n;for(let r=1;r<=n;r++)w+=vp(BigInt(r),p);
     w-=vp(bin(BigInt(n-1),1n,b-1)[0],p);
     if(-val(s,p)!==w)throw Error("valuation");
     checks++;
   }
 }
}console.log(checks);
```
