# No second tails through weight 117 in the order-75 Witt intersection

At p=5,e=2, raw cutoff 75 in all three original depth-three sectors, **every** polynomial of weight at most 117 in the intersection is independent of both second-tail digits. This is an algebraic reduction, not a comparison of a few dimensions. It extends the first-weight 114 boundary. With the genuine first Witt carry the resulting dimensions are:

| Original equal slot cap | Weight 114 | 115 | 116 | 117 |
|---|---:|---:|---:|---:|
| Nonbinding | 2 | 5 | 11 | 21 |
| 76 | 2 | 1 | 1 | 0 |
| 75 | 0 | 0 | 0 | 0 |

The [two first-weight directions](https://github.com/eliottcassidy2000/math/blob/f96f5ab55736d5b94110121fb5b7a06d364b5a29/research/weil-witt-order75-first-basis-and-sharp-slot-cap.md) and the [weight-115 generator](https://github.com/eliottcassidy2000/math/blob/3aceb6cf10d558f6026cc026bcb71ffdecce3326/research/witt-order75-weight115-new-generator-and-cap76.md) agree with this calculation. The table does not address the global minimum cap across higher weights.

## Proof of the reduction

Use x,y,u=x−y for the three heads, A,B for the first tails in the original chart, and X₂,Y₂ for its second tails. Put a(j)=max(0,ceil((75−5j)/2)). The independent pair bases and per-slot order costs are those in the [order-75 exclusion through weight 113](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7ca205c320d5c81787f2e687fd0590282313eacb/sources/witt-order75-shear-degree113-excluded-first-degree114.md).

Three second-tail letters remain impossible through 117: splitting them 2+1 costs at least 75+50=125, and placing all three in one slot costs at least 100+38. In the quadratic part, a pure square X₂² can only come from one repair times one ordinary second tail in that slot. Up to degree 117 its coefficient is divisible by x^25 y^38 with no first tails: the first-tail factor would push weight to at least 118. In the U,Y chart the same coefficient must be divisible by u^25 y^38, impossible in head degree ≤67 unless it vanishes. Likewise all pure squares vanish in all pair charts. Then any mixed term would produce a pure square under shear, so the quadratic part is zero.

Let k be the highest first-tail degree occurring in the linear second-tail part Q_X X₂+Q_Y Y₂. From the pair basis, the coefficient of A^i B^(k−i) in Q_X is divisible by x^min(25,a(i)) y^a(k−i): the x^25 comes from a repair, and an ordinary second tail needs the displayed x power. Rotating to U,Y and taking the U₂ coefficient forces an additional u^min(25,a(k)) on the entire top first-tail part of Q_X; the leading first-tail change is invertible linear. The corresponding statement holds for Q_Y with x,y exchanged. This sharpens the previous degree test by keeping the allocation i and k−i:
```
weight ≥ 25+5k+min(25,a(i))+a(k−i)+min(25,a(k)).
```
A single second-tail letter already costs deficit 25 from twice the total degree, so 150+25+5k≤234 gives k≤11. Minimizing the displayed test over i at k=0,…,11 yields
```
113,115,118,120,123,125,126,125,126,125,126,125.
```
Only k=0,1 remain.

For k=1 the minimum is attained only at i=0 for Q_X, and at i=1 for Q_Y by symmetry. Thus the top Q_X has only B, and the top Q_Y only A, with coefficients divisible by x^25 y^35 u^25 and x^35 y^25 u^25 respectively. Their sum is the top coefficient of Y₂ in the U,Y chart. It needs u^35, regardless of how its single first-tail factor is allocated. Since the top first-tail change is invertible, the original coefficients of A,B each need u^35, replacing u^25 by u^35 and pushing the necessary degree to at least 125. Hence this top layer vanishes.

For k=0, write Q_X=x^25 y^38 u^25 F and Q_Y=x^38 y^25 u^25 G for head polynomials F,G of degree at most four. Again Q_X+Q_Y needs u^38. At y=1, write z=x and s=z−1; divisibility would give (1+s)^13 G(1+s)+F(1+s)≡0 mod s^13. In characteristic five, (1+s)^13=(1+s)^3(1+2s^5+s^10). Put (1+s)^3 G(1+s)=L(s)+s^5 M(s) with deg L≤4, deg M≤2. The coefficients of orders 5–9 give M+2L=0, forcing deg L≤2, and orders 10–12 give L+2M=0. These imply L=M=0 over F₅, so G=F=0. All second-tail coefficients are gone.

## First-tail replay

Since the surviving polynomials use only x,y,A,B, ordinary monomials test the two opposed valuations exactly. The third chart uses the actual length-two Witt addition carry and rejects precisely its monomials below raw order 75. The rank is taken on this four-variable residual, not on a carry-free replacement.

```js

const count = (p,s,D,carry=true,cap=D,lo=D)=>{
 const mod=x=>(x%p+p)%p,B=D+1;
 const enc=(a,b,c,d)=>a+B*(b+B*(c+B*d));
 const dec=n=>[n%B,Math.floor(n/B)%B,Math.floor(n/B**2)%B,Math.floor(n/B**3)];
 const add=(m,k,v)=>{const z=mod((m.get(k)||0)+v);if(z)m.set(k,z);else m.delete(k)};
 const mul=(a,b)=>{const c=new Map();for(const [i,v] of a)for(const[j,w]of b)add(c,i+j,v*w);return c};
 const chans=[new Map([[1,1],[B,1]]),new Map([[B,1]]),new Map([[B**2,1],[B**3,1]]),new Map([[B**3,1]])];
 let bin=1;for(let i=1;i<p;i++){bin=bin*(p+1-i)/i;if(carry)add(chans[2],enc(i,p-i,0,0),-bin/p)}
 const powers=chans.map((c,i)=>{const a=[new Map([[0,1]])];while(a.length<=Math.floor(D/(i<2?1:p)))a.push(mul(a.at(-1),c));return a});
 const tab=[];let witness=[];
 for(let W=lo;W<=D;W++){let n=0;const bank=new Map();
 for(let c=0;c*p<=W;c++)for(let d=0;(c+d)*p<=W;d++)for(let a=0;a<=W-(c+d)*p;a++){const b=W-(c+d)*p-a;
 if(2*a+p*c<s||2*b+p*d<s||a+p*c>cap||b+p*d>cap)continue;
 n++;let row=mul(mul(powers[0][a],powers[1][b]),mul(powers[2][c],powers[3][d]));
 for(const k of row.keys()){const [a,b,c]=dec(k);if(2*a+p*c>=s)row.delete(k)}
 let cert=new Map([[enc(a,b,c,d),1]]);
 while(row.size){const k=Math.min(...row.keys()),v=row.get(k);
 if(!bank.has(k)){bank.set(k,[row,cert]);break;}
 const [old,cs]=bank.get(k);let f=0;while(mod(f*old.get(k)+v)!==0)f++;
 for(const [i,w] of old)add(row,i,f*w);for(const [i,w] of cs)add(cert,i,f*w);
 }
 if(!row.size)witness.push({W,terms:[...cert].map(([k,v])=>[...dec(k),v])})
 } tab.push([W,n,n-bank.size]);}
 return {tab,witness};
};

for(const [cap,want] of [[75,[[114,1936,0],[115,2048,0],[116,2135,0],[117,2222,0]]],[76,[[114,1968,2],[115,2080,1],[116,2199,1],[117,2286,0]]],[117,[[114,1968,2],[115,2112,5],[116,2263,11],[117,2414,21]]]]){
 const got=count(5,75,117,true,cap,114).tab;
 if(JSON.stringify(got)!==JSON.stringify(want))throw Error(JSON.stringify(got));
}
```
