# Reproducing the 10/51 one-bit extension compiler

Regenerate the entire [11/56 certificate](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f7176149d42264407373db025037a21d621ce7ae/research/code/euclid_apex56_replay_sources.md) and keep its output in the next subdirectory and generic guard/menu executables in its parent. Save the following files in next57 below next. This code reuses every certified 5/26 and 10/51 branch; only old six-plus-five targets are retested. The commands are serial where the width-30 badset would otherwise create large concurrent memory use.

```sh
cd next
mkdir -p next57
g++ -O3 -fopenmp -std=c++17 next57/diff29.cpp -o next57/diff29
for f in extend rescue29instant; do g++ -O3 -std=c++17 next57/$f.cpp -o next57/$f; done
g++ -O3 -fopenmp -std=c++17 next57/verify57.cpp -o next57/verify57
OMP_NUM_THREADS=8 next57/diff29
for j in $(seq 0 5); do
 next57/extend 28 29 rescue28_$j.txt next57/extended28_$j
 ../guard 23 28 28 next57/extended28_$j.fail next57/g23_$j
 ../guard 22 29 28 next57/g23_$j.fail next57/g22_$j
 ../menu 22 29 28 next57/g22_$j.fail next57/m22_$j
 ../menu 21 30 28 next57/m22_$j.fail next57/m21_$j
done
cd next57
for n in extended28 g23 g22 m22 m21; do cat ${n}_*.txt > $n.txt; cat ${n}_*.fail > $n.fail; done
python - <<'PY'
a=list(map(int,open('m21.fail').read().split()))
open('last29.txt','w').write('\n'.join(str(x+(e<<28)) for x in a for e in range(2))+'\n')
PY
../../menu 22 29 29 last29.txt final22
../../menu 21 30 29 final22.fail final21
./rescue29instant 29 final21.fail finalrescue29
cd ..
next57/extend 29 28 rescue29.txt next57/old29
../menu 22 29 29 next57/old29.fail next57/o29m22
../menu 21 30 29 next57/o29m22.fail next57/o29m21
next57/extend 30 27 rescue30.txt next57/old30
../menu 22 29 30 next57/old30.fail next57/o30m22
../menu 21 30 30 next57/o30m22.fail next57/o30m21
cd next57
OMP_NUM_THREADS=8 ./verify57
python verifyphysical57.py
```

The width29 difference transform uses exact signed 64-bit arithmetic. For an indicator of a set of size b on a group of size N, the squared Walsh transform has sum N*b by Parseval; all partial inverse sums are bounded by this, here 2^29*17,341,963<2^63. The output is the exact badset XOR support, not a probabilistic filter.


## diff29.cpp

```cpp
#include <bits/stdc++.h>
using namespace std; using U=uint64_t;using I=int64_t;
U mul(U a,U b) {U r=0;while(b){if(b&1)r^=a;a<<=1;b>>=1;}return r;}
vector<U> gs(int K,int w){U A=1;for(int i=3;i<w;i++)A|=1ull<<i;U m=(1ull<<w)-1;vector<U> g={1,A,mul(A,A)&m};for(int l=3;l<K;l++)g.push_back((mul(A^2,g[l-1])^mul(A<<1,g[l-2])^(g[l-3]<<3))&m);return g;}
void wht(vector<I>&a){size_t N=a.size();for(size_t h=1;h<N;h*=2){
#pragma omp parallel for schedule(static)
for(size_t k=0;k<N/2;k++){size_t j=((k&~(h-1))<<1)+(k&(h-1)); I x=a[j],y=a[j+h];a[j]=x+y;a[j+h]=x-y;}}}
int main(){int w=29,N=1<<w; vector<I>a(N);ifstream f("/tmp/shannon_apex_bad29.bin",ios::binary);int x;while(f.read((char*)&x,4))a[x]=1;wht(a);for(auto &v:a)v=v*v;wht(a);vector<uint8_t> F(N);long count=0;for(int i=0;i<N;i++){if(a[i]<0||a[i]%N)throw runtime_error("nonexact xor");F[i]=a[i]!=0;count+=F[i];}cerr<<"bad diff "<<count<<endl;ofstream f2("/tmp/shannon_apex_diff29.bin",ios::binary);f2.write((char*)F.data(),F.size());}
```

## extend.cpp

```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
U mul(U a,U b){U r=0;while(b){if(b&1)r^=a;a<<=1;b>>=1;}return r;}
vector<U> gs(int K,int w){U A=1;for(int i=3;i<w;i++)A|=1ull<<i;U m=(1ull<<w)-1;vector<U>g={1,A,mul(A,A)&m};for(int l=3;l<K;l++)g.push_back((mul(A^2,g[l-1])^mul(A<<1,g[l-2])^(g[l-3]<<3))&m);return g;}
template<class T> vector<T> read(string fn){ifstream f(fn,ios::binary|ios::ate);auto n=f.tellg();f.seekg(0);vector<T>a(n/sizeof(T));f.read((char*)a.data(),n);return a;}
struct Col{U full;int v,l,i;};
int main(int argc,char**argv){int p=argc>1?atoi(argv[1]):27,t=atoi(argv[2]),K=56,mask=(1<<p)-1,tm=(1<<t)-1;auto g=gs(K,58);auto F=read<uint8_t>("/tmp/shannon_apex_diff"+to_string(t)+".bin");struct Old{int b;array<pair<int,int>,12> ed;};vector<Old>bads;ifstream ff(argv[3]);Old old;int dd;while(ff>>old.b>>dd){for(auto &e:old.ed)ff>>e.first>>e.second;bads.push_back(old);}vector<Col>C{{0,0,-1,-1}};vector<vector<Col>>vars(1);unordered_map<int,int>idx{{0,0}};
for(int i=0;i<p;i++)for(int l=0;l<K;l++){U full=(g[l]<<i)&((1ull<<(p+t))-1);int v=full&mask;int h;if(!idx.count(v)){h=C.size();idx[v]=h;C.push_back({full,v,l,i});vars.push_back({});}else h=idx[v];if(!vars[h].empty()&&find_if(vars[h].begin(),vars[h].end(),[&](Col z){return z.full==full;})!=vars[h].end())continue;vars[h].push_back({full,v,l,i});}
int n=C.size();unordered_map<int,array<int,2>> tri;tri.reserve(7000000);for(int i=0;i<n;i++)for(int j=i;j<n;j++)for(int k=j;k<n;k++){int v=C[i].v^C[j].v^C[k].v,code=i|(j<<9)|(k<<18);auto it=tri.find(v);if(it==tri.end())tri.emplace(v,array<int,2>{code,-1});else if(it->second[1]<0)it->second[1]=code;}
cerr<<"bank "<<n-1<<" triple "<<tri.size()<<endl;ofstream out(string(argv[4])+".txt"),fail(string(argv[4])+".fail");int done=0,miss=0;uint32_t seed=123456789;auto rnd=[&](){seed=1664525u*seed+1013904223u;return seed;};int reused=0;for(auto old:bads){int target=old.b;vector<pair<int,array<Col,6>>> prev;unordered_set<int>seen;bool found=false;
auto visit=[&](array<Col,6> ed){U ful=0;for(auto c:ed)ful^=c.full;if((ful&mask)!=target)throw runtime_error("badprefix");int tail=(ful>>p)&tm;if(!seen.insert(tail).second)return;for(int k=0;k<(int)prev.size();k++){int d=tail^prev[k].first;if(!F[d]){out<<target<<' '<<d;for(auto c:prev[k].second)out<<' '<<c.l<<' '<<c.i;for(auto c:ed)out<<' '<<c.l<<' '<<c.i;out<<'\n';found=true;return;}}if(prev.size()<128)prev.push_back({tail,ed});};
for(int k=0;k<2&&!found;k++){array<Col,6> ed;for(int i=0;i<6;i++){auto [l,j]=old.ed[k*6+i];U u=l<0?0ull:((g[l]<<j)&((1ull<<(p+t))-1));ed[i]={u,int(u&mask),l,j};}visit(ed);}if(found)reused++;for(int q=0;q<30000&&!found;q++){int i=rnd()%n,j=rnd()%n,k=rnd()%n;int v=target^C[i].v^C[j].v^C[k].v;auto it=tri.find(v);if(it==tri.end())continue;for(int code:it->second){if(code<0||found)break;array<int,6> ids={i,j,k,code&511,(code>>9)&511,(code>>18)&511};array<Col,6> ed;for(int s=0;s<6;s++)ed[s]=C[ids[s]];visit(ed);for(int s=0;s<6&&!found;s++)for(auto alt:vars[ids[s]]){if(found)break;auto ee=ed;ee[s]=alt;visit(ee);}}}
if(found)done++;else{miss++;fail<<target<<'\n';}if((done+miss)%1000==0)cerr<<done<<" "<<miss<<endl;}
cerr<<"FINAL "<<done<<" "<<miss<<" reused "<<reused<<endl;
}
```

## rescue29instant.cpp

```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
U mul(U a,U b){U r=0;while(b){if(b&1)r^=a;a<<=1;b>>=1;}return r;}
vector<U> gs(int K,int w){U A=1;for(int i=3;i<w;i++)A|=1ull<<i;U m=(1ull<<w)-1;vector<U>g={1,A,mul(A,A)&m};for(int l=3;l<K;l++)g.push_back((mul(A^2,g[l-1])^mul(A<<1,g[l-2])^(g[l-3]<<3))&m);return g;}
template<class T> vector<T> read(string fn){ifstream f(fn,ios::binary|ios::ate);auto n=f.tellg();f.seekg(0);vector<T>a(n/sizeof(T));f.read((char*)a.data(),n);return a;}
struct Col{U full;int v,l,i;};
int main(int argc,char**argv){int p=argc>1?atoi(argv[1]):27,t=28,K=56,mask=(1<<p)-1,tm=(1<<t)-1;auto g=gs(K,58);auto F=read<uint8_t>("/tmp/shannon_apex_diff28.bin");vector<int>bads;ifstream ff(argv[2]);int b;while(ff>>b)bads.push_back(b);vector<Col>C{{0,0,-1,-1}};vector<vector<Col>>vars(1);unordered_map<int,int>idx{{0,0}};
for(int i=0;i<p;i++)for(int l=0;l<K;l++){U full=(g[l]<<i)&((1ull<<(p+t))-1);int v=full&mask;int h;if(!idx.count(v)){h=C.size();idx[v]=h;C.push_back({full,v,l,i});vars.push_back({});}else h=idx[v];if(!vars[h].empty()&&find_if(vars[h].begin(),vars[h].end(),[&](Col z){return z.full==full;})!=vars[h].end())continue;vars[h].push_back({full,v,l,i});}
int n=C.size();unordered_map<int,array<int,2>> tri;tri.reserve(7000000);for(int i=0;i<n;i++)for(int j=i;j<n;j++)for(int k=j;k<n;k++){int v=C[i].v^C[j].v^C[k].v,code=i|(j<<9)|(k<<18);auto it=tri.find(v);if(it==tri.end())tri.emplace(v,array<int,2>{code,-1});else if(it->second[1]<0)it->second[1]=code;}
cerr<<"bank "<<n-1<<" triple "<<tri.size()<<endl;ofstream out(string(argv[3])+".txt"),fail(string(argv[3])+".fail");int done=0,miss=0;uint32_t seed=123456789;auto rnd=[&](){seed=1664525u*seed+1013904223u;return seed;};for(int b:bads)for(int e=0;e<1;e++){int target=b;vector<pair<int,array<Col,6>>> prev;unordered_set<int>seen;bool found=false;
auto visit=[&](array<Col,6> ed){U ful=0;for(auto c:ed)ful^=c.full;if((ful&mask)!=target)throw runtime_error("badprefix");int tail=(ful>>p)&tm;if(!seen.insert(tail).second)return;for(int k=0;k<(int)prev.size();k++){int d=tail^prev[k].first;if(!F[d]){out<<target<<' '<<d;for(auto c:prev[k].second)out<<' '<<c.l<<' '<<c.i;for(auto c:ed)out<<' '<<c.l<<' '<<c.i;out<<'\n';found=true;return;}}if(prev.size()<128)prev.push_back({tail,ed});};
for(int q=0;q<300000&&!found;q++){int i=rnd()%n,j=rnd()%n,k=rnd()%n;int v=target^C[i].v^C[j].v^C[k].v;auto it=tri.find(v);if(it==tri.end())continue;for(int code:it->second){if(code<0||found)break;array<int,6> ids={i,j,k,code&511,(code>>9)&511,(code>>18)&511};array<Col,6> ed;for(int s=0;s<6;s++)ed[s]=C[ids[s]];visit(ed);for(int s=0;s<6&&!found;s++)for(auto alt:vars[ids[s]]){if(found)break;auto ee=ed;ee[s]=alt;visit(ee);}}}
if(found)done++;else{miss++;fail<<target<<'\n';}if((done+miss)%1000==0)cerr<<done<<" "<<miss<<endl;}
cerr<<"FINAL "<<done<<" "<<miss<<endl;
}
```

## verify57.cpp

```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
U mul(U a,U b){U r=0;while(b){if(b&1)r^=a;a<<=1;b>>=1;}return r;}
vector<U> gs(int K,int w){U A=1;for(int i=3;i<w;i++)A|=1ull<<i;U m=(1ull<<w)-1;vector<U>g={1,A,mul(A,A)&m};for(int l=3;l<K;l++)g.push_back((mul(A^2,g[l-1])^mul(A<<1,g[l-2])^(g[l-3]<<3))&m);return g;}
template<class T>vector<T> read(string fn){ifstream f(fn,ios::binary|ios::ate);if(!f)throw runtime_error(fn);auto n=f.tellg();f.seekg(0);vector<T>a(n/sizeof(T));f.read((char*)a.data(),n);return a;}
void ck(bool x,string msg){if(!x)throw runtime_error(msg);}
set<int> file_set(string fn){ifstream f(fn);ck(bool(f),fn);set<int>a;int b;while(f>>b)ck(a.insert(b).second,"dup fail");return a;}
vector<U> g=gs(56,58);
struct Data{vector<int> list;vector<uint8_t> B,F;map<int,vector<vector<int>>> parts;Data(int w,bool diff){list=read<int>("/tmp/shannon_apex_bad"+to_string(w)+".bin");B.resize(1ull<<w);for(int x:list)B[x]=1;if(diff)F=read<uint8_t>("/tmp/shannon_apex_diff"+to_string(w)+".bin");}
vector<int>&part(int k,int r){if(!parts.count(k)){vector<vector<int>> a(1<<k);for(int x:list)a[x&((1<<k)-1)].push_back(x);parts.emplace(k,move(a));}return parts[k][r];}};
U full(istringstream& row,int p,int edits){U u=0;for(int j=0;j<edits;j++){int l,i;ck(bool(row>>l>>i),"read cols");if(l<0){ck(l==-1&&i==-1,"zero");continue;}ck(l<56&&i>=0&&i<p,"port");u^=g[l]<<i;}return u;}
set<int> pairs(string fn,int p,int t,int k,set<int>expected,Data& d){ifstream f(fn+".txt");ck(bool(f),fn);string line;int checked=0,cond=0;vector<pair<int,int>> pending;while(getline(f,line)){istringstream row(line);int b,diff,flag,r;ck(bool(row>>b>>diff>>flag>>r),"header");ck(expected.erase(b)==1,"unexpected pair "+fn);U u=full(row,p,5),v=full(row,p,5);int excess;ck(!(row>>excess),"extra");U pm=(1ull<<p)-1,tm=(1ull<<t)-1,km=(1ull<<k)-1;ck((u&pm)==(U(b)&pm)&&(v&pm)==(U(b)&pm),"prefix");ck((((u^v)>>p)&tm)==diff,"delta");ck((((u>>p)^(b>>p))&km)==r,"phase");ck(flag==(d.F.empty()?1:d.F[diff]),"diff flag");if(flag){pending.emplace_back(r,diff);cond++;}checked++;}if(!pending.empty()){d.part(k,0);auto &parts=d.parts.at(k);int badcount=0;
#pragma omp parallel for schedule(dynamic,16) reduction(+:badcount)
for(size_t i=0;i<pending.size();i++){auto [r,df]=pending[i];for(int x:parts[r])if(d.B[x^df]){badcount++;break;}}ck(!badcount,"bad conditioned");}ck(file_set(fn+".fail")==expected,"fail partition");cout<<fn<<" pairs "<<checked<<" cond "<<cond<<" residual "<<expected.size()<<endl;return expected;}
set<int> menus(string fn,int p,int t,int k,set<int> expected,Data&d){ifstream f(fn+".txt");ck(bool(f),fn);string line;int checked=0,maxmenu=0;U pm=(1ull<<p)-1,tm=(1ull<<t)-1,km=(1ull<<k)-1;while(getline(f,line)){istringstream row(line);int b,n;ck(bool(row>>b>>n)&&n>=1,"menu header");ck(expected.erase(b)==1,"unexpected menu");vector<int> tails;for(int i=0;i<n;i++){U u=full(row,p,5);ck((u&pm)==(U(b)&pm),"menu prefix");tails.push_back((u>>p)&tm);}int excess;ck(!(row>>excess),"extra");int r=((b>>p)^tails[0])&km;for(int x:d.part(k,r)){bool good=false;for(int v:tails)if(!d.B[x^tails[0]^v]){good=true;break;}ck(good,"hostile menu");}checked++;maxmenu=max(maxmenu,n);}ck(file_set(fn+".fail")==expected,"menu fail partition");cout<<fn<<" menus "<<checked<<" max "<<maxmenu<<" residual "<<expected.size()<<endl;return expected;}

set<int> rescue(string fn,int p,int t,int parentWidth,set<int>a,Data&d){set<int> ex;for(int x:a)for(int e=0;e<(1<<(p-parentWidth));e++)ex.insert(x+(e<<parentWidth));int total=ex.size(),num=0;ifstream f(fn+".txt");string line;while(getline(f,line)){istringstream row(line);int b,diff;ck(bool(row>>b>>diff)&&ex.erase(b)==1,"rescue target");U u=full(row,p,6),v=full(row,p,6);ck((u&((1ull<<p)-1))==U(b)&&(v&((1ull<<p)-1))==U(b),"rescue prefix");ck((((u^v)>>p)&((1ull<<t)-1))==diff&&!d.F[diff],"rescue guard");int excess;ck(!(row>>excess),"rescue extra");num++;}ck(file_set(fn+".fail")==ex,"rescue fail partition");cout<<fn<<" rescue "<<num<<"/"<<total<<" residual "<<ex.size()<<endl;return ex;}

set<int> targets(string fn){ifstream f(fn);ck(bool(f),fn);set<int>a;string line;while(getline(f,line)){istringstream row(line);int b;ck(bool(row>>b)&&a.insert(b).second,"target");}return a;}
int main(){Data b27(27,true),b28(28,true),b29(29,true),b30(30,false);set<int>a=targets("../rescue28.txt");ck(a.size()==52032,"old28");
a=rescue("extended28",28,29,28,a,b29);
a=pairs("g23",23,28,5,a,b28);a=pairs("g22",22,29,6,a,b29);a=menus("m22",22,29,6,a,b29);a=menus("m21",21,30,7,a,b30);
set<int> ext;for(int x:a){ext.insert(x);ext.insert(x+(1<<28));}
ext=menus("final22",22,29,7,ext,b29);ext=menus("final21",21,30,8,ext,b30);ext=rescue("finalrescue29",29,28,29,ext,b28);ck(ext.empty(),"last28");
a=targets("../rescue29.txt");ck(a.size()==988,"old29");a=rescue("old29",29,28,29,a,b28);a=menus("o29m22",22,29,7,a,b29);a=menus("o29m21",21,30,8,a,b30);ck(a.empty(),"last29");
a=targets("../rescue30.txt");ck(a.size()==76,"old30");a=rescue("old30",30,27,30,a,b27);a=menus("o30m22",22,29,8,a,b29);a=menus("o30m21",21,30,9,a,b30);ck(a.empty(),"last30");
cout<<"COMPLETE 10/51"<<endl;}
```

## verifyphysical57.py

```python
from pathlib import Path
from array import array
from hashlib import sha256
def loadint(w):
 a=array('I');a.frombytes(Path(f'/tmp/shannon_apex_bad{w}.bin').read_bytes());return list(a)
def mul(a,b):
 r=0
 while b:
  if b&1:r^=a
  a<<=1;b>>=1
 return r
K=56;w=58;A=1+sum(1<<k for k in range(3,w));mask=(1<<w)-1
G=[1,A,mul(A,A)&mask]
for l in range(3,K):G.append((mul(A^2,G[-1])^mul(A<<1,G[-2])^(G[-3]<<3))&mask)
D=[1,2,4]
for i in range(3,230):D.append((D[-1]<<1)^D[-1]^(D[-2]<<1)^D[-3])
count=0
for T in [120,190]:
 for l in range(K):
  for i in range(57):
   s=T-i;P=mul(D[l],D[s-l]);v=0
   for k in range(s,T-57,-1):
    if (P>>k)&1:P^=D[k];v|=1<<(T-k)
   assert v==((G[l]<<i)&((1<<57)-1));count+=1

print("physical",count)
```
