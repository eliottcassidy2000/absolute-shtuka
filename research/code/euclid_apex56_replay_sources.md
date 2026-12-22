# Sub-one-fifth common-apex replay: 11/56

First regenerate widths 25-29 and differences 26-28 and compile guard/menu from [the one-fifth source bundle](https://github.com/eliottcassidy2000/absolute-shtuka/blob/132c73bdaec4b1cbc547f0e271ad137f2170fee3/research/code/euclid_apex50_replay_sources.md). Keep those programs in the parent directory and create a subdirectory next. Save guardfast.cpp in the parent; other files below in next. The batch search is deterministic per shard. It uses six shards to accelerate independent literal-certificate searches, not to change search budget or correctness. A sequential run consumes less memory.

```sh
mkdir -p next
g++ -O3 -std=c++17 guardfast.cpp -o guardfast
for f in guard29 rescue28 rescue29 rescue30; do g++ -O3 -std=c++17 next/$f.cpp -o next/$f; done
g++ -O3 -fopenmp -std=c++17 next/census30mod.cpp -o next/census30mod
g++ -O3 -fopenmp -std=c++17 next/verify56.cpp -o next/verify56
OMP_NUM_THREADS=8 next/census30mod
python - <<'PY'
from array import array
a=array('I');a.frombytes(open('/tmp/shannon_apex_bad26.bin','rb').read())
for j in range(6):
 open(f'next/b26_{j}.txt','w').write('\n'.join(map(str,a[j::6]))+'\n')
PY
for j in $(seq 0 5); do (
 ./guard 24 27 26 next/b26_$j.txt next/p24t27_$j
 ./guardfast 25 26 26 next/p24t27_$j.fail next/p25t26_$j
 ./guard 23 28 26 next/p25t26_$j.fail next/p23t28_$j
 next/rescue28 28 next/p23t28_$j.fail next/rescue28_$j
 ./guard 23 28 28 next/rescue28_$j.fail next/p23b_$j
 next/guard29 22 29 28 next/p23b_$j.fail next/p22t29_$j
 ./menu 22 29 28 next/p22t29_$j.fail next/menu22_$j
 next/rescue29 29 next/menu22_$j.fail next/rescue29_$j
 ./menu 23 28 29 next/rescue29_$j.fail next/m23b_$j
 ./menu 24 27 29 next/m23b_$j.fail next/m24b_$j
 ./menu 22 29 29 next/m24b_$j.fail next/m22b_$j
) & done
wait
cd next
for n in p24t27 p25t26 p23t28 rescue28 p23b p22t29 menu22 rescue29 m23b m24b m22b; do cat ${n}_*.txt > $n.txt; cat ${n}_*.fail > $n.fail; done
cp m22b.fail last29.fail
./rescue30 30 last29.fail rescue30
../menu 22 29 30 rescue30.fail m22c
../menu 23 28 30 m22c.fail m23c
../menu 24 27 30 m23c.fail m24c
../menu 21 30 30 m24c.fail m21c
OMP_NUM_THREADS=8 ./verify56
python verifyphysical56.py
```

Width 30 uses two exact modular Walsh transforms with prime moduli 1000000007 and 1000000009. The ordered five-sum coefficient is at most 433^5, smaller than their product, and the inverse scaling 2^30 is invertible modulo both. Thus zero in both residues is equivalent to an actual zero coefficient; no probabilistic hash or floating FFT is used. Memory is roughly 4.5 GB for the modular array and residue bitset. The independent verifier reads exact badset membership and checks every actual chosen guard and every required extension.

## guardfast.cpp

```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using I=int64_t;
U mul(U a,U b){U r=0;while(b){if(b&1)r^=a;a<<=1;b>>=1;}return r;}
vector<U> gs(int K,int w){U A=1;for(int i=3;i<w;i++)A|=1ull<<i;U m=(1ull<<w)-1;vector<U>g={1,A,mul(A,A)&m};for(int l=3;l<K;l++)g.push_back((mul(A^2,g[l-1])^mul(A<<1,g[l-2])^(g[l-3]<<3))&m);return g;}
template<class T> vector<T> read(string fn){ifstream f(fn,ios::binary|ios::ate);auto n=f.tellg();f.seekg(0);vector<T>a(n/sizeof(T));f.read((char*)a.data(),n);return a;}
struct Col{U full;int v,l,i;};
int main(int argc,char**argv){int p=atoi(argv[1]),t=atoi(argv[2]),knownWidth=atoi(argv[3]),K=56,mask=(1<<p)-1,tm=(1<<t)-1;auto g=gs(K,56);vector<int>B;if(string(argv[4])=="all")B=read<int>("/tmp/shannon_apex_bad25.bin");else{ifstream f(argv[4]);int x;while(f>>x)B.push_back(x);}auto B2=read<int>("/tmp/shannon_apex_bad"+to_string(t)+".bin");auto F=read<uint8_t>("/tmp/shannon_apex_diff"+to_string(t)+".bin");vector<uint8_t>bad(1<<t);int pm=(1<<(knownWidth-p))-1;vector<vector<int>> parts(pm+1);for(int x:B2){bad[x]=1;parts[x&pm].push_back(x);}
vector<Col>C{{0,0,-1,-1}};vector<vector<Col>>vars(1);unordered_map<int,int>idx{{0,0}};
for(int i=0;i<p;i++)for(int l=0;l<K;l++){U full=g[l]<<i;full&=(1ull<<(p+t))-1;int v=full&mask;int h;if(!idx.count(v)){h=C.size();idx[v]=h;C.push_back({full,v,l,i});vars.push_back({});}else h=idx[v];if(!vars[h].empty()&&find_if(vars[h].begin(),vars[h].end(),[&](Col z){return z.full==full;})!=vars[h].end())continue;vars[h].push_back({full,v,l,i});}
int n=C.size(),N=1<<p; vector<array<int,4>> tri(N);for(auto&x:tri)x.fill(-1);for(int i=0;i<n;i++)for(int j=i;j<n;j++)for(int k=j;k<n;k++){int v=C[i].v^C[j].v^C[k].v;for(auto &s:tri[v])if(s<0){s=i|(j<<9)|(k<<18);break;}}
cerr<<"bank "<<n-1<<endl;ofstream out(string(argv[5])+".txt"),fail(string(argv[5])+".fail");int done=0,miss=0,cond=0,bidx=0;unordered_set<int> prefixBad;if(p==25){auto vv=read<int>("/tmp/shannon_apex_bad25.bin");prefixBad.insert(vv.begin(),vv.end());}unordered_map<U,bool>memo;
auto passes=[&](int d,int r){if(!F[d])return true;U key=((U)d<<10)|r;auto it=memo.find(key);if(it!=memo.end())return it->second;bool ok=true;for(int x:parts[r])if(bad[x^d]){ok=false;break;}memo[key]=ok;return ok;};
for(int b:B){int target=b&mask;if(prefixBad.count(target)){miss++;fail<<b<<'\n';bidx++;continue;}vector<pair<int,array<Col,5>>> prev;unordered_set<int>seen;bool found=false;int known=(b>>p)&pm;
auto visit=[&](array<Col,5> ed){U ful=0;for(auto c:ed)ful^=c.full;if((ful&mask)!=target)throw runtime_error("badprefix");int tail=(ful>>p)&tm;if(!seen.insert(tail).second)return;for(int k=0;k<(int)prev.size();k++){int d=tail^prev[k].first;if(!F[d]||passes(d,(known^prev[k].first)&pm)){out<<b<<' '<<d<<' '<<int(F[d])<<' '<<((known^prev[k].first)&pm);for(auto c:prev[k].second)out<<' '<<c.l<<' '<<c.i;for(auto c:ed)out<<' '<<c.l<<' '<<c.i;out<<'\n';cond+=F[d];found=true;return;}}if(prev.size()<64)prev.push_back({tail,ed});};
for(int i=0;i<n&&!found;i++)for(int j=i;j<n&&!found;j++){int v=target^C[i].v^C[j].v;if(tri[v][0]<0)continue;for(int code:tri[v]){if(code<0||found)break;array<int,5> ids={i,j,code&511,(code>>9)&511,(code>>18)&511};array<Col,5> ed;for(int s=0;s<5;s++)ed[s]=C[ids[s]];visit(ed);for(int s=0;s<5&&!found;s++)for(auto alt:vars[ids[s]]){if(found)break;auto ee=ed;ee[s]=alt;visit(ee);}}}
if(found)done++;else{miss++;fail<<b<<'\n';}if(++bidx%1000==0)cerr<<bidx<<" done "<<done<<" miss "<<miss<<" cond "<<cond<<" memo "<<memo.size()<<endl;}
cerr<<"FINAL "<<done<<" "<<miss<<" conditioned "<<cond<<endl;
}
```

## guard29.cpp

```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using I=int64_t;
U mul(U a,U b){U r=0;while(b){if(b&1)r^=a;a<<=1;b>>=1;}return r;}
vector<U> gs(int K,int w){U A=1;for(int i=3;i<w;i++)A|=1ull<<i;U m=(1ull<<w)-1;vector<U>g={1,A,mul(A,A)&m};for(int l=3;l<K;l++)g.push_back((mul(A^2,g[l-1])^mul(A<<1,g[l-2])^(g[l-3]<<3))&m);return g;}
template<class T> vector<T> read(string fn){ifstream f(fn,ios::binary|ios::ate);auto n=f.tellg();f.seekg(0);vector<T>a(n/sizeof(T));f.read((char*)a.data(),n);return a;}
struct Col{U full;int v,l,i;};
int main(int argc,char**argv){int p=atoi(argv[1]),t=atoi(argv[2]),knownWidth=atoi(argv[3]),K=56,mask=(1<<p)-1,tm=(1<<t)-1;auto g=gs(K,56);vector<int>B;if(string(argv[4])=="all")B=read<int>("/tmp/shannon_apex_bad25.bin");else{ifstream f(argv[4]);int x;while(f>>x)B.push_back(x);}auto B2=read<int>("/tmp/shannon_apex_bad"+to_string(t)+".bin");vector<uint8_t>bad(1<<t);int pm=(1<<(knownWidth-p))-1;vector<vector<int>> parts(pm+1);for(int x:B2){bad[x]=1;parts[x&pm].push_back(x);}
vector<Col>C{{0,0,-1,-1}};vector<vector<Col>>vars(1);unordered_map<int,int>idx{{0,0}};
for(int i=0;i<p;i++)for(int l=0;l<K;l++){U full=g[l]<<i;full&=(1ull<<(p+t))-1;int v=full&mask;int h;if(!idx.count(v)){h=C.size();idx[v]=h;C.push_back({full,v,l,i});vars.push_back({});}else h=idx[v];if(!vars[h].empty()&&find_if(vars[h].begin(),vars[h].end(),[&](Col z){return z.full==full;})!=vars[h].end())continue;vars[h].push_back({full,v,l,i});}
int n=C.size(),N=1<<p; vector<array<int,4>> tri(N);for(auto&x:tri)x.fill(-1);for(int i=0;i<n;i++)for(int j=i;j<n;j++)for(int k=j;k<n;k++){int v=C[i].v^C[j].v^C[k].v;for(auto &s:tri[v])if(s<0){s=i|(j<<9)|(k<<18);break;}}
cerr<<"bank "<<n-1<<endl;ofstream out(string(argv[5])+".txt"),fail(string(argv[5])+".fail");int done=0,miss=0,cond=0,bidx=0;unordered_map<U,bool>memo;
auto passes=[&](int d,int r){U key=((U)d<<10)|r;auto it=memo.find(key);if(it!=memo.end())return it->second;bool ok=true;for(int x:parts[r])if(bad[x^d]){ok=false;break;}memo[key]=ok;return ok;};
for(int b:B){int target=b&mask;vector<pair<int,array<Col,5>>> prev;unordered_set<int>seen;bool found=false;int known=(b>>p)&pm;
auto visit=[&](array<Col,5> ed){U ful=0;for(auto c:ed)ful^=c.full;if((ful&mask)!=target)throw runtime_error("badprefix");int tail=(ful>>p)&tm;if(!seen.insert(tail).second)return;for(int k=0;k<(int)prev.size();k++){int d=tail^prev[k].first;if(passes(d,(known^prev[k].first)&pm)){out<<b<<' '<<d<<' '<<1<<' '<<((known^prev[k].first)&pm);for(auto c:prev[k].second)out<<' '<<c.l<<' '<<c.i;for(auto c:ed)out<<' '<<c.l<<' '<<c.i;out<<'\n';cond++;found=true;return;}}if(prev.size()<64)prev.push_back({tail,ed});};
for(int i=0;i<n&&!found;i++)for(int j=i;j<n&&!found;j++){int v=target^C[i].v^C[j].v;if(tri[v][0]<0)continue;for(int code:tri[v]){if(code<0||found)break;array<int,5> ids={i,j,code&511,(code>>9)&511,(code>>18)&511};array<Col,5> ed;for(int s=0;s<5;s++)ed[s]=C[ids[s]];visit(ed);for(int s=0;s<5&&!found;s++)for(auto alt:vars[ids[s]]){if(found)break;auto ee=ed;ee[s]=alt;visit(ee);}}}
if(found)done++;else{miss++;fail<<b<<'\n';}if(++bidx%1000==0)cerr<<bidx<<" done "<<done<<" miss "<<miss<<" cond "<<cond<<" memo "<<memo.size()<<endl;}
cerr<<"FINAL "<<done<<" "<<miss<<" conditioned "<<cond<<endl;
}
```

## rescue28.cpp

```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
U mul(U a,U b){U r=0;while(b){if(b&1)r^=a;a<<=1;b>>=1;}return r;}
vector<U> gs(int K,int w){U A=1;for(int i=3;i<w;i++)A|=1ull<<i;U m=(1ull<<w)-1;vector<U>g={1,A,mul(A,A)&m};for(int l=3;l<K;l++)g.push_back((mul(A^2,g[l-1])^mul(A<<1,g[l-2])^(g[l-3]<<3))&m);return g;}
template<class T> vector<T> read(string fn){ifstream f(fn,ios::binary|ios::ate);auto n=f.tellg();f.seekg(0);vector<T>a(n/sizeof(T));f.read((char*)a.data(),n);return a;}
struct Col{U full;int v,l,i;};
int main(int argc,char**argv){int p=argc>1?atoi(argv[1]):27,t=28,K=56,mask=(1<<p)-1,tm=(1<<t)-1;auto g=gs(K,56);auto F=read<uint8_t>("/tmp/shannon_apex_diff28.bin");vector<int>bads;ifstream ff(argv[2]);int b;while(ff>>b)bads.push_back(b);vector<Col>C{{0,0,-1,-1}};vector<vector<Col>>vars(1);unordered_map<int,int>idx{{0,0}};
for(int i=0;i<p;i++)for(int l=0;l<K;l++){U full=(g[l]<<i)&((1ull<<(p+t))-1);int v=full&mask;int h;if(!idx.count(v)){h=C.size();idx[v]=h;C.push_back({full,v,l,i});vars.push_back({});}else h=idx[v];if(!vars[h].empty()&&find_if(vars[h].begin(),vars[h].end(),[&](Col z){return z.full==full;})!=vars[h].end())continue;vars[h].push_back({full,v,l,i});}
int n=C.size();unordered_map<int,array<int,2>> tri;tri.reserve(7000000);for(int i=0;i<n;i++)for(int j=i;j<n;j++)for(int k=j;k<n;k++){int v=C[i].v^C[j].v^C[k].v,code=i|(j<<9)|(k<<18);auto it=tri.find(v);if(it==tri.end())tri.emplace(v,array<int,2>{code,-1});else if(it->second[1]<0)it->second[1]=code;}
cerr<<"bank "<<n-1<<" triple "<<tri.size()<<endl;ofstream out(string(argv[3])+".txt"),fail(string(argv[3])+".fail");int done=0,miss=0;uint32_t seed=123456789;auto rnd=[&](){seed=1664525u*seed+1013904223u;return seed;};for(int b:bads)for(int e=0;e<1<<(p-26);e++){int target=b+(e<<26);vector<pair<int,array<Col,6>>> prev;unordered_set<int>seen;bool found=false;
auto visit=[&](array<Col,6> ed){U ful=0;for(auto c:ed)ful^=c.full;if((ful&mask)!=target)throw runtime_error("badprefix");int tail=(ful>>p)&tm;if(!seen.insert(tail).second)return;for(int k=0;k<(int)prev.size();k++){int d=tail^prev[k].first;if(!F[d]){out<<target<<' '<<d;for(auto c:prev[k].second)out<<' '<<c.l<<' '<<c.i;for(auto c:ed)out<<' '<<c.l<<' '<<c.i;out<<'\n';found=true;return;}}if(prev.size()<128)prev.push_back({tail,ed});};
for(int q=0;q<30000&&!found;q++){int i=rnd()%n,j=rnd()%n,k=rnd()%n;int v=target^C[i].v^C[j].v^C[k].v;auto it=tri.find(v);if(it==tri.end())continue;for(int code:it->second){if(code<0||found)break;array<int,6> ids={i,j,k,code&511,(code>>9)&511,(code>>18)&511};array<Col,6> ed;for(int s=0;s<6;s++)ed[s]=C[ids[s]];visit(ed);for(int s=0;s<6&&!found;s++)for(auto alt:vars[ids[s]]){if(found)break;auto ee=ed;ee[s]=alt;visit(ee);}}}
if(found)done++;else{miss++;fail<<target<<'\n';}if((done+miss)%1000==0)cerr<<done<<" "<<miss<<endl;}
cerr<<"FINAL "<<done<<" "<<miss<<endl;
}
```

## rescue29.cpp

```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
U mul(U a,U b){U r=0;while(b){if(b&1)r^=a;a<<=1;b>>=1;}return r;}
vector<U> gs(int K,int w){U A=1;for(int i=3;i<w;i++)A|=1ull<<i;U m=(1ull<<w)-1;vector<U>g={1,A,mul(A,A)&m};for(int l=3;l<K;l++)g.push_back((mul(A^2,g[l-1])^mul(A<<1,g[l-2])^(g[l-3]<<3))&m);return g;}
template<class T> vector<T> read(string fn){ifstream f(fn,ios::binary|ios::ate);auto n=f.tellg();f.seekg(0);vector<T>a(n/sizeof(T));f.read((char*)a.data(),n);return a;}
struct Col{U full;int v,l,i;};
int main(int argc,char**argv){int p=argc>1?atoi(argv[1]):27,t=27,K=56,mask=(1<<p)-1,tm=(1<<t)-1;auto g=gs(K,56);auto F=read<uint8_t>("/tmp/shannon_apex_diff27.bin");vector<int>bads;ifstream ff(argv[2]);int b;while(ff>>b)bads.push_back(b);vector<Col>C{{0,0,-1,-1}};vector<vector<Col>>vars(1);unordered_map<int,int>idx{{0,0}};
for(int i=0;i<p;i++)for(int l=0;l<K;l++){U full=(g[l]<<i)&((1ull<<(p+t))-1);int v=full&mask;int h;if(!idx.count(v)){h=C.size();idx[v]=h;C.push_back({full,v,l,i});vars.push_back({});}else h=idx[v];if(!vars[h].empty()&&find_if(vars[h].begin(),vars[h].end(),[&](Col z){return z.full==full;})!=vars[h].end())continue;vars[h].push_back({full,v,l,i});}
int n=C.size();unordered_map<int,array<int,2>> tri;tri.reserve(7000000);for(int i=0;i<n;i++)for(int j=i;j<n;j++)for(int k=j;k<n;k++){int v=C[i].v^C[j].v^C[k].v,code=i|(j<<9)|(k<<18);auto it=tri.find(v);if(it==tri.end())tri.emplace(v,array<int,2>{code,-1});else if(it->second[1]<0)it->second[1]=code;}
cerr<<"bank "<<n-1<<" triple "<<tri.size()<<endl;ofstream out(string(argv[3])+".txt"),fail(string(argv[3])+".fail");int done=0,miss=0;uint32_t seed=123456789;auto rnd=[&](){seed=1664525u*seed+1013904223u;return seed;};for(int b:bads)for(int e=0;e<1<<(p-28);e++){int target=b+(e<<28);vector<pair<int,array<Col,6>>> prev;unordered_set<int>seen;bool found=false;
auto visit=[&](array<Col,6> ed){U ful=0;for(auto c:ed)ful^=c.full;if((ful&mask)!=target)throw runtime_error("badprefix");int tail=(ful>>p)&tm;if(!seen.insert(tail).second)return;for(int k=0;k<(int)prev.size();k++){int d=tail^prev[k].first;if(!F[d]){out<<target<<' '<<d;for(auto c:prev[k].second)out<<' '<<c.l<<' '<<c.i;for(auto c:ed)out<<' '<<c.l<<' '<<c.i;out<<'\n';found=true;return;}}if(prev.size()<128)prev.push_back({tail,ed});};
for(int q=0;q<100000&&!found;q++){int i=rnd()%n,j=rnd()%n,k=rnd()%n;int v=target^C[i].v^C[j].v^C[k].v;auto it=tri.find(v);if(it==tri.end())continue;for(int code:it->second){if(code<0||found)break;array<int,6> ids={i,j,k,code&511,(code>>9)&511,(code>>18)&511};array<Col,6> ed;for(int s=0;s<6;s++)ed[s]=C[ids[s]];visit(ed);for(int s=0;s<6&&!found;s++)for(auto alt:vars[ids[s]]){if(found)break;auto ee=ed;ee[s]=alt;visit(ee);}}}
if(found)done++;else{miss++;fail<<target<<'\n';}if((done+miss)%1000==0)cerr<<done<<" "<<miss<<endl;}
cerr<<"FINAL "<<done<<" "<<miss<<endl;
}
```

## rescue30.cpp

```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
U mul(U a,U b){U r=0;while(b){if(b&1)r^=a;a<<=1;b>>=1;}return r;}
vector<U> gs(int K,int w){U A=1;for(int i=3;i<w;i++)A|=1ull<<i;U m=(1ull<<w)-1;vector<U>g={1,A,mul(A,A)&m};for(int l=3;l<K;l++)g.push_back((mul(A^2,g[l-1])^mul(A<<1,g[l-2])^(g[l-3]<<3))&m);return g;}
template<class T> vector<T> read(string fn){ifstream f(fn,ios::binary|ios::ate);auto n=f.tellg();f.seekg(0);vector<T>a(n/sizeof(T));f.read((char*)a.data(),n);return a;}
struct Col{U full;int v,l,i;};
int main(int argc,char**argv){int p=argc>1?atoi(argv[1]):27,t=26,K=56,mask=(1<<p)-1,tm=(1<<t)-1;auto g=gs(K,56);auto F=read<uint8_t>("/tmp/shannon_apex_diff26.bin");vector<int>bads;ifstream ff(argv[2]);int b;while(ff>>b)bads.push_back(b);vector<Col>C{{0,0,-1,-1}};vector<vector<Col>>vars(1);unordered_map<int,int>idx{{0,0}};
for(int i=0;i<p;i++)for(int l=0;l<K;l++){U full=(g[l]<<i)&((1ull<<(p+t))-1);int v=full&mask;int h;if(!idx.count(v)){h=C.size();idx[v]=h;C.push_back({full,v,l,i});vars.push_back({});}else h=idx[v];if(!vars[h].empty()&&find_if(vars[h].begin(),vars[h].end(),[&](Col z){return z.full==full;})!=vars[h].end())continue;vars[h].push_back({full,v,l,i});}
int n=C.size();unordered_map<int,array<int,2>> tri;tri.reserve(7000000);for(int i=0;i<n;i++)for(int j=i;j<n;j++)for(int k=j;k<n;k++){int v=C[i].v^C[j].v^C[k].v,code=i|(j<<9)|(k<<18);auto it=tri.find(v);if(it==tri.end())tri.emplace(v,array<int,2>{code,-1});else if(it->second[1]<0)it->second[1]=code;}
cerr<<"bank "<<n-1<<" triple "<<tri.size()<<endl;ofstream out(string(argv[3])+".txt"),fail(string(argv[3])+".fail");int done=0,miss=0;uint32_t seed=123456789;auto rnd=[&](){seed=1664525u*seed+1013904223u;return seed;};for(int b:bads)for(int e=0;e<1<<(p-29);e++){int target=b+(e<<29);vector<pair<int,array<Col,6>>> prev;unordered_set<int>seen;bool found=false;
auto visit=[&](array<Col,6> ed){U ful=0;for(auto c:ed)ful^=c.full;if((ful&mask)!=target)throw runtime_error("badprefix");int tail=(ful>>p)&tm;if(!seen.insert(tail).second)return;for(int k=0;k<(int)prev.size();k++){int d=tail^prev[k].first;if(!F[d]){out<<target<<' '<<d;for(auto c:prev[k].second)out<<' '<<c.l<<' '<<c.i;for(auto c:ed)out<<' '<<c.l<<' '<<c.i;out<<'\n';found=true;return;}}if(prev.size()<128)prev.push_back({tail,ed});};
for(int q=0;q<100000&&!found;q++){int i=rnd()%n,j=rnd()%n,k=rnd()%n;int v=target^C[i].v^C[j].v^C[k].v;auto it=tri.find(v);if(it==tri.end())continue;for(int code:it->second){if(code<0||found)break;array<int,6> ids={i,j,k,code&511,(code>>9)&511,(code>>18)&511};array<Col,6> ed;for(int s=0;s<6;s++)ed[s]=C[ids[s]];visit(ed);for(int s=0;s<6&&!found;s++)for(auto alt:vars[ids[s]]){if(found)break;auto ee=ed;ee[s]=alt;visit(ee);}}}
if(found)done++;else{miss++;fail<<target<<'\n';}if((done+miss)%1000==0)cerr<<done<<" "<<miss<<endl;}
cerr<<"FINAL "<<done<<" "<<miss<<endl;
}
```

## census30mod.cpp

```cpp
#include <bits/stdc++.h>
#include <omp.h>
using namespace std;using U=uint64_t;using V=uint32_t;
U mul(U a,U b){U r=0;while(b){if(b&1)r^=a;a<<=1;b>>=1;}return r;}
vector<U> gs(int K,int w){U A=1;for(int i=3;i<w;i++)A|=1ull<<i;U m=(1ull<<w)-1;vector<U>g={1,A,mul(A,A)&m};for(int l=3;l<K;l++)g.push_back((mul(A^2,g[l-1])^mul(A<<1,g[l-2])^(g[l-3]<<3))&m);return g;}
void wht(vector<V>&a,V p){size_t N=a.size();for(size_t h=1;h<N;h*=2){
#pragma omp parallel for schedule(static)
for(size_t k=0;k<N/2;k++){size_t j=((k&~(h-1))<<1)+(k&(h-1));V x=a[j],y=a[j+h],s=x+y;a[j]=s>=p?s-p:s;a[j+h]=x>=y?x-y:x+p-y;}}}
int main(){int w=30;size_t N=1ull<<w;U m=N-1;auto g=gs(56,56);set<int>s={0};for(int i=0;i<w;i++)for(U x:g)s.insert((x<<i)&m);cerr<<"cols "<<s.size()-1<<endl;__int128 bound=1;for(int i=0;i<5;i++)bound*=s.size();if(bound>=__int128(1000000007)*1000000009)throw runtime_error("bound");
vector<V>a(N);vector<U> first(N/64);int round=0;for(V p:{1000000007u,1000000009u}){fill(a.begin(),a.end(),0);for(int x:s)a[x]=1;wht(a,p);
#pragma omp parallel for schedule(static)
for(size_t i=0;i<N;i++){U x=a[i],z=x*x%p;z=z*z%p;a[i]=z*x%p;}
wht(a,p);if(round++==0){
#pragma omp parallel for schedule(static)
for(size_t i=0;i<N/64;i++){U z=0;for(int j=0;j<64;j++)if(a[i*64+j]==0)z|=1ull<<j;first[i]=z;}cerr<<"first residue done"<<endl;}else{ofstream f("/tmp/shannon_apex_bad30.bin",ios::binary);vector<int>B;B.reserve(1<<20);size_t cnt=0;for(size_t i=0;i<N/64;i++){U z=first[i];while(z){int j=__builtin_ctzll(z);z&=z-1;if(a[i*64+j]==0){B.push_back(i*64+j);cnt++;if(B.size()==(1<<20)){f.write((char*)B.data(),B.size()*4);B.clear();}}}}f.write((char*)B.data(),B.size()*4);cerr<<"bad "<<cnt<<endl;}}}
```

## verify56.cpp

```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
U mul(U a,U b){U r=0;while(b){if(b&1)r^=a;a<<=1;b>>=1;}return r;}
vector<U> gs(int K,int w){U A=1;for(int i=3;i<w;i++)A|=1ull<<i;U m=(1ull<<w)-1;vector<U>g={1,A,mul(A,A)&m};for(int l=3;l<K;l++)g.push_back((mul(A^2,g[l-1])^mul(A<<1,g[l-2])^(g[l-3]<<3))&m);return g;}
template<class T>vector<T> read(string fn){ifstream f(fn,ios::binary|ios::ate);if(!f)throw runtime_error(fn);auto n=f.tellg();f.seekg(0);vector<T>a(n/sizeof(T));f.read((char*)a.data(),n);return a;}
void ck(bool x,string msg){if(!x)throw runtime_error(msg);}
set<int> file_set(string fn){ifstream f(fn);ck(bool(f),fn);set<int>a;int b;while(f>>b)ck(a.insert(b).second,"dup fail");return a;}
vector<U> g=gs(56,56);
struct Data{vector<int> list;vector<uint8_t> B,F;map<int,vector<vector<int>>> parts;Data(int w,bool diff){list=read<int>("/tmp/shannon_apex_bad"+to_string(w)+".bin");B.resize(1ull<<w);for(int x:list)B[x]=1;if(diff)F=read<uint8_t>("/tmp/shannon_apex_diff"+to_string(w)+".bin");}
vector<int>&part(int k,int r){if(!parts.count(k)){vector<vector<int>> a(1<<k);for(int x:list)a[x&((1<<k)-1)].push_back(x);parts.emplace(k,move(a));}return parts[k][r];}};
U full(istringstream& row,int p,int edits){U u=0;for(int j=0;j<edits;j++){int l,i;ck(bool(row>>l>>i),"read cols");if(l<0){ck(l==-1&&i==-1,"zero");continue;}ck(l<56&&i>=0&&i<p,"port");u^=g[l]<<i;}return u;}
set<int> pairs(string fn,int p,int t,int k,set<int>expected,Data& d){ifstream f(fn+".txt");ck(bool(f),fn);string line;int checked=0,cond=0;vector<pair<int,int>> pending;while(getline(f,line)){istringstream row(line);int b,diff,flag,r;ck(bool(row>>b>>diff>>flag>>r),"header");ck(expected.erase(b)==1,"unexpected pair "+fn);U u=full(row,p,5),v=full(row,p,5);int excess;ck(!(row>>excess),"extra");U pm=(1ull<<p)-1,tm=(1ull<<t)-1,km=(1ull<<k)-1;ck((u&pm)==(U(b)&pm)&&(v&pm)==(U(b)&pm),"prefix");ck((((u^v)>>p)&tm)==diff,"delta");ck((((u>>p)^(b>>p))&km)==r,"phase");ck(flag==(d.F.empty()?1:d.F[diff]),"diff flag");if(flag){pending.emplace_back(r,diff);cond++;}checked++;}if(!pending.empty()){d.part(k,0);auto &parts=d.parts.at(k);int badcount=0;
#pragma omp parallel for schedule(dynamic,16) reduction(+:badcount)
for(size_t i=0;i<pending.size();i++){auto [r,df]=pending[i];for(int x:parts[r])if(d.B[x^df]){badcount++;break;}}ck(!badcount,"bad conditioned");}ck(file_set(fn+".fail")==expected,"fail partition");cout<<fn<<" pairs "<<checked<<" cond "<<cond<<" residual "<<expected.size()<<endl;return expected;}
set<int> menus(string fn,int p,int t,int k,set<int> expected,Data&d){ifstream f(fn+".txt");ck(bool(f),fn);string line;int checked=0,maxmenu=0;U pm=(1ull<<p)-1,tm=(1ull<<t)-1,km=(1ull<<k)-1;while(getline(f,line)){istringstream row(line);int b,n;ck(bool(row>>b>>n)&&n>=1,"menu header");ck(expected.erase(b)==1,"unexpected menu");vector<int> tails;for(int i=0;i<n;i++){U u=full(row,p,5);ck((u&pm)==(U(b)&pm),"menu prefix");tails.push_back((u>>p)&tm);}int excess;ck(!(row>>excess),"extra");int r=((b>>p)^tails[0])&km;for(int x:d.part(k,r)){bool good=false;for(int v:tails)if(!d.B[x^tails[0]^v]){good=true;break;}ck(good,"hostile menu");}checked++;maxmenu=max(maxmenu,n);}ck(file_set(fn+".fail")==expected,"menu fail partition");cout<<fn<<" menus "<<checked<<" max "<<maxmenu<<" residual "<<expected.size()<<endl;return expected;}

set<int> rescue(string fn,int p,int t,int parentWidth,set<int>a,Data&d){set<int> ex;for(int x:a)for(int e=0;e<(1<<(p-parentWidth));e++)ex.insert(x+(e<<parentWidth));int total=ex.size(),num=0;ifstream f(fn+".txt");string line;while(getline(f,line)){istringstream row(line);int b,diff;ck(bool(row>>b>>diff)&&ex.erase(b)==1,"rescue target");U u=full(row,p,6),v=full(row,p,6);ck((u&((1ull<<p)-1))==U(b)&&(v&((1ull<<p)-1))==U(b),"rescue prefix");ck((((u^v)>>p)&((1ull<<t)-1))==diff&&!d.F[diff],"rescue guard");int excess;ck(!(row>>excess),"rescue extra");num++;}ck(file_set(fn+".fail")==ex,"rescue fail partition");cout<<fn<<" rescue "<<num<<"/"<<total<<" residual "<<ex.size()<<endl;return ex;}
int main(){Data b26(26,true),b27(27,true),b28(28,true),b29(29,false),b30(30,false);
ck(b26.list.size()==196128&&b27.list.size()==1022082&&b28.list.size()==4480282&&b29.list.size()==17341963&&b30.list.size()==61162739,"bad counts");
set<int>a(b26.list.begin(),b26.list.end());
a=pairs("p24t27",24,27,2,a,b27);a=pairs("p25t26",25,26,1,a,b26);a=pairs("p23t28",23,28,3,a,b28);
a=rescue("rescue28",28,28,26,a,b28);
a=pairs("p23b",23,28,5,a,b28);a=pairs("p22t29",22,29,6,a,b29);a=menus("menu22",22,29,6,a,b29);
a=rescue("rescue29",29,27,28,a,b27);
a=menus("m23b",23,28,6,a,b28);a=menus("m24b",24,27,5,a,b27);a=menus("m22b",22,29,7,a,b29);
a=rescue("rescue30",30,26,29,a,b26);
a=menus("m22c",22,29,8,a,b29);a=menus("m23c",23,28,7,a,b28);a=menus("m24c",24,27,6,a,b27);a=menus("m21c",21,30,9,a,b30);
ck(a.empty(),"not full");cout<<"COMPLETE 11/56"<<endl;}
```

## verifyphysical56.py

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
K=56;w=56;A=1+sum(1<<k for k in range(3,w));mask=(1<<w)-1
G=[1,A,mul(A,A)&mask]
for l in range(3,K):G.append((mul(A^2,G[-1])^mul(A<<1,G[-2])^(G[-3]<<3))&mask)
D=[1,2,4]
for i in range(3,230):D.append((D[-1]<<1)^D[-1]^(D[-2]<<1)^D[-3])
count=0
for T in [120,190]:
 for l in range(K):
  for i in range(56):
   s=T-i;P=mul(D[l],D[s-l]);v=0
   for k in range(s,T-56,-1):
    if (P>>k)&1:P^=D[k];v|=1<<(T-k)
   assert v==((G[l]<<i)&((1<<56)-1));count+=1

print("physical",count)
```
