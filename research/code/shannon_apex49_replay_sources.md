# Five-stage 10/49 compiler replay source bundle

Save each fenced block to the named file (without the fence), compile the C++ sources with `g++ -O3 -std=c++17`, and execute in the order described in the proof. All outputs are temporary, regenerated, not external inputs. For width 27, use the previously published 26-bit census program with argument 27.

## shannon_apex_guard26_var.cpp

```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using I=int64_t;
U mul(U a,U b){U r=0;while(b){if(b&1)r^=a;a<<=1;b>>=1;}return r;}
vector<U> gs(int K,int w){U A=1;for(int i=3;i<w;i++)A|=1ull<<i;U m=(1ull<<w)-1;vector<U>g={1,A,mul(A,A)&m};for(int l=3;l<K;l++)g.push_back((mul(A^2,g[l-1])^mul(A<<1,g[l-2])^(g[l-3]<<3))&m);return g;}
template<class T> vector<T> read(string fn){ifstream f(fn,ios::binary|ios::ate);auto n=f.tellg();f.seekg(0);vector<T>a(n/sizeof(T));f.read((char*)a.data(),n);return a;}
struct Col{U full;int v,l,i;};
int main(int argc,char**argv){int p=argc>1?atoi(argv[1]):22,t=26,K=54,mask=(1<<p)-1,tm=(1<<t)-1;auto g=gs(K,56);auto B=read<int>("/tmp/shannon_apex_bad25.bin");auto B2=read<int>("/tmp/shannon_apex_bad26.bin");auto F=read<uint8_t>("/tmp/shannon_apex_diff26.bin");vector<uint8_t>bad(1<<t);int pm=(1<<(25-p))-1;array<vector<int>,8> parts;for(int x:B2){bad[x]=1;parts[x&pm].push_back(x);}
vector<Col>C{{0,0,-1,-1}};vector<vector<Col>>vars(1);unordered_map<int,int>idx{{0,0}};
for(int i=0;i<p;i++)for(int l=0;l<K;l++){U full=g[l]<<i;full&=(1ull<<(p+t))-1;int v=full&mask;int h;if(!idx.count(v)){h=C.size();idx[v]=h;C.push_back({full,v,l,i});vars.push_back({});}else h=idx[v];if(!vars[h].empty()&&find_if(vars[h].begin(),vars[h].end(),[&](Col z){return z.full==full;})!=vars[h].end())continue;vars[h].push_back({full,v,l,i});}
int n=C.size(),N=1<<p; vector<array<int,4>> tri(N);for(auto&x:tri)x.fill(-1);for(int i=0;i<n;i++)for(int j=i;j<n;j++)for(int k=j;k<n;k++){int v=C[i].v^C[j].v^C[k].v;for(auto &s:tri[v])if(s<0){s=i|(j<<9)|(k<<18);break;}}
cerr<<"bank "<<n-1<<endl;ofstream out("/tmp/shannon_apex_guard26_p"+to_string(p)+".txt"),fail("/tmp/shannon_apex_guard26_fail"+to_string(p)+".txt");int done=0,miss=0,cond=0,bidx=0;unordered_map<U,bool>memo;
auto passes=[&](int d,int r){if(!F[d])return true;U key=((U)d<<3)|r;auto it=memo.find(key);if(it!=memo.end())return it->second;bool ok=true;for(int x:parts[r])if(bad[x^d]){ok=false;break;}memo[key]=ok;return ok;};
for(int b:B){int target=b&mask;vector<pair<int,array<Col,5>>> prev;unordered_set<int>seen;bool found=false;int known=(b>>p)&pm;
auto visit=[&](array<Col,5> ed){U ful=0;for(auto c:ed)ful^=c.full;if((ful&mask)!=target)throw runtime_error("badprefix");int tail=(ful>>p)&tm;if(!seen.insert(tail).second)return;for(int k=0;k<(int)prev.size();k++){int d=tail^prev[k].first;if(!F[d]||passes(d,(known^prev[k].first)&pm)){out<<b<<' '<<d<<' '<<int(F[d])<<' '<<((known^prev[k].first)&pm);for(auto c:prev[k].second)out<<' '<<c.l<<' '<<c.i;for(auto c:ed)out<<' '<<c.l<<' '<<c.i;out<<'\n';cond+=F[d];found=true;return;}}if(prev.size()<64)prev.push_back({tail,ed});};
for(int i=0;i<n&&!found;i++)for(int j=i;j<n&&!found;j++){int v=target^C[i].v^C[j].v;if(tri[v][0]<0)continue;for(int code:tri[v]){if(code<0||found)break;array<int,5> ids={i,j,code&511,(code>>9)&511,(code>>18)&511};array<Col,5> ed;for(int s=0;s<5;s++)ed[s]=C[ids[s]];visit(ed);for(int s=0;s<5&&!found;s++)for(auto alt:vars[ids[s]]){if(found)break;auto ee=ed;ee[s]=alt;visit(ee);}}}
if(found)done++;else{miss++;fail<<b<<'\n';}if(++bidx%1000==0)cerr<<bidx<<" done "<<done<<" miss "<<miss<<" cond "<<cond<<" memo "<<memo.size()<<endl;}
cerr<<"FINAL "<<done<<" "<<miss<<" conditioned "<<cond<<endl;
}

```

## shannon_apex_rescue26_p28.cpp

```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
U mul(U a,U b){U r=0;while(b){if(b&1)r^=a;a<<=1;b>>=1;}return r;}
vector<U> gs(int K,int w){U A=1;for(int i=3;i<w;i++)A|=1ull<<i;U m=(1ull<<w)-1;vector<U>g={1,A,mul(A,A)&m};for(int l=3;l<K;l++)g.push_back((mul(A^2,g[l-1])^mul(A<<1,g[l-2])^(g[l-3]<<3))&m);return g;}
template<class T> vector<T> read(string fn){ifstream f(fn,ios::binary|ios::ate);auto n=f.tellg();f.seekg(0);vector<T>a(n/sizeof(T));f.read((char*)a.data(),n);return a;}
struct Col{U full;int v,l,i;};
int main(int argc,char**argv){int p=argc>1?atoi(argv[1]):27,t=26,K=54,mask=(1<<p)-1,tm=(1<<t)-1;auto g=gs(K,56);auto F=read<uint8_t>("/tmp/shannon_apex_diff26.bin");vector<int>bads;ifstream ff("/tmp/shannon_apex_guard26_fail23.txt");int b;while(ff>>b)bads.push_back(b);vector<Col>C{{0,0,-1,-1}};vector<vector<Col>>vars(1);unordered_map<int,int>idx{{0,0}};
for(int i=0;i<p;i++)for(int l=0;l<K;l++){U full=(g[l]<<i)&((1ull<<(p+t))-1);int v=full&mask;int h;if(!idx.count(v)){h=C.size();idx[v]=h;C.push_back({full,v,l,i});vars.push_back({});}else h=idx[v];if(!vars[h].empty()&&find_if(vars[h].begin(),vars[h].end(),[&](Col z){return z.full==full;})!=vars[h].end())continue;vars[h].push_back({full,v,l,i});}
int n=C.size();unordered_map<int,array<int,2>> tri;tri.reserve(7000000);for(int i=0;i<n;i++)for(int j=i;j<n;j++)for(int k=j;k<n;k++){int v=C[i].v^C[j].v^C[k].v,code=i|(j<<9)|(k<<18);auto it=tri.find(v);if(it==tri.end())tri.emplace(v,array<int,2>{code,-1});else if(it->second[1]<0)it->second[1]=code;}
cerr<<"bank "<<n-1<<" triple "<<tri.size()<<endl;ofstream out("/tmp/shannon_apex_rescue26_p"+to_string(p)+".txt"),fail("/tmp/shannon_apex_rescue26_fail"+to_string(p)+".txt");int done=0,miss=0;uint32_t seed=123456789;auto rnd=[&](){seed=1664525u*seed+1013904223u;return seed;};for(int b:bads)for(int e=0;e<1<<(p-25);e++){int target=b+(e<<25);vector<pair<int,array<Col,6>>> prev;unordered_set<int>seen;bool found=false;
auto visit=[&](array<Col,6> ed){U ful=0;for(auto c:ed)ful^=c.full;if((ful&mask)!=target)throw runtime_error("badprefix");int tail=(ful>>p)&tm;if(!seen.insert(tail).second)return;for(int k=0;k<(int)prev.size();k++){int d=tail^prev[k].first;if(!F[d]){out<<target<<' '<<d;for(auto c:prev[k].second)out<<' '<<c.l<<' '<<c.i;for(auto c:ed)out<<' '<<c.l<<' '<<c.i;out<<'\n';found=true;return;}}if(prev.size()<128)prev.push_back({tail,ed});};
for(int q=0;q<30000&&!found;q++){int i=rnd()%n,j=rnd()%n,k=rnd()%n;int v=target^C[i].v^C[j].v^C[k].v;auto it=tri.find(v);if(it==tri.end())continue;for(int code:it->second){if(code<0||found)break;array<int,6> ids={i,j,k,code&511,(code>>9)&511,(code>>18)&511};array<Col,6> ed;for(int s=0;s<6;s++)ed[s]=C[ids[s]];visit(ed);for(int s=0;s<6&&!found;s++)for(auto alt:vars[ids[s]]){if(found)break;auto ee=ed;ee[s]=alt;visit(ee);}}}
if(found)done++;else{miss++;fail<<target<<'\n';cerr<<"miss "<<target<<" tails "<<seen.size()<<endl;}}
cerr<<"FINAL "<<done<<" "<<miss<<endl;
}

```

## shannon_apex_guard27.cpp

```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using I=int64_t;
U mul(U a,U b){U r=0;while(b){if(b&1)r^=a;a<<=1;b>>=1;}return r;}
vector<U> gs(int K,int w){U A=1;for(int i=3;i<w;i++)A|=1ull<<i;U m=(1ull<<w)-1;vector<U>g={1,A,mul(A,A)&m};for(int l=3;l<K;l++)g.push_back((mul(A^2,g[l-1])^mul(A<<1,g[l-2])^(g[l-3]<<3))&m);return g;}
template<class T> vector<T> read(string fn){ifstream f(fn,ios::binary|ios::ate);auto n=f.tellg();f.seekg(0);vector<T>a(n/sizeof(T));f.read((char*)a.data(),n);return a;}
struct Col{U full;int v,l,i;};
int main(int argc,char**argv){int p=argc>1?atoi(argv[1]):22,t=27,K=54,mask=(1<<p)-1,tm=(1<<t)-1;auto g=gs(K,56);vector<int>B;ifstream ob("/tmp/shannon_apex_rescue26_fail28.txt");int tmp;while(ob>>tmp)B.push_back(tmp);auto B2=read<int>("/tmp/shannon_apex_bad27.bin");auto F=read<uint8_t>("/tmp/shannon_apex_diff27.bin");vector<uint8_t>bad(1<<t);int pm=(1<<(28-p))-1;array<vector<int>,64> parts;for(int x:B2){bad[x]=1;parts[x&pm].push_back(x);}
vector<Col>C{{0,0,-1,-1}};vector<vector<Col>>vars(1);unordered_map<int,int>idx{{0,0}};
for(int i=0;i<p;i++)for(int l=0;l<K;l++){U full=g[l]<<i;full&=(1ull<<(p+t))-1;int v=full&mask;int h;if(!idx.count(v)){h=C.size();idx[v]=h;C.push_back({full,v,l,i});vars.push_back({});}else h=idx[v];if(!vars[h].empty()&&find_if(vars[h].begin(),vars[h].end(),[&](Col z){return z.full==full;})!=vars[h].end())continue;vars[h].push_back({full,v,l,i});}
int n=C.size(),N=1<<p; vector<array<int,4>> tri(N);for(auto&x:tri)x.fill(-1);for(int i=0;i<n;i++)for(int j=i;j<n;j++)for(int k=j;k<n;k++){int v=C[i].v^C[j].v^C[k].v;for(auto &s:tri[v])if(s<0){s=i|(j<<9)|(k<<18);break;}}
cerr<<"bank "<<n-1<<endl;ofstream out("/tmp/shannon_apex_guard27_p"+to_string(p)+".txt"),fail("/tmp/shannon_apex_guard27_fail"+to_string(p)+".txt");int done=0,miss=0,cond=0,bidx=0;unordered_map<U,bool>memo;
auto passes=[&](int d,int r){if(!F[d])return true;U key=((U)d<<6)|r;auto it=memo.find(key);if(it!=memo.end())return it->second;bool ok=true;for(int x:parts[r])if(bad[x^d]){ok=false;break;}memo[key]=ok;return ok;};
for(int b:B){int target=b&mask;vector<pair<int,array<Col,5>>> prev;unordered_set<int>seen;bool found=false;int known=(b>>p)&pm;
auto visit=[&](array<Col,5> ed){U ful=0;for(auto c:ed)ful^=c.full;if((ful&mask)!=target)throw runtime_error("badprefix");int tail=(ful>>p)&tm;if(!seen.insert(tail).second)return;for(int k=0;k<(int)prev.size();k++){int d=tail^prev[k].first;if(!F[d]||passes(d,(known^prev[k].first)&pm)){out<<b<<' '<<d<<' '<<int(F[d])<<' '<<((known^prev[k].first)&pm);for(auto c:prev[k].second)out<<' '<<c.l<<' '<<c.i;for(auto c:ed)out<<' '<<c.l<<' '<<c.i;out<<'\n';cond+=F[d];found=true;return;}}if(prev.size()<64)prev.push_back({tail,ed});};
for(int i=0;i<n&&!found;i++)for(int j=i;j<n&&!found;j++){int v=target^C[i].v^C[j].v;if(tri[v][0]<0)continue;for(int code:tri[v]){if(code<0||found)break;array<int,5> ids={i,j,code&511,(code>>9)&511,(code>>18)&511};array<Col,5> ed;for(int s=0;s<5;s++)ed[s]=C[ids[s]];visit(ed);for(int s=0;s<5&&!found;s++)for(auto alt:vars[ids[s]]){if(found)break;auto ee=ed;ee[s]=alt;visit(ee);}}}
if(found)done++;else{miss++;fail<<b<<'\n';}if(++bidx%1000==0)cerr<<bidx<<" done "<<done<<" miss "<<miss<<" cond "<<cond<<" memo "<<memo.size()<<endl;}
cerr<<"FINAL "<<done<<" "<<miss<<" conditioned "<<cond<<endl;
}

```

## shannon_apex_allmenu27.cpp

```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
U mul(U a,U b){U r=0;while(b){if(b&1)r^=a;a<<=1;b>>=1;}return r;}
vector<U> gs(int K,int w){U A=1;for(int i=3;i<w;i++)A|=1ull<<i;U m=(1ull<<w)-1;vector<U>g={1,A,mul(A,A)&m};for(int l=3;l<K;l++)g.push_back((mul(A^2,g[l-1])^mul(A<<1,g[l-2])^(g[l-3]<<3))&m);return g;}
template<class T> vector<T> read(string fn){ifstream f(fn,ios::binary|ios::ate);auto n=f.tellg();f.seekg(0);vector<T>a(n/sizeof(T));f.read((char*)a.data(),n);return a;}
struct Col{U full;int v,l,i;};
int main(){int p=22,t=27,K=54,mask=(1<<p)-1,tm=(1<<t)-1,pm=63;auto g=gs(K,56);vector<int>B;ifstream ff("/tmp/shannon_apex_final_rescue.txt");int b;while(ff>>b)B.push_back(b);auto B2=read<int>("/tmp/shannon_apex_bad27.bin");vector<uint8_t>bad(1<<t);array<vector<int>,64> parts;for(int x:B2){bad[x]=1;parts[x&pm].push_back(x);}
vector<Col>C{{0,0,-1,-1}};vector<vector<Col>>vars(1);vars[0].push_back(C[0]);unordered_map<int,int>idx{{0,0}};
for(int i=0;i<p;i++)for(int l=0;l<K;l++){U full=(g[l]<<i)&((1ull<<(p+t))-1);int v=full&mask;int h;if(!idx.count(v)){h=C.size();idx[v]=h;C.push_back({full,v,l,i});vars.push_back({});}else h=idx[v];if(find_if(vars[h].begin(),vars[h].end(),[&](Col z){return z.full==full;})==vars[h].end())vars[h].push_back({full,v,l,i});}
int n=C.size();unordered_map<int,vector<int>> tri;tri.reserve(2000000);for(int i=0;i<n;i++)for(int j=i;j<n;j++)for(int k=j;k<n;k++)tri[C[i].v^C[j].v^C[k].v].push_back(i|(j<<9)|(k<<18));
cerr<<"bank "<<n-1<<" triple "<<tri.size()<<endl;ofstream out("/tmp/shannon_apex_allmenu27.txt"),fail("/tmp/shannon_apex_allmenu27_fail.txt");int done=0,miss=0;
for(int b:B){int target=b&mask,known=(b>>p)&pm;bool found=false,first=true;vector<int>host;vector<array<Col,5>> menu;unordered_set<int>seen;
auto visit=[&](array<Col,5> ed){U ful=0;for(auto c:ed)ful^=c.full;if((ful&mask)!=target)throw runtime_error("badprefix");int tail=(ful>>p)&tm;if(!seen.insert(tail).second)return;if(first){first=false;for(int y:parts[(known^tail)&pm])host.push_back(y^tail);menu.push_back(ed);}else{auto old=host.size();host.erase(remove_if(host.begin(),host.end(),[&](int x){return !bad[x^tail];}),host.end());if(host.size()<old)menu.push_back(ed);}if(host.empty())found=true;};
for(int i=0;i<n&&!found;i++)for(int j=i;j<n&&!found;j++){int v=target^C[i].v^C[j].v;auto it=tri.find(v);if(it==tri.end())continue;for(int code:it->second){if(found)break;array<int,5>ids={i,j,code&511,(code>>9)&511,(code>>18)&511};if(ids[2]<j)continue;array<Col,5>ed;auto rec=[&](auto&&self,int z)->void{if(found)return;if(z==5){visit(ed);return;}for(auto c:vars[ids[z]]){ed[z]=c;self(self,z+1);if(found)return;}};rec(rec,0);}}
if(found){done++;out<<b<<' '<<menu.size();for(auto ed:menu)for(auto c:ed)out<<' '<<c.l<<' '<<c.i;out<<'\n';}else{miss++;fail<<b<<'\n';}cerr<<b<<" found "<<found<<" menu "<<menu.size()<<" tails "<<seen.size()<<" hostile "<<host.size()<<endl;}
cerr<<"FINAL "<<done<<" "<<miss<<endl;
}

```

## shannon_apex_allmenu28.cpp

```cpp
#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
U mul(U a,U b){U r=0;while(b){if(b&1)r^=a;a<<=1;b>>=1;}return r;}
vector<U> gs(int K,int w){U A=1;for(int i=3;i<w;i++)A|=1ull<<i;U m=(1ull<<w)-1;vector<U>g={1,A,mul(A,A)&m};for(int l=3;l<K;l++)g.push_back((mul(A^2,g[l-1])^mul(A<<1,g[l-2])^(g[l-3]<<3))&m);return g;}
template<class T> vector<T> read(string fn){ifstream f(fn,ios::binary|ios::ate);auto n=f.tellg();f.seekg(0);vector<T>a(n/sizeof(T));f.read((char*)a.data(),n);return a;}
struct Col{U full;int v,l,i;};
int main(){int p=21,t=28,K=54,mask=(1<<p)-1,tm=(1<<t)-1,pm=127;auto g=gs(K,56);vector<int>B;ifstream ff("/tmp/shannon_apex_allmenu27_fail.txt");int b;while(ff>>b)B.push_back(b);auto B2=read<int>("/tmp/shannon_apex_bad28.bin");vector<uint8_t>bad(1<<t);array<vector<int>,128> parts;for(int x:B2){bad[x]=1;parts[x&pm].push_back(x);}
vector<Col>C{{0,0,-1,-1}};vector<vector<Col>>vars(1);vars[0].push_back(C[0]);unordered_map<int,int>idx{{0,0}};
for(int i=0;i<p;i++)for(int l=0;l<K;l++){U full=(g[l]<<i)&((1ull<<(p+t))-1);int v=full&mask;int h;if(!idx.count(v)){h=C.size();idx[v]=h;C.push_back({full,v,l,i});vars.push_back({});}else h=idx[v];if(find_if(vars[h].begin(),vars[h].end(),[&](Col z){return z.full==full;})==vars[h].end())vars[h].push_back({full,v,l,i});}
int n=C.size();unordered_map<int,vector<int>> tri;tri.reserve(2000000);for(int i=0;i<n;i++)for(int j=i;j<n;j++)for(int k=j;k<n;k++)tri[C[i].v^C[j].v^C[k].v].push_back(i|(j<<9)|(k<<18));
cerr<<"bank "<<n-1<<" triple "<<tri.size()<<endl;ofstream out("/tmp/shannon_apex_allmenu28.txt"),fail("/tmp/shannon_apex_allmenu28_fail.txt");int done=0,miss=0;
for(int b:B){int target=b&mask,known=(b>>p)&pm;bool found=false,first=true;vector<int>host;vector<array<Col,5>> menu;unordered_set<int>seen;
auto visit=[&](array<Col,5> ed){U ful=0;for(auto c:ed)ful^=c.full;if((ful&mask)!=target)throw runtime_error("badprefix");int tail=(ful>>p)&tm;if(!seen.insert(tail).second)return;if(first){first=false;for(int y:parts[(known^tail)&pm])host.push_back(y^tail);menu.push_back(ed);}else{auto old=host.size();host.erase(remove_if(host.begin(),host.end(),[&](int x){return !bad[x^tail];}),host.end());if(host.size()<old)menu.push_back(ed);}if(host.empty())found=true;};
for(int i=0;i<n&&!found;i++)for(int j=i;j<n&&!found;j++){int v=target^C[i].v^C[j].v;auto it=tri.find(v);if(it==tri.end())continue;for(int code:it->second){if(found)break;array<int,5>ids={i,j,code&511,(code>>9)&511,(code>>18)&511};if(ids[2]<j)continue;array<Col,5>ed;auto rec=[&](auto&&self,int z)->void{if(found)return;if(z==5){visit(ed);return;}for(auto c:vars[ids[z]]){ed[z]=c;self(self,z+1);if(found)return;}};rec(rec,0);}}
if(found){done++;out<<b<<' '<<menu.size();for(auto ed:menu)for(auto c:ed)out<<' '<<c.l<<' '<<c.i;out<<'\n';}else{miss++;fail<<b<<'\n';}cerr<<b<<" found "<<found<<" menu "<<menu.size()<<" tails "<<seen.size()<<" hostile "<<host.size()<<endl;}
cerr<<"FINAL "<<done<<" "<<miss<<endl;
}

```

## shannon_apex28.cpp

```cpp
#include <bits/stdc++.h>
using namespace std; using U=uint64_t;using I=int64_t;
U mul(U a,U b) {U r=0;while(b){if(b&1)r^=a;a<<=1;b>>=1;}return r;}
vector<U> gs(int K,int w){U A=1;for(int i=3;i<w;i++)A|=1ull<<i;U m=(1ull<<w)-1;vector<U> g={1,A,mul(A,A)&m};for(int l=3;l<K;l++)g.push_back((mul(A^2,g[l-1])^mul(A<<1,g[l-2])^(g[l-3]<<3))&m);return g;}
void wht(vector<I>&a){size_t N=a.size();for(size_t h=1;h<N;h*=2){for(size_t i=0;i<N;i+=2*h){for(size_t j=i;j<i+h;j++){I x=a[j], y=a[j+h];a[j]=x+y;a[j+h]=x-y;}}}}
int main(int argc,char**argv){int w=argc>1?atoi(argv[1]):26;int N=1<<w,m=N-1;auto g=gs(54,56);vector<I>a(N);set<int>s={0};for(int i=0;i<w;i++)for(U x:g)s.insert((x<<i)&m);for(auto x:s)a[x]=1;cerr<<"cols "<<s.size()-1<<endl;wht(a);__int128 bound=0;for(auto &v:a){v=v*v*v*v*v;bound+=v<0?-__int128(v):__int128(v);}if(bound>=__int128(1)<<63)throw runtime_error("overflow");cerr<<"fwd complete"<<endl;wht(a);vector<int>B;for(int i=0;i<N;i++){if(a[i]<0||a[i]%N)throw runtime_error("nonexact");if(!a[i])B.push_back(i);}cerr<<"bad "<<B.size()<<endl;string path="/tmp/shannon_apex_bad"+to_string(w)+".bin";ofstream f(path,ios::binary);f.write((char*)B.data(),B.size()*4);f.close();if(w==28)return 0;fill(a.begin(),a.end(),0);for(int x:B)a[x]=1;wht(a);for(auto &v:a)v=v*v;wht(a);vector<uint8_t> F(N);long count=0;for(int i=0;i<N;i++){if(a[i]<0||a[i]%N)throw runtime_error("nonexact xor");F[i]=a[i]!=0;count+=F[i];}cerr<<"bad diff "<<count<<endl;path="/tmp/shannon_apex_diff"+to_string(w)+".bin";ofstream f2(path,ios::binary);f2.write((char*)F.data(),F.size());}

```

## shannon_apex_verify49.py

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
K=54;w=56;A=1+sum(1<<k for k in range(3,w));mask=(1<<w)-1
G=[1,A,mul(A,A)&mask]
for l in range(3,K):G.append((mul(A^2,G[-1])^mul(A<<1,G[-2])^(G[-3]<<3))&mask)
D=[1,2,4]
for i in range(3,230):D.append((D[-1]<<1)^D[-1]^(D[-2]<<1)^D[-3])
count=0
for T in [120,190]:
 for l in range(K):
  for i in range(54):
   s=T-i;P=mul(D[l],D[s-l]);v=0
   for k in range(s,T-54,-1):
    if (P>>k)&1:P^=D[k];v|=1<<(T-k)
   assert v==((G[l]<<i)&((1<<54)-1));count+=1
B={w:set(loadint(w)) for w in [25,26,27,28]}
F={w:Path(f'/tmp/shannon_apex_diff{w}.bin').read_bytes() for w in [26,27]}
parts={}
def part(t,k):
 key=(t,k)
 if key not in parts:
  a=[[] for _ in range(1<<k)]
  for x in B[t]:a[x&((1<<k)-1)].append(x)
  parts[key]=a
 return parts[key]
def full(ed,p):
 z=0
 for l,i in zip(ed[::2],ed[1::2]):
  if l>=0:
   assert 0<=l<K and 0<=i<p
   z^=G[l]<<i
 return z
def lines(path):return [list(map(int,r.split())) for r in Path('/tmp/'+path).read_text().splitlines()]
def pairs(path,p,t,known,expected):
 passed=set();cond=0
 for b,d,flag,r,*ed in lines(path):
  assert len(ed)==20 and b in expected and b not in passed
  u,v=full(ed[:10],p),full(ed[10:],p);m=(1<<p)-1;tm=(1<<t)-1;pm=(1<<known)-1
  assert (u&m)==b&m==(v&m) and ((u^v)>>p)&tm==d and ((b>>p)^(u>>p))&pm==r
  assert flag==F[t][d]
  if flag:assert all((x^d) not in B[t] for x in part(t,known)[r]);cond+=1
  passed.add(b)
 return passed,cond
first,c1=pairs('shannon_apex_guard26_p23.txt',23,26,2,B[25]);failed=B[25]-first
assert failed==set(map(int,Path('/tmp/shannon_apex_guard26_fail23.txt').read_text().split()))
extended={b+(e<<25) for b in failed for e in range(8)}
second=set()
for b,d,*ed in lines('shannon_apex_rescue26_p28.txt'):
 assert len(ed)==24 and b in extended and b not in second
 u,v=full(ed[:12],28),full(ed[12:],28)
 assert (u&((1<<28)-1))==b==(v&((1<<28)-1)) and ((u^v)>>28)&((1<<26)-1)==d and not F[26][d]
 second.add(b)
failed2=extended-second
assert failed2==set(map(int,Path('/tmp/shannon_apex_rescue26_fail28.txt').read_text().split()))
third,c3=pairs('shannon_apex_guard27_p22.txt',22,27,6,failed2);failed3=failed2-third
assert failed3==set(map(int,Path('/tmp/shannon_apex_guard27_fail22.txt').read_text().split()))
def menus(path,p,t,k,expect):
 passed=set()
 for b,n,*ed in lines(path):
  assert b in expect and b not in passed and len(ed)==10*n
  u=[full(ed[i*10:(i+1)*10],p) for i in range(n)]
  assert all((x&((1<<p)-1))==(b&((1<<p)-1)) for x in u)
  tail=[(x>>p)&((1<<t)-1) for x in u]
  r=((b>>p)^tail[0])&((1<<k)-1)
  assert all(any((y^tail[0]^v) not in B[t] for v in tail[1:]) for y in part(t,k)[r])
  passed.add(b)
 return passed
fourth=menus('shannon_apex_allmenu27.txt',22,27,6,failed3);failed4=failed3-fourth
assert failed4==set(map(int,Path('/tmp/shannon_apex_allmenu27_fail.txt').read_text().split()))
fifth=menus('shannon_apex_allmenu28.txt',21,28,7,failed4)
assert fifth==failed4
print('physical',count,'badsets',[(w,len(B[w]))for w in B])
print('first',len(first),c1,'extended',len(extended),'second',len(second),'third',len(third),c3,'fourth',len(fourth),'fifth',len(fifth))
for p in ['shannon_apex_guard26_p23.txt','shannon_apex_rescue26_p28.txt','shannon_apex_guard27_p22.txt','shannon_apex_allmenu27.txt','shannon_apex_allmenu28.txt','shannon_apex_bad27.bin','shannon_apex_bad28.bin']:
 print(p,sha256(Path('/tmp/'+p).read_bytes()).hexdigest())

```
