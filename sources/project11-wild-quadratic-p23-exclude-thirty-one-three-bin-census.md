# Quadratic splitting at 23 needs at least 32 roots

**Exact finite bracket: 32–45 roots**, at every cluster depth, for the first-wild whole-determinant collision with normalized roots split over the unramified quadratic. This excludes 31, improving the [31–45 bracket](https://github.com/eliottcassidy2000/absolute-shtuka/blob/18272cb7b5790a95d3f4051e29fac03a5a319238/sources/project11-wild-quadratic-p23-exclude-thirty.md); it says nothing about the terminal Witt witness.

A 31-root example reduces after stripping the zero residue factors and dilating to `F=X^d(X^23+1)+R`, with `d≤8, deg R<d, R(0)≠0`. Earlier work excludes d≤7 and requires at least 24 distinct nonzero sites. At d=8 there are at most nine rational ones, by substituting X^23=X, so there must be at least eight conjugate pairs.

## Exact three-bin sieve

Represent the 253 conjugate pairs by a+bi with i²=−1 and 1≤b≤11, then distribute the representatives cyclically into three bins of sizes 85,84,84. A row with eight pairs contributes at least seven pair-of-pair incidences wholly within one bin: the minimum of Σ binom(k_j,2) is at 3,3,2. Thus count only 10,542 systems, not all 31,878. Each consists of four independent linear conditions from two coprime monic quadratics, fixing the bottom four coefficients once the top four are given.

When a row's within-bin counter first reaches seven, verify it directly against all 253 quadratic pairs and all 22 rational nonzero sites. This checks **261,020** rows (including harmless ones with fewer than eight actual pairs). The maximum is **23** sites, reached for the increasing coefficient row (10,7,17,7,8,21,15,0): eleven pairs and one rational site. Rows not checked have at most seven pairs, so they too have at most 23 sites. A row's counter is bounded by binom(15,2), since F has degree 31, so a byte cannot wrap.

## Executable C

Compile with `cc -O3 quad_partition.c -o quad_partition`. Run `./quad_partition 8` for all 23 shards, or `./quad_partition 8 w $((w+1))` for shard w. All shards had zero survivors; the largest site total was 23. Running `./quad_partition 7` independently reproduces the prior 130-candidate total and maximum 21 for candidates meeting at least eight pairs, with no survivors. Degree seven uses all overlaps. The quadratic upper bound of 45 is unchanged.

```c

#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>

#define P 23
#define N 253
#define W 6436343
typedef struct {int a,b;} F;
typedef struct {uint8_t coef[4][5];} Eq;
static uint8_t hit[W], mod44[46];
static int inv[P], ca[N][2][9];
static Eq eq[32000];
static int mod(int a){a%=23;return a<0?a+23:a;}
static F mul(F x,F y){return (F){mod(x.a*y.a-x.b*y.b),mod(x.a*y.b+x.b*y.a)};}
static int id4(int a,int b,int c,int d){return a+23*b+529*c+12167*d;}
static int init(int D,int nb){
 int n=0,m=0;
 for(int i=1;i<P;i++)for(int j=1;j<P;j++)if(mod(i*j)==1)inv[i]=j;
 for(int i=0;i<46;i++)mod44[i]=i%23;
 for(int a=0;a<P;a++)for(int b=1;b<=11;b++){
  F x={a,b},u={1,0};
  for(int j=0;j<D;j++){ca[n][0][j]=u.a;ca[n][1][j]=u.b;u=mul(u,x);}
  F y=mul(u,(F){mod(-a-1),b});ca[n][0][D]=y.a;ca[n++][1][D]=y.b;
 }
 if(n!=N)abort();
 for(int i=0;i<N;i++)for(int j=i%nb;j<i;j+=nb){
  int a[4][9];memcpy(a,ca[i],sizeof ca[i]);memcpy(a+2,ca[j],sizeof ca[j]);
  for(int c=0;c<4;c++){
   int h=c;while(h<4&&!a[h][c])h++;if(h==4)abort();
   for(int t=c;t<=D;t++){int x=a[c][t];a[c][t]=a[h][t];a[h][t]=x;}
   int u=inv[a[c][c]];for(int t=c;t<=D;t++)a[c][t]=mod(a[c][t]*u);
   for(int v=0;v<4;v++)if(v!=c){int h=a[v][c];for(int t=c;t<=D;t++)a[v][t]=mod(a[v][t]-h*a[c][t]);}
  }
  for(int r=0;r<4;r++){for(int j=4;j<D;j++)eq[m].coef[r][j-4]=a[r][j];eq[m].coef[r][4]=a[r][D];}
  m++;
 }
 return m;
}
static int rational(int *r,int d){
 int n=0;for(int a=1;a<P;a++){int f=1+a;for(int j=d-1;j>=0;j--)f=mod(f*a+r[j]);n+=f==0;}return n;
}
static int pairCt(int *r,int d){
 int n=0;for(int i=0;i<N;i++){
  int a=-ca[i][0][d],b=-ca[i][1][d];
  for(int j=0;j<d;j++){a+=r[j]*ca[i][0][j];b+=r[j]*ca[i][1][j];}
  n+=(a%23==0&&b%23==0);
 }return n;
}
int main(int argc,char**argv){
 int d=argc>1 ? atoi(argv[1]):8, lo=argc>2 ? atoi(argv[2]):0, hi=argc>3 ? atoi(argv[3]):(d==8?23:1);
 if(d!=7&&d!=8) return 1;
 const int nb=d==8?3:1, want=d==8?7:28, m=init(d,nb);
 fprintf(stderr,"eq %d\n",m);
 int globalMax=0, globalHits=0;
 for(int w=lo;w<hi;w++){
  int n=0, hits=0, max=0, maxPair=0;
  for(int y=0;y<P;y++)for(int z=0;z<P;z++){
   memset(hit,0,sizeof hit);
   for(int i=0;i<m;i++){
    const uint8_t (*e)[5]=eq[i].coef;
    int a=mod(e[0][4]-e[0][1]*y-e[0][2]*z-e[0][3]*w);
    int b=mod(e[1][4]-e[1][1]*y-e[1][2]*z-e[1][3]*w);
    int c=mod(e[2][4]-e[2][1]*y-e[2][2]*z-e[2][3]*w);
    int f=mod(e[3][4]-e[3][1]*y-e[3][2]*z-e[3][3]*w);
    for(int x=0,offset=0;x<P;x++,offset+=279841){
     if(a){int k=offset+id4(a,b,c,f);if(++hit[k]==want){
      n++;int r[8]={0};for(int j=0;j<5;j++){r[j]=k%P;k/=P;}r[5]=y;r[6]=z;r[7]=w;
      int np=pairCt(r,d), nr=rational(r,d), total=2*np+nr;
      if(np>maxPair)maxPair=np;if(total>max)max=total;
      if(total>=24){
       hits++; printf("site-candidate %d %d :",np,nr);
       for(int i=0;i<d;i++) printf(" %d",r[i]);
       puts(""); fflush(stdout);
      }
     }}
     a+=23-e[0][0];a=mod44[a];b+=23-e[1][0];b=mod44[b];
     c+=23-e[2][0];c=mod44[c];f+=23-e[3][0];f=mod44[f];
    }
   }
  }
  printf("shard %d: candidates=%d maxSites=%d maxPairs=%d survivors=%d\n",w,n,max,maxPair,hits); fflush(stdout);
  if(max>globalMax)globalMax=max;globalHits+=hits;
 }
 printf("global: maxSites=%d survivors=%d\n",globalMax,globalHits);
}

```
