# The ternary three-trace obstruction cannot occur at degree 11

The [weighted-incidence lower bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/108638a96e7e39a18f2d14331ac6f9ede76d4fff/sources/project04-ternary-three-trace-numerator-degree-11-to-17.md) excluded degree 10 but admitted abstract degree assignments at 11. At degree 11, the actual polynomial constraints rule them all out. Combined with the [degree-15 witness](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3b63a6d87d4f25806b18ac36261a148608b96680/sources/project04-ternary-three-trace-numerator-degree-15-witness.md), the bracket is **12–15**.

## Exact slicing by two coordinate polynomials

Move to an invertible row basis with monic polynomials A,B,C of strictly increasing degrees. At cap 11, deg A≤9 and deg B≤10. This leaves the requirement to realize all projective directions unchanged. The direction (0,0,1) requires a common irreducible of A and B. Write G for the set of their common irreducibles.

Project the other twelve directions onto the four points of PG(1,3) in (A,B). The sector polynomials are A, B, A+B and B−A. An irreducible in one of these sectors but not in G sees a nonzero known coordinate (use B in the A-sector and A elsewhere). The three projective directions over this sector require distinct irreducibles at which C equals respectively zero, that known coordinate, and twice that coordinate. Thus every sector needs at least three distinct factors outside G, and the twelve factors selected in all four sectors are pairwise different.

Sieve the actual monic A,B by these necessary tests. For each surviving pair, take the two sectors with largest sums of degrees of their three cheapest eligible factors. The twelve cheapest distinct ternary irreducibles have total degree 27, so these two sector sums together are at least 14, greater than the degree cap. For each choice of three factors in each of those two sectors and each pair of assignments of 0,1,2, the six CRT residues fix at most one candidate C of degree at most 11. Check its degree against B, check that it shares no irreducible in G, and require all three scalar classes in each of the other two sectors. No coefficient-curvature assumption, degree multiset restriction, or sampling is used.

The census yields 44,970 surviving ordered pairs A,B and 44,970 choices of the two triples of irreducibles. The residue permutations leave 1,836 CRT representatives with degree above B and at most 11. None passes the remaining conditions. Using arithmetic on base-3 coefficient masks affects representation only.

## Replay

Compile the following with C++17 and run without arguments. The irreducible sieve progresses by degree, marking all monic multiples of each irreducible, including itself.

```cpp
#include <bits/stdc++.h>
using namespace std;
using I=uint32_t;
int p3[13]={1};
int add6[729][729],neg6[729];
int add(int a,int b){return add6[a%729][b%729]+729*add6[a/729][b/729];}
int neg(int a){return neg6[a%729]+729*neg6[a/729];}
int deg(int a){return upper_bound(p3,p3+13,a)-p3-1;}
int norm(int a){return a&&a/p3[deg(a)]==2?neg(a):a;}
int mul(int a,int b){int c=0,t=1;for(;b;b/=3,t*=3){int z=b%3;if(z)c=add(c,(z==1?a:neg(a))*t);}return c;}

using U=uint64_t;
U pw[32]={1};
U plusU(U a,U b){U out=0,m=1;while(a||b){out+=m*add6[a%729][b%729];a/=729;b/=729;m*=729;}return out;}
U negU(U a){U out=0,m=1;while(a){out+=m*neg6[a%729];a/=729;m*=729;}return out;}
int dg(U a){return upper_bound(pw,pw+32,a)-pw-1;}
U times(U a,U b){U c=0,t=1;for(;b;b/=3,t*=3){int z=b%3;if(z)c=plusU(c,(z==1?a:negU(a))*t);}return c;}
pair<U,U> divU(U a,U b){U Q=0;int d=dg(b);while(a>=pw[d]){int s=dg(a)-d,z=(a/pw[s+d])*(b/pw[d])%3;Q+=pw[s]*z;a=plusU(a,(z==1?negU(b):b)*pw[s]);}return {Q,a};}
U modU(U a,U f){return divU(a,f).second;}
U power(U a,U e,U f){U z=1;for(;e;e>>=1,a=modU(times(a,a),f))if(e&1)z=modU(times(a,z),f);return z;}
vector<array<int,3>> tuples(vector<int> a){vector<array<int,3>>out;for(int i=0;i<(int)a.size();i++)for(int j=i+1;j<(int)a.size();j++)for(int l=j+1;l<(int)a.size();l++)out.push_back({a[i],a[j],a[l]});return out;}
int main(){
 int D=11; for(int i=1;i<13;i++)p3[i]=p3[i-1]*3;for(int i=1;i<32;i++)pw[i]=pw[i-1]*3;
 for(int a=0;a<729;a++)for(int b=0;b<729;b++){int x=a,y=b,n=1,c=0;for(int j=0;j<6;j++){c+=((x+y)%3)*n;x/=3;y/=3;n*=3;}add6[a][b]=c;if(!c)neg6[a]=b;}
 int N=p3[D+1];vector<vector<int>>fac(N);
 for(int d=1;d<=D;d++)for(int g=p3[d];g<2*p3[d];g++)if(fac[g].empty())
 for(int e=0;e+d<=D;e++)for(int q=p3[e];q<2*p3[e];q++)fac[mul(g,q)].push_back(g);
 vector<int>A,B;for(int x=1;x<2*p3[D];x++)if(norm(x)==x&&fac[x].size()>=4){B.push_back(x);if(deg(x)<=D-2)A.push_back(x);}
 long long pairs=0,choices=0,shorts=0;
 for(int a:A)for(int b:B)if(deg(b)>deg(a)&&deg(b)<=D-1){
  const auto &fa=fac[a],&fb=fac[b];vector<int>G;set_intersection(fa.begin(),fa.end(),fb.begin(),fb.end(),back_inserter(G));if(G.empty())continue;
  int p=add(a,b),q=add(b,neg(a));
  const int C[4]={a,b,p,q}; const int Base[4]={b,a,a,a}; 
  if(min({fa.size(),fb.size(),fac[p].size(),fac[q].size()})<G.size()+3)continue;
  pairs++;
  vector<int>R[4];vector<pair<int,int>> best;
  for(int j=0;j<4;j++){set_difference(fac[C[j]].begin(),fac[C[j]].end(),G.begin(),G.end(),back_inserter(R[j]));best.push_back({deg(R[j][0])+deg(R[j][1])+deg(R[j][2]),j});}
  sort(best.rbegin(),best.rend());
  if(best[0].first+best[1].first<=D)throw logic_error("CRT modulus too small"); 
  int s=best[0].second,t=best[1].second;
  int perms[6][2]={{0,1},{0,2},{1,0},{1,2},{2,0},{2,1}};
  for(auto X:tuples(R[s]))for(auto Y:tuples(R[t])){
   choices++;
   U f[6];for(int j=0;j<3;j++){f[j]=X[j];f[3+j]=Y[j];}
   U M=1,terms[6];for(auto g:f)M=times(M,g);
   for(int j=0;j<6;j++){
    U m=divU(M,f[j]).first,v=power(modU(m,f[j]),pw[dg(f[j])]-2,f[j]);
    terms[j]=times(m,modU(times(v,modU(Base[j<3?s:t],f[j])),f[j]));
   }
   for(auto &p0:perms)for(auto &p1:perms){
    U c=plusU(plusU(terms[p0[0]],negU(terms[p0[1]])),plusU(terms[3+p1[0]],negU(terms[3+p1[1]])));
    if(c<pw[deg(b)+1]||c>=pw[D+1])continue;
    shorts++;
    bool valid=true;
    for(int g:G)if(modU(c,g)==0){valid=false;break;}
    if(!valid)continue;
    for(int j=0;j<4;j++)if(j!=s&&j!=t){
     int mask=0;for(int g:R[j]){U v=modU(c,g),w=modU(Base[j],g);if(v==0)mask|=1;else if(v==w)mask|=2;else if(v==negU(w))mask|=4;}
     if(mask!=7)valid=false;
    }
    if(valid)throw logic_error("unexpected witness");
   }
  }
 }
 if(pairs!=44970||choices!=44970||shorts!=1836)throw logic_error("census");
 cout<<pairs<<" "<<choices<<" "<<shorts<<"\n";
}
```

This excludes a finite local polynomial obstruction, not a global shtuka.
