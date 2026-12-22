# One-fifth common-apex reproducible source bundle

Use a machine with approximately 8 GB RAM available for the width-29 exact Walsh census. The OpenMP implementation is deterministic. Save each fenced block under its filename and run from the same working directory.

```sh
for f in census29 diff28; do g++ -O3 -fopenmp -std=c++17 "$f.cpp" -o "$f"; done
for f in guard rescue menu verify50; do g++ -O3 -std=c++17 "$f.cpp" -o "$f"; done
export OMP_NUM_THREADS=6
for w in 25 26 27 28 29; do ./census29 "$w"; done
./diff28
./guard 24 26 25 all p24t26
./guard 23 27 25 p24t26.fail p23t27
./rescue 28
./guard 22 28 28 rescue28t27.fail p22t28
./menu 22 28 28 p22t28.fail menu22
./menu 21 29 28 menu22.fail menu21
./verify50
python verifyphysical.py
```

The source badsets and differences are regenerated into /tmp rather than downloaded. The six named guard files are regenerated locally. Successful cyclic choices do not need to be unique; the independent verifier checks every literal choice against the regenerated badset and its conditional coset.

## census29.cpp

```cpp
#include <bits/stdc++.h>
using namespace std; using U=uint64_t;using I=int64_t;
U mul(U a,U b) {U r=0;while(b){if(b&1)r^=a;a<<=1;b>>=1;}return r;}
vector<U> gs(int K,int w){U A=1;for(int i=3;i<w;i++)A|=1ull<<i;U m=(1ull<<w)-1;vector<U> g={1,A,mul(A,A)&m};for(int l=3;l<K;l++)g.push_back((mul(A^2,g[l-1])^mul(A<<1,g[l-2])^(g[l-3]<<3))&m);return g;}
void wht(vector<I>&a){size_t N=a.size();for(size_t h=1;h<N;h*=2){
#pragma omp parallel for schedule(static)
for(size_t k=0;k<N/2;k++){size_t j=((k&~(h-1))<<1)+(k&(h-1)); I x=a[j],y=a[j+h];a[j]=x+y;a[j+h]=x-y;}}}
int main(int argc,char**argv){int w=argc>1?atoi(argv[1]):26;int N=1<<w,m=N-1;auto g=gs(54,56);vector<I>a(N);set<int>s={0};for(int i=0;i<w;i++)for(U x:g)s.insert((x<<i)&m);for(auto x:s)a[x]=1;cerr<<"cols "<<s.size()-1<<endl;wht(a);__int128 bound=0;for(auto &v:a){v=v*v*v*v*v;bound+=v<0?-__int128(v):__int128(v);}if(bound>=__int128(1)<<63)throw runtime_error("overflow");cerr<<"fwd complete"<<endl;wht(a);vector<int>B;for(int i=0;i<N;i++){if(a[i]<0||a[i]%N)throw runtime_error("nonexact");if(!a[i])B.push_back(i);}cerr<<"bad "<<B.size()<<endl;string path="/tmp/shannon_apex_bad"+to_string(w)+".bin";ofstream f(path,ios::binary);f.write((char*)B.data(),B.size()*4);f.close();if(w>=28)return 0;fill(a.begin(),a.end(),0);for(int x:B)a[x]=1;wht(a);for(auto &v:a)v=v*v;wht(a);vector<uint8_t> F(N);long count=0;for(int i=0;i<N;i++){if(a[i]<0||a[i]%N)throw runtime_error("nonexact xor");F[i]=a[i]!=0;count+=F[i];}cerr<<"bad diff "<<count<<endl;path="/tmp/shannon_apex_diff"+to_string(w)+".bin";ofstream f2(path,ios::binary);f2.write((char*)F.data(),F.size());}
```

## diff28.cpp

```cpp
#include <bits/stdc++.h>
using namespace std; using U=uint64_t;using I=int64_t;
U mul(U a,U b) {U r=0;while(b){if(b&1)r^=a;a<<=1;b>>=1;}return r;}
vector<U> gs(int K,int w){U A=1;for(int i=3;i<w;i++)A|=1ull<<i;U m=(1ull<<w)-1;vector<U> g={1,A,mul(A,A)&m};for(int l=3;l<K;l++)g.push_back((mul(A^2,g[l-1])^mul(A<<1,g[l-2])^(g[l-3]<<3))&m);return g;}
void wht(vector<I>&a){size_t N=a.size();for(size_t h=1;h<N;h*=2){
#pragma omp parallel for schedule(static)
for(size_t k=0;k<N/2;k++){size_t j=((k&~(h-1))<<1)+(k&(h-1)); I x=a[j],y=a[j+h];a[j]=x+y;a[j+h]=x-y;}}}
int main(){int w=28,N=1<<w; vector<I>a(N);ifstream f("/tmp/shannon_apex_bad28.bin",ios::binary);int x;while(f.read((char*)&x,4))a[x]=1;wht(a);for(auto &v:a)v=v*v;wht(a);vector<uint8_t> F(N);long count=0;for(int i=0;i<N;i++){if(a[i]<0||a[i]%N)throw runtime_error("nonexact xor");F[i]=a[i]!=0;count+=F[i];}cerr<<"bad diff "<<count<<endl;ofstream f2("/tmp/shannon_apex_diff28.bin",ios::binary);f2.write((char*)F.data(),F.size());}
```

## guard.cpp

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
cerr<<"bank "<<n-1<<endl;ofstream out(string(argv[5])+".txt"),fail(string(argv[5])+".fail");int done=0,miss=0,cond=0,bidx=0;unordered_map<U,bool>memo;
auto passes=[&](int d,int r){if(!F[d])return true;U key=((U)d<<10)|r;auto it=memo.find(key);if(it!=memo.end())return it->second;bool ok=true;for(int x:parts[r])if(bad[x^d]){ok=false;break;}memo[key]=ok;return ok;};
for(int b:B){int target=b&mask;vector<pair<int,array<Col,5>>> prev;unordered_set<int>seen;bool found=false;int known=(b>>p)&pm;
auto visit=[&](array<Col,5> ed){U ful=0;for(auto c:ed)ful^=c.full;if((ful&mask)!=target)throw runtime_error("badprefix");int tail=(ful>>p)&tm;if(!seen.insert(tail).second)return;for(int k=0;k<(int)prev.size();k++){int d=tail^prev[k].first;if(!F[d]||passes(d,(known^prev[k].first)&pm)){out<<b<<' '<<d<<' '<<int(F[d])<<' '<<((known^prev[k].first)&pm);for(auto c:prev[k].second)out<<' '<<c.l<<' '<<c.i;for(auto c:ed)out<<' '<<c.l<<' '<<c.i;out<<'\n';cond+=F[d];found=true;return;}}if(prev.size()<64)prev.push_back({tail,ed});};
for(int i=0;i<n&&!found;i++)for(int j=i;j<n&&!found;j++){int v=target^C[i].v^C[j].v;if(tri[v][0]<0)continue;for(int code:tri[v]){if(code<0||found)break;array<int,5> ids={i,j,code&511,(code>>9)&511,(code>>18)&511};array<Col,5> ed;for(int s=0;s<5;s++)ed[s]=C[ids[s]];visit(ed);for(int s=0;s<5&&!found;s++)for(auto alt:vars[ids[s]]){if(found)break;auto ee=ed;ee[s]=alt;visit(ee);}}}
if(found)done++;else{miss++;fail<<b<<'\n';}if(++bidx%1000==0)cerr<<bidx<<" done "<<done<<" miss "<<miss<<" cond "<<cond<<" memo "<<memo.size()<<endl;}
cerr<<"FINAL "<<done<<" "<<miss<<" conditioned "<<cond<<endl;
}
```

## rescue.cpp

```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
U mul(U a,U b){U r=0;while(b){if(b&1)r^=a;a<<=1;b>>=1;}return r;}
vector<U> gs(int K,int w){U A=1;for(int i=3;i<w;i++)A|=1ull<<i;U m=(1ull<<w)-1;vector<U>g={1,A,mul(A,A)&m};for(int l=3;l<K;l++)g.push_back((mul(A^2,g[l-1])^mul(A<<1,g[l-2])^(g[l-3]<<3))&m);return g;}
template<class T> vector<T> read(string fn){ifstream f(fn,ios::binary|ios::ate);auto n=f.tellg();f.seekg(0);vector<T>a(n/sizeof(T));f.read((char*)a.data(),n);return a;}
struct Col{U full;int v,l,i;};
int main(int argc,char**argv){int p=argc>1?atoi(argv[1]):27,t=27,K=56,mask=(1<<p)-1,tm=(1<<t)-1;auto g=gs(K,56);auto F=read<uint8_t>("/tmp/shannon_apex_diff27.bin");vector<int>bads;ifstream ff("p23t27.fail");int b;while(ff>>b)bads.push_back(b);vector<Col>C{{0,0,-1,-1}};vector<vector<Col>>vars(1);unordered_map<int,int>idx{{0,0}};
for(int i=0;i<p;i++)for(int l=0;l<K;l++){U full=(g[l]<<i)&((1ull<<(p+t))-1);int v=full&mask;int h;if(!idx.count(v)){h=C.size();idx[v]=h;C.push_back({full,v,l,i});vars.push_back({});}else h=idx[v];if(!vars[h].empty()&&find_if(vars[h].begin(),vars[h].end(),[&](Col z){return z.full==full;})!=vars[h].end())continue;vars[h].push_back({full,v,l,i});}
int n=C.size();unordered_map<int,array<int,2>> tri;tri.reserve(7000000);for(int i=0;i<n;i++)for(int j=i;j<n;j++)for(int k=j;k<n;k++){int v=C[i].v^C[j].v^C[k].v,code=i|(j<<9)|(k<<18);auto it=tri.find(v);if(it==tri.end())tri.emplace(v,array<int,2>{code,-1});else if(it->second[1]<0)it->second[1]=code;}
cerr<<"bank "<<n-1<<" triple "<<tri.size()<<endl;ofstream out("rescue28t27.txt"),fail("rescue28t27.fail");int done=0,miss=0;uint32_t seed=123456789;auto rnd=[&](){seed=1664525u*seed+1013904223u;return seed;};for(int b:bads)for(int e=0;e<1<<(p-25);e++){int target=b+(e<<25);vector<pair<int,array<Col,6>>> prev;unordered_set<int>seen;bool found=false;
auto visit=[&](array<Col,6> ed){U ful=0;for(auto c:ed)ful^=c.full;if((ful&mask)!=target)throw runtime_error("badprefix");int tail=(ful>>p)&tm;if(!seen.insert(tail).second)return;for(int k=0;k<(int)prev.size();k++){int d=tail^prev[k].first;if(!F[d]){out<<target<<' '<<d;for(auto c:prev[k].second)out<<' '<<c.l<<' '<<c.i;for(auto c:ed)out<<' '<<c.l<<' '<<c.i;out<<'\n';found=true;return;}}if(prev.size()<128)prev.push_back({tail,ed});};
for(int q=0;q<30000&&!found;q++){int i=rnd()%n,j=rnd()%n,k=rnd()%n;int v=target^C[i].v^C[j].v^C[k].v;auto it=tri.find(v);if(it==tri.end())continue;for(int code:it->second){if(code<0||found)break;array<int,6> ids={i,j,k,code&511,(code>>9)&511,(code>>18)&511};array<Col,6> ed;for(int s=0;s<6;s++)ed[s]=C[ids[s]];visit(ed);for(int s=0;s<6&&!found;s++)for(auto alt:vars[ids[s]]){if(found)break;auto ee=ed;ee[s]=alt;visit(ee);}}}
if(found)done++;else{miss++;fail<<target<<'\n';}if((done+miss)%1000==0)cerr<<done<<" "<<miss<<endl;}
cerr<<"FINAL "<<done<<" "<<miss<<endl;
}
```

## menu.cpp

```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
U mul(U a,U b){U r=0;while(b){if(b&1)r^=a;a<<=1;b>>=1;}return r;}
vector<U> gs(int K,int w){U A=1;for(int i=3;i<w;i++)A|=1ull<<i;U m=(1ull<<w)-1;vector<U>g={1,A,mul(A,A)&m};for(int l=3;l<K;l++)g.push_back((mul(A^2,g[l-1])^mul(A<<1,g[l-2])^(g[l-3]<<3))&m);return g;}
template<class T> vector<T> read(string fn){ifstream f(fn,ios::binary|ios::ate);auto n=f.tellg();f.seekg(0);vector<T>a(n/sizeof(T));f.read((char*)a.data(),n);return a;}
struct Col{U full;int v,l,i;};
int main(int argc,char**argv){int p=atoi(argv[1]),t=atoi(argv[2]),K=56,mask=(1<<p)-1,tm=(1<<t)-1,pm=(1<<(atoi(argv[3])-p))-1;auto g=gs(K,56);vector<int>B;ifstream ff(argv[4]);int b;while(ff>>b)B.push_back(b);auto B2=read<int>("/tmp/shannon_apex_bad"+to_string(t)+".bin");vector<uint8_t>bad(1<<t);vector<vector<int>> parts(pm+1);for(int x:B2){bad[x]=1;parts[x&pm].push_back(x);}
vector<Col>C{{0,0,-1,-1}};vector<vector<Col>>vars(1);vars[0].push_back(C[0]);unordered_map<int,int>idx{{0,0}};
for(int i=0;i<p;i++)for(int l=0;l<K;l++){U full=(g[l]<<i)&((1ull<<(p+t))-1);int v=full&mask;int h;if(!idx.count(v)){h=C.size();idx[v]=h;C.push_back({full,v,l,i});vars.push_back({});}else h=idx[v];if(find_if(vars[h].begin(),vars[h].end(),[&](Col z){return z.full==full;})==vars[h].end())vars[h].push_back({full,v,l,i});}
int n=C.size();unordered_map<int,vector<int>> tri;tri.reserve(2000000);for(int i=0;i<n;i++)for(int j=i;j<n;j++)for(int k=j;k<n;k++)tri[C[i].v^C[j].v^C[k].v].push_back(i|(j<<9)|(k<<18));
cerr<<"bank "<<n-1<<" triple "<<tri.size()<<endl;ofstream out(string(argv[5])+".txt"),fail(string(argv[5])+".fail");int done=0,miss=0;
for(int b:B){int target=b&mask,known=(b>>p)&pm;bool found=false,first=true;vector<int>host;vector<array<Col,5>> menu;unordered_set<int>seen;
auto visit=[&](array<Col,5> ed){U ful=0;for(auto c:ed)ful^=c.full;if((ful&mask)!=target)throw runtime_error("badprefix");int tail=(ful>>p)&tm;if(!seen.insert(tail).second)return;if(first){first=false;for(int y:parts[(known^tail)&pm])host.push_back(y^tail);menu.push_back(ed);}else{auto old=host.size();host.erase(remove_if(host.begin(),host.end(),[&](int x){return !bad[x^tail];}),host.end());if(host.size()<old)menu.push_back(ed);}if(host.empty())found=true;};
for(int i=0;i<n&&!found;i++)for(int j=i;j<n&&!found;j++){int v=target^C[i].v^C[j].v;auto it=tri.find(v);if(it==tri.end())continue;for(int code:it->second){if(found)break;array<int,5>ids={i,j,code&511,(code>>9)&511,(code>>18)&511};if(ids[2]<j)continue;array<Col,5>ed;auto rec=[&](auto&&self,int z)->void{if(found)return;if(z==5){visit(ed);return;}for(auto c:vars[ids[z]]){ed[z]=c;self(self,z+1);if(found)return;}};rec(rec,0);}}
if(found){done++;out<<b<<' '<<menu.size();for(auto ed:menu)for(auto c:ed)out<<' '<<c.l<<' '<<c.i;out<<'\n';}else{miss++;fail<<b<<'\n';}cerr<<b<<" found "<<found<<" menu "<<menu.size()<<" tails "<<seen.size()<<" hostile "<<host.size()<<endl;}
cerr<<"FINAL "<<done<<" "<<miss<<endl;
}
```

## verify50.cpp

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
set<int> pairs(string fn,int p,int t,int k,set<int>expected,Data& d){ifstream f(fn+".txt");ck(bool(f),fn);string line;int checked=0,cond=0;while(getline(f,line)){istringstream row(line);int b,diff,flag,r;ck(bool(row>>b>>diff>>flag>>r),"header");ck(expected.erase(b)==1,"unexpected pair "+fn);U u=full(row,p,5),v=full(row,p,5);int excess;ck(!(row>>excess),"extra");U pm=(1ull<<p)-1,tm=(1ull<<t)-1,km=(1ull<<k)-1;ck((u&pm)==(U(b)&pm)&&(v&pm)==(U(b)&pm),"prefix");ck((((u^v)>>p)&tm)==diff,"delta");ck((((u>>p)^(b>>p))&km)==r,"phase");ck(flag==d.F[diff],"diff flag");if(flag){for(int x:d.part(k,r))ck(!d.B[x^diff],"bad conditioned");cond++;}checked++;}ck(file_set(fn+".fail")==expected,"fail partition");cout<<fn<<" pairs "<<checked<<" cond "<<cond<<" residual "<<expected.size()<<endl;return expected;}
set<int> menus(string fn,int p,int t,int k,set<int> expected,Data&d){ifstream f(fn+".txt");ck(bool(f),fn);string line;int checked=0,maxmenu=0;U pm=(1ull<<p)-1,tm=(1ull<<t)-1,km=(1ull<<k)-1;while(getline(f,line)){istringstream row(line);int b,n;ck(bool(row>>b>>n)&&n>=1,"menu header");ck(expected.erase(b)==1,"unexpected menu");vector<int> tails;for(int i=0;i<n;i++){U u=full(row,p,5);ck((u&pm)==(U(b)&pm),"menu prefix");tails.push_back((u>>p)&tm);}int excess;ck(!(row>>excess),"extra");int r=((b>>p)^tails[0])&km;for(int x:d.part(k,r)){bool good=false;for(int v:tails)if(!d.B[x^tails[0]^v]){good=true;break;}ck(good,"hostile menu");}checked++;maxmenu=max(maxmenu,n);}ck(file_set(fn+".fail")==expected,"menu fail partition");cout<<fn<<" menus "<<checked<<" max "<<maxmenu<<" residual "<<expected.size()<<endl;return expected;}
int main(){Data b25(25,false),b26(26,true),b27(27,true),b28(28,true),b29(29,false);ck(b25.list.size()==28414&&b26.list.size()==196128&&b27.list.size()==1022082&&b28.list.size()==4480282&&b29.list.size()==17341963,"bad counts");
set<int> a(b25.list.begin(),b25.list.end());a=pairs("p24t26",24,26,1,a,b26);a=pairs("p23t27",23,27,2,a,b27);
set<int> ex;for(int x:a)for(int e=0;e<8;e++)ex.insert(x+(e<<25));int total=ex.size(),num=0;ifstream f("rescue28t27.txt");string line;while(getline(f,line)){istringstream row(line);int b,diff;ck(bool(row>>b>>diff)&&ex.erase(b)==1,"rescue target");U u=full(row,28,6),v=full(row,28,6);ck((u&((1ull<<28)-1))==U(b)&&(v&((1ull<<28)-1))==U(b),"rescue prefix");ck((((u^v)>>28)&((1ull<<27)-1))==diff&&!b27.F[diff],"rescue guard");int excess;ck(!(row>>excess),"rescue extra");num++;}ck(file_set("rescue28t27.fail")==ex,"rescue fail partition");cout<<"rescue "<<num<<"/"<<total<<" residual "<<ex.size()<<endl;
ex=pairs("p22t28",22,28,6,ex,b28);ex=menus("menu22",22,28,6,ex,b28);ex=menus("menu21",21,29,7,ex,b29);ck(ex.empty(),"not full");cout<<"COMPLETE 1/5"<<endl;}
```

## verifyphysical.py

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
  for i in range(55):
   s=T-i;P=mul(D[l],D[s-l]);v=0
   for k in range(s,T-55,-1):
    if (P>>k)&1:P^=D[k];v|=1<<(T-k)
   assert v==((G[l]<<i)&((1<<55)-1));count+=1

print("physical",count)
```

## Column saturation sanity check

The census uses 54 ports, the physical verifier 56. Verify equality at all relevant widths independently:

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
for w in (25,26,27,28,29):
    m=(1<<w)-1
    assert {(g<<i)&m for g in G[:54] for i in range(w)} == {(g<<i)&m for g in G for i in range(w)}
print('54/56-port census equality')
```
