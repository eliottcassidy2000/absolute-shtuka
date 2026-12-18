# The exact global equal slot cap for the original order-75 test is 76

At p=5, e=2, depth three, impose raw order 75 in all three original source sectors, with a common upper bound on the two original slot degrees. **The smallest possible equal cap is 76.** A witness at weight 114 gives the upper bound. The entire cap-75 box is empty, even allowing arbitrarily high first and second tails within the box.

This closes the gap left by the [first-weight analysis and the checked upper band](https://github.com/eliottcassidy2000/absolute-shtuka/blob/2bff4e775629ea74984b347d7750e2ab7fe56657/sources/riemann-order75-first-survivor-114.md), the [cap-70 whole-box exclusion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f5b404f496286496cc8da66cc86e3b0245b654af/sources/hardy-witt-order75-entire-cap70-exclusion.md), and the [single-tail cap floor](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f8d91564da3caac0933da1e24071af04636d775c/research/heraclitus-witt-order75-single-tail-free-module-cap-floor.md).

Every degree below 114 is excluded without slot caps by the [degree-112 exclusion](https://github.com/eliottcassidy2000/math/blob/d92c7fdca0b507387fe80b687bc43790664983a5/research/ramanujan-witt-order-75-no-three-sector-through-112.md) and [degree-113 argument](https://github.com/eliottcassidy2000/absolute-shtuka/blob/7ca205c320d5c81787f2e687fd0590282313eacb/sources/witt-order75-shear-degree113-excluded-first-degree114.md). Every degree above 150 exceeds the two caps. At every degree from 114 to 150 the actual shear has full column rank on the opposed-sector normal basis. The successive ranks are

    2760, 2956, 3113, 3270, 3455, 3594, 3759, 3884, 4009, 4160, 4265, 4398, 4444, 4490, 4558, 4580, 4626, 4584, 4542, 4518, 4448, 4398, 4259, 4120, 3995, 3824, 3669, 3424, 3179, 2944, 2663, 2394, 2034, 1674, 1320, 920, 529.

Their sum is **129759**. The same replay independently gives (2590,2590) and (2806,2804) for (columns,rank) at uncapped degrees 113 and 114 (cap 76 is nonbinding there).

## What this computes

Each opposed column is a tensor of normal forms with first-tail exponent less than ten and repair coordinate R of raw order 75. Apply the true length-three Witt shear by computing the ghost numerator modulo 125 before division by 5 or 25. Normalize the shear first-tail tenth power using R, then form the matrix of coefficients of normal monomials of raw order below 75. The kernel is the third-sector intersection. The replay exhausts the possible total weights, not just a family of named witness polynomials. The word-packed elimination is exact: a nibble holds a residue 0,...,4, so packed addition has no carries and a mask subtracts five exactly at nibbles >=5.

## C++17 replay

Build with `g++ -O3 -std=c++17 replay.cpp -o replay` and run `./replay 75 114 150` to reproduce the full exclusion. Columns printed are degree, opposed dimension, shear rank, and number of failing coefficient rows.

```cpp
#include <bits/stdc++.h>
using namespace std; using K=uint64_t; using Poly=unordered_map<K,int>;
K u(int i){return 1ULL<<(8*i);}
int digit(K a,int i){return (a>>(8*i))&255;}
int mod(int x,int p=5){return (x%p+p)%p;}
Poly one={{0,1}}; Poly t(int i){return {{u(i),1}};}
void accum(Poly &c,K k,int x,int p=5){auto it=c.find(k); int v=mod(x+(it==c.end()?0:it->second),p);if(v)c[k]=v;else if(it!=c.end())c.erase(it);}
Poly add(Poly a,const Poly& b,int s=1,int p=5){for(auto [k,v]:b)accum(a,k,s*v,p);return a;}
Poly mul(const Poly &a,const Poly&b,int p=5){Poly z;for(auto [i,c]:a)for(auto[j,d]:b)accum(z,i+j,c*d,p);return z;}
Poly powp(Poly a,int n,int p=5){Poly r=one;while(n){if(n&1)r=mul(r,a,p);n>>=1;if(n)a=mul(a,a,p);}return r;}
vector<Poly> powers(const Poly& a,int n){vector<Poly> r{one};for(int j=1;j<=n;j++)r.push_back(mul(r.back(),a));return r;}
using Slot=array<int,4>;
vector<Slot> slots[121];
vector<Poly> X,T,Z,R,S,Q;
unordered_map<K,Poly> cache;
void initialize(){
 auto x=t(0),y=t(1),a=t(2),b=t(3),c=t(4),d=t(5);
 auto x0=add(x,y,-1,125);
 auto g=add(add(powp(x,5,125),powp(y,5,125),-1,125),powp(x0,5,125),-1,125);
 for(auto& [i,v]:g){if(v%5)abort();v/=5;}
 auto x1=add(add(a,b,-1,125),g,1,125);
 g=add(add(powp(x,25,125),powp(y,25,125),-1,125),powp(x0,25,125),-1,125);
 g=add(add(add(g,powp(a,5,125),5,125),powp(b,5,125),-5,125),powp(x1,5,125),-5,125);
 for(auto& [i,v]:g){if(v%25)abort();v/=25;}
 auto x2=add(add(c,d,-1),g);
 auto rx=add(mul(powp(x0,25),x2),powp(x1,10),-4);
 auto ry=add(mul(powp(y,25),d),powp(b,10),-4);
 X=powers(x0,100);T=powers(x1,9);Z=powers(x2,4);R=powers(rx,2);S=powers(ry,2);
 Q=powers({{25*u(0)+u(4),4},{u(6),1}},12);
 for(int f=0;f<=2;f++)for(int d=0;d<=4;d++)for(int b=0;b<10;b++)for(int a=0;a+5*b+25*d+50*f<=100;a++){
  if(2*a+5*b+75*f>=75)slots[a+5*b+25*d+50*f].push_back({a,b,d,f});
 }
}
const Poly& low(const Slot &l,int h){
 auto [a,b,d,f]=l; K name=a+b*u(1)+d*u(2)+f*u(3)+h*u(4);
 auto it=cache.find(name);if(it!=cache.end())return it->second;
 auto v=mul(mul(mul(X[a],T[b]),mul(Z[d],R[f])),S[h]);Poly z;
 for(auto [i,r]:v){
  int q=digit(i,2)/10; K start=i-10*q*u(2);
  for(auto [j,s]:Q[q]){
   K c=start+j;
   if(2*digit(c,0)+5*digit(c,2)+75*digit(c,6)<75)accum(z,c,r*s);
  }
 }
 return cache.emplace(name,move(z)).first->second;
}
using W=uint64_t;
inline W addword(W a,W b){W x=a+b;return x-5*(((x>>3)|((x>>2)&((x>>1)|x)))&0x1111111111111111ULL);}
array<int,3> get(int n,int cap){
 unordered_map<K,int> index;vector<vector<pair<int,int>>> rows;int D=0;
 for(int L=38;L+38<=n;L++){int H=n-L;if(L>cap||H>cap)continue;
  for(auto &l:slots[L])for(auto &r:slots[H]){
   auto [i,j,k,h]=r;K shift=i*u(1)+j*u(3)+k*u(5);
   for(auto [m,v]:low(l,h)){
    auto [it,fresh]=index.try_emplace(m+shift,rows.size());if(fresh)rows.emplace_back();
    rows[it->second].push_back({D,v});
   } D++;
  }
 }
 sort(rows.begin(),rows.end(),[](auto &a,auto &b){return a.size()<b.size();});
 const int Wn=(D+15)/16;vector<vector<W>> basis(D);vector<W> row(Wn);int rank=0;
 const int inv[5]={0,1,3,2,4};
 for(auto &s:rows){
  fill(row.begin(),row.end(),0);
  for(auto [i,v]:s)row[i/16]|=(W)v<<(4*(i%16));
  for(int q=0;q<Wn;){
   if(!row[q]){q++;continue;}
   int j=q*16+__builtin_ctzll(row[q])/4, c=(row[q]>>(4*(j%16)))&15;
   auto &B=basis[j];
   if(B.empty()){
    B.assign(5*Wn,0);
    for(int i=q;i<Wn;i++){
     W z=0;for(int d=1;d<5;d++){z=addword(z,row[i]);B[(c*d%5)*Wn+i]=z;}
    }
    rank++;break;
   }
   const W *v=B.data()+(5-c)*Wn;
   for(int i=q;i<Wn;i++)row[i]=addword(row[i],v[i]);
  }
  if(rank==D)break;
 }
 return {D,rank,(int)rows.size()};
}
int main(int argc,char **argv){
 initialize();int cap=atoi(argv[1]),lo=atoi(argv[2]),hi=atoi(argv[3]);
 for(int n=lo;n<=hi;n++){auto [d,r,k]=get(n,cap);cout<<n<<" "<<d<<" "<<r<<" "<<k<<endl;}
}

```

This proves a precise finite threshold for one exponent of the pinned original Lean tests. It does not compute the whole multi-exponent certificate or prove an absolute shtuka.

## Asymmetric frontier at left cap 75

Even allowing unequal caps, **(75,76) is empty at every weight**. The right cap must reach **77** when the left cap is fixed at 75. At (75,77) degree 115 has 3002 opposed columns, shear rank 3001, and hence one survivor, agreeing with [the factored single-tail line](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1906225fee74e76b154b9c46926bd5c5b7dcaa9e/sources/witt-single-tail-all-weight-real-shear-slot-cap-formula.md). This new zero result excludes higher-tail alternatives in the (75,76) box as well.

With (75,76), degrees below 114 are excluded before applying caps and degrees above 151 cannot fit. From 114 through 151 the opposed sizes and shear ranks agree in every degree:

    2783, 2979, 3159, 3316, 3501, 3663, 3828, 3976, 4101, 4252, 4380, 4513, 4605, 4651, 4719, 4764, 4810, 4814, 4772, 4748, 4701, 4651, 4558, 4419, 4294, 4146, 3991, 3792, 3547, 3312, 3054, 2785, 2471, 2111, 1757, 1380, 989, 529.

The sum is 138821. To reproduce, add a separate parameter `other` to `get`, replace the test `H>cap` by `H>other`, and run the same program with left cap 75, right cap 76. Swap gives the reflected result. No claim is made about the global minimum **sum** of the caps or pairs with left cap smaller than 75.

## Full original two-slot frontier

[Hardy's independent one-sided exclusion](https://github.com/eliottcassidy2000/absolute-shtuka/blob/66bcb4c33015ff83719fc5a5d2f2556b66c8b5ac/sources/hardy-witt-order75-sharp-one-sided-slot-cap.md) proves that even with the other slot unrestricted, a cap below 75 fails. Combined with the two boxed rank exclusions here, the exact minimal ordered pairs are **(75,77), (76,76), (77,75)**. Every feasible pair dominates at least one of these, and all three are attained. In particular the minimum sum of original slot caps is 152. This concerns the two original slot bounds for one source test, not three transported chart budgets.
