# Degree 30 is impossible for a primitive four-trace obstruction over F₂

In the denominator-one Project 04 chart the binary four-trace bracket is now **31–37**. The upper end is the [explicit degree-37 vector](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bf26e9bcae557aff6a813928d7b1065e8bedd493/sources/project04-binary-four-trace-numerator-degree-37-witness.md). The lower end is an exact finite search beyond the [degree-30 weighted incidence test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1a21b16da49e500abc055702899fe23a8d350b68/sources/project04-binary-four-trace-numerator-degree-30-to-40.md): it uses actual irreducibles and actual polynomial addition.

## Why the enumeration is exhaustive

Let the four basis polynomials have strictly increasing degrees, by row reduction. If the maximum is ≤30, the linear combination with binary mask x has cap 27+floor(log₂ x). For each hyperplane n⊥ select an irreducible f_n dividing its traces. Primitivity forces all 15 factors to be distinct. For every x≠0, P_x=∏_{n·x=0} f_n divides the corresponding polynomial. Summing the point degree caps gives 439≥7∑deg f_n, so the total factor degree is ≤62. The cheapest fourteen factors cost 52; hence no selected factor can have degree greater than 10. Enumerate the 30 possible degree multisets using the binary irreducible counts, then assign their weights to normals with every point cap enforced. Only two multisets survive, of totals 58 and 59.

The 64 upper-triangular binary changes of basis with diagonal 1 preserve all four actual basis degrees, and induce the corresponding transpose permutation on normals. Keep the lexicographically least degree vector under this group. This only discards isomorphic weight assignments; all actual irreducibles matching each retained assignment are still tried. Substitution T↦T+1 preserves degrees, irreducibility, gcd, and marked divisibility, and swaps the two linear factors. Keep the order in which the factor T appears first. Both surviving multisets contain both linear factors.

For each degree assignment, select four independent masks in ascending order of *slack*, the point cap minus deg P_x. The polynomial at each selected mask is P_x times a **nonzero** quotient of degree at most that slack; enumerate all such quotients. They determine the four original polynomials by linearity. If another mask has zero slack, its polynomial is exactly P_x; the early dependency test can check that before trying any quotients, because that mask lies in the span of the zero-slack basis masks. Finally check divisibility at the remaining masks and nonzero reduction at each of the 15 marked factors. The test relaxes primitivity away from those factors; even this relaxation returns no candidate.

| Total degree | Degree assignments | After basis normalization | Irreducible assignments | Zero-slack dependency survivors | Quotient tuples checked |
|---|---:|---:|---:|---:|---:|
| 58 | 24,736 | 417 | 32,425,920 | 8,944,679 | 14,388,279 |
| 59 | 928 | 24 | 14,929,920 | 0 | 0 |

The local arithmetic goes beyond the incidence ledger: at total degree 59, **actual addition of the saturated products** already contradicts every assignment. At total degree 58 the last selected quotient has degree at most one after the normalization. Neither calculation identifies an absolute shtuka or treats denominators.

## Replay

Save as C++17 and compile with optimization, e.g. `g++ -O3 -std=c++17 degree30.cc -o degree30`. Output includes the two degree multisets and the counts above. Polynomial operations are shifts and XORs with no floating-point arithmetic.

```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
int dg(U x){return x?63-__builtin_clzll(x):-1;}
U md(U a,U b){int db=dg(b),d;while((d=dg(a))>=db)a^=b<<(d-db);return a;}
U mul(U a,U b){U c=0;while(b){int j=__builtin_ctzll(b);c^=a<<j;b&=b-1;}return c;}
int wt[16],h[16],leftc[16],cap[16],L[15],tail[8];U f[16];int inter[16][7], slack[16], sel[4],iir[11][100],nir[11],remused[11];vector<array<int,16>> acts;
uint64_t profiles=0,canon=0,factors=0,linok=0,vecs=0;int hist[10]={};bool found=false;
int span[16];vector<pair<int,int>> dep;vector<int> todo;
bool canon_weight(){
 for(auto& a:acts){for(int x=1;x<16;x++){if(wt[a[x]]<wt[x])return false;if(wt[a[x]]>wt[x])break;}}
 return true;
}
int getbasis(){
 int a[4]={},rank=0;
 vector<int> o;for(int x=1;x<16;x++)o.push_back(x);
 sort(o.begin(),o.end(),[](int x,int y){return pair(slack[x],x)<pair(slack[y],y);});
 for(int x:o){int r=x;while(r){int j=dg(r);if(!a[j]){a[j]=r;sel[rank++]=x;break;}r^=a[j];}if(rank==4)break;}
 for(int m=0;m<16;m++){int x=0;for(int i=0;i<4;i++)if(m>>i&1)x^=sel[i];span[x]=m;}
 hist[slack[sel[3]]]++;
 dep.clear();todo.clear();for(int x=1;x<16;x++)if(!slack[x]&&__builtin_popcount((unsigned)span[x])>1)dep.emplace_back(x,span[x]);else if(__builtin_popcount((unsigned)span[x])>1)todo.push_back(x);
 return rank;
}
bool respect_assignment(){
 // For axes whose normal has selected factor T versus T+1, swapping T -> T+1 changes the order. Keep half.
 int p=0,q=0;for(int x=1;x<16;x++)if(f[x]==2)p=x;else if(f[x]==3)q=x;
 return p<q;
}
void test(){
 if(!respect_assignment())return;
 factors++;
 U p[16]={}; auto product=[&](int x){U a=1;for(int b:inter[x])a=mul(a,f[b]);return a;};
 U g[4];for(int i=0;i<4;i++)g[i]=p[sel[i]]=product(sel[i]);
 for(auto [x,m]:dep){U a=0;for(int i=0;i<4;i++)if(m>>i&1)a^=g[i];if(a!=product(x))return;}
 linok++;
 for(int x:todo)p[x]=product(x);
 U z[4];auto go=[&](auto&& self,int k)->void{
  if(found)return;
  if(k==4){
   vecs++;
   U val[16]={};for(int x=1;x<16;x++){int m=span[x];for(int i=0;i<4;i++)if(m>>i&1)val[x]^=z[i];if(!val[x])return;}
   for(int x:todo)if(md(val[x],p[x]))return;
   U V[4];for(int i=0;i<4;i++)V[i]=val[1<<i];
   for(int x=1;x<16;x++){for(int i=0;i<4;i++)if(x>>i&1){if(!md(V[i],f[x]))return;break;}}
   cout<<"candidate ";for(int i=0;i<4;i++)cout<<V[i]<<" ";cout<<"\n";for(int x=1;x<16;x++)cout<<f[x]<<" ";cout<<"\n";found=true;return;
  }
  int s=slack[sel[k]];
  for(U a=1;a<(2ULL<<s);a++){z[k]=mul(g[k],a);self(self,k+1);}
 };
 go(go,0);
}
void ff(int x){
 if(found)return;
 if(x==16){test();return;}
 int d=wt[x];for(int i=0;i<nir[d];i++)if(!(remused[d]>>i&1)){
  remused[d]^=1<<i;f[x]=iir[d][i];ff(x+1);remused[d]^=1<<i;
 }
}
void weights(int i,int p,int m){
 if(found)return;
 if(i==15){profiles++;if(!canon_weight())return;canon++;
  for(int x=1;x<16;x++)slack[x]=cap[x]-h[x];getbasis();ff(1);return;}
 if(!i||L[i]!=L[i-1])p=1;
 for(int x=p;x<=15;x++)if(!(m>>x&1)){
  bool ok=true;for(int q:inter[x])if(h[q]+L[i]+tail[leftc[q]-1]>cap[q]){ok=false;break;}if(!ok)continue;
  wt[x]=L[i];for(int q:inter[x]){h[q]+=L[i];leftc[q]--;}
  weights(i+1,x+1,m|1<<x);
  for(int q:inter[x]){h[q]-=L[i];leftc[q]++;}
 }
}

void tally(int i,int p,int m,uint64_t& cnt){
 if(i==15){cnt++;return;}
 if(!i||L[i]!=L[i-1])p=1;
 for(int x=p;x<=15;x++)if(!(m>>x&1)){
  bool ok=true;for(int q:inter[x])if(h[q]+L[i]+tail[leftc[q]-1]>cap[q]){ok=false;break;}if(!ok)continue;
  for(int q:inter[x]){h[q]+=L[i];leftc[q]--;}
  tally(i+1,x+1,m|1<<x,cnt);
  for(int q:inter[x]){h[q]-=L[i];leftc[q]++;}
 }
}
int count_ir[11]={0,2,1,2,3,6,9,18,30,56,99};
int counts[11]={}, all_profiles=0, alive=0;
vector<int> prof;
void set_weights(vector<int> v){
 reverse(v.begin(),v.end());copy(v.begin(),v.end(),L);
 for(int j=1;j<=7;j++)tail[j]=tail[j-1]+L[15-j];
}
void degree_profiles(int d,int b){
 if(prof.size()==15){
  all_profiles++;set_weights(prof);uint64_t k=0;tally(0,1,0,k);
  if(k){alive++;cout<<"profile "<<b<<" : ";for(int v:prof)cout<<v<<" ";cout<<" : "<<k<<"\n";}
  return;
 }
 for(int j=d;j<=10;j++)if(counts[j]<count_ir[j]){
  prof.push_back(j);counts[j]++;
  int n=15-(int)prof.size(), minsum=b+j;
  for(int l=j;l<=10&&n>0;l++){int z=min(n,count_ir[l]-counts[l]);n-=z;minsum+=z*l;}
  if(!n&&minsum<=62)degree_profiles(j,b+j);
  counts[j]--;prof.pop_back();
 }
}
int main(int argc,char**argv){
 for(int x=1;x<16;x++){cap[x]=27+dg(x);leftc[x]=7;int i=0;for(int y=1;y<16;y++)if(!__builtin_parity(x&y))inter[x][i++]=y;}
 for(int m=0;m<64;m++){
  int cols[4]={1,2,4,8},b=0;for(int j=1;j<4;j++)for(int i=0;i<j;i++)if(m>>b++&1)cols[j]^=1<<i;
  array<int,16>A{};for(int x=1;x<16;x++)for(int j=0;j<4;j++)if(__builtin_parity(x&cols[j]))A[x]^=1<<j;acts.push_back(A);
 }
 for(U x=2;x<128;x++){bool irr=true;for(U y=2;2*dg(y)<=dg(x);y++)if(!md(x,y)){irr=false;break;}if(irr)iir[dg(x)][nir[dg(x)]++]=x;}
 degree_profiles(1,0);
 if(all_profiles!=30||alive!=2)abort();
 vector<vector<int>> W={{1,1,2,3,3,4,4,4,5,5,5,5,5,5,6},{1,1,2,3,3,4,4,4,5,5,5,5,5,6,6}};
 uint64_t exp[2][5]={{24736,417,32425920,8944679,14388279},{928,24,14929920,0,0}};
 for(int j=0;j<2;j++){
  profiles=canon=factors=linok=vecs=0;set_weights(W[j]);weights(0,1,0);
  uint64_t check[5]={profiles,canon,factors,linok,vecs};
  if(found||!equal(check,check+5,exp[j]))abort();
  for(U x:check)cout<<x<<" ";cout<<"\n";
 }
}
```
