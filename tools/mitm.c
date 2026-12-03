// Bidirectional exhaustive search: exact optimal HTM length up to 2*D, else lower bound 2*D+1.
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
#include "moves.h"
#define D 6
typedef struct { uint64_t a,b,c; } Key; // c low 4 bits = depth
static Key *tab; static size_t ntab=0, cap=0;
static int SKIP[48]; // slots excluding centers
static Key pack(const unsigned char *s,int d){
  Key k={0,0,0}; uint64_t *w[3]={&k.a,&k.b,&k.c}; int bit=0;
  for(int i=0;i<48;i++){ int v=s[SKIP[i]]; int wi=bit/64, sh=bit%64;
    *w[wi]|=(uint64_t)v<<sh; if(sh>61&&wi<2) *w[wi+1]|=(uint64_t)v>>(64-sh); bit+=3; }
  // 144 bits used: a,b full; c has 16 bits -> shift up and add depth
  k.c=(k.c<<4)|d; return k;
}
static int cmpk(const void*x,const void*y){const Key*p=x,*q=y;
  if(p->a!=q->a) return p->a<q->a?-1:1; if(p->b!=q->b) return p->b<q->b?-1:1;
  if(p->c!=q->c) return p->c<q->c?-1:1; return 0;}
static int cmpnod(const Key*p,const Key*q){
  if(p->a!=q->a) return p->a<q->a?-1:1; if(p->b!=q->b) return p->b<q->b?-1:1;
  uint64_t x=p->c>>4,y=q->c>>4; if(x!=y) return x<y?-1:1; return 0;}
static void mv(const unsigned char*s,unsigned char*t,int m){for(int i=0;i<54;i++)t[i]=s[MP[m][i]];}
static int ok(int prev,int m){ if(prev<0) return 1; int f=m/3,p=prev/3; if(f==p) return 0; if(f%3==p%3 && f<p) return 0; return 1; }
static void build(unsigned char*s,int d,int prev){
  if(ntab==cap){cap=cap?cap*2:1<<20; tab=realloc(tab,cap*sizeof(Key));}
  tab[ntab++]=pack(s,d); if(d==D) return;
  unsigned char t[54]; for(int m=0;m<18;m++) if(ok(prev,m)){mv(s,t,m); build(t,d+1,m);} }
static int lookup(const unsigned char*s){ Key k=pack(s,0); size_t lo=0,hi=ntab;
  while(lo<hi){size_t mid=(lo+hi)/2; int c=cmpnod(&tab[mid],&k); if(c<0) lo=mid+1; else hi=mid;}
  if(lo<ntab && cmpnod(&tab[lo],&k)==0) return tab[lo].c&15; return -1;}
static int best=99; static int path[16], bestB[16], bestBn; static unsigned char bestMid[54];
static void searchB(unsigned char*s,int k,int prev,int maxk){
  int d=lookup(s); if(d>=0 && k+d<best){best=k+d; bestBn=k; memcpy(bestB,path,sizeof(int)*k); memcpy(bestMid,s,54);}
  if(k==maxk) return; unsigned char t[54];
  for(int m=0;m<18;m++) if(ok(prev,m)){ mv(s,t,m); path[k]=m; searchB(t,k+1,m,maxk);} }
static int pa[16]; static int found=0;
static void findA(unsigned char*s,const unsigned char*goal,int k,int d,int prev){
  if(found) return; if(k==d){ if(!memcmp(s,goal,54)){found=1;} return;}
  unsigned char t[54]; for(int m=0;m<18&&!found;m++) if(ok(prev,m)){mv(s,t,m); pa[k]=m; findA(t,goal,k+1,d,m);} }
int main(int argc,char**argv){
  int j=0; for(int i=0;i<54;i++) if(i%9!=4) SKIP[j++]=i;
  unsigned char solved[54]; for(int i=0;i<54;i++) solved[i]=i/9;
  build(solved,0,-1); qsort(tab,ntab,sizeof(Key),cmpk);
  size_t w=0; for(size_t i=0;i<ntab;i++) if(w==0||cmpnod(&tab[w-1],&tab[i])) tab[w++]=tab[i]; ntab=w;
  fprintf(stderr,"table %zu states\n",ntab);
  char line[4096];
  while(fgets(line,sizeof line,stdin)){ // each line: 54-char facelet string URFDLB letters
    unsigned char T[54]; const char*F="URFDLB"; for(int i=0;i<54;i++) T[i]=strchr(F,line[i])-F;

    // full search over B depths to guarantee min
    best=99; searchB(T,0,-1,D);
    if(best>2*D){ printf("LB %d\n",2*D+1); fflush(stdout); continue; }
    int d=best-bestBn; found=0; findA(solved,bestMid,0,d,-1);
    // G = A followed by inverse(B)
    printf("OPT %d :",best); for(int i=0;i<d;i++) printf(" %s",MN[pa[i]]);
    for(int i=bestBn-1;i>=0;i--){int m=bestB[i]; int inv=(m/3)*3+(2-m%3); printf(" %s",MN[inv]);}
    printf("\n"); fflush(stdout);
  }
}
