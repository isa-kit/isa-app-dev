((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
ac9(d,e){return C.a.a1(B.a(e.split(" "),y.h),C.b.gdG(d))},
lSj(d){var x=d.toLowerCase()
if(A.ac9(x,"folk acoustic americana bluegrass country singer"))return 0
if(A.ac9(x,"jazz swing"))return 1
if(A.ac9(x,"rock punk metal"))return 2
if(A.ac9(x,"classical string chamber orchestra"))return 4
if(A.ac9(x,"electronic dj hip rap house techno"))return 5
if(A.ac9(x,"blues soul r&b funk gospel"))return 6
if(A.ac9(x,"latin world reggae afro drum"))return 7
if(A.ac9(x,"brass ska marching"))return 9
if(A.ac9(x,"indie pop alt"))return 3
return 8},
nk6(d,e,f){var x,w,v,u,t=null
for(x=new B.ds(d),w=y.g,x=new B.aN(x,x.gF(0),w.j("aN<bw.E>")),w=w.j("bw.E"),v=7;x.l();){u=x.d
if(u==null)u=w.a(u)
v=v*31+u&16777215}x=D.dRx[A.lSj(e)]
return B.aO(t,t,t,B.bU(C.ez,t,t,new A.c8X(A.lSj(e),v,f,t),C.aG),!1,t,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,"Illustration: "+x+" (sample)",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,C.W,t)},
VT(d){var x
$.ab()
x=B.a3()
x.r=d.gv(0)
return x},
W6(d,e){var x=A.VT(d)
x.b=C.a_
x.c=e
x.d=C.b5
return x},
ud(d,e,f,g,h){return d.aP(new B.r(e,f),g,A.VT(h))},
yr(d,e,f,g,h,i,j){return d.c8(B.cE(new B.a4(e,f,e+g,f+h),new B.bb(i,i)),A.VT(j))},
QN(d,e,f,g,h,i,j){return d.bs(new B.r(e,f),new B.r(g,h),A.W6(j,i))},
l6l(d,e){var x=d.a
x.translate(50,50)
d.xS(0,e)
x.translate(-50,-50)},
cE9(d,e,f,g){var x=e-6,w=f-4
d.nJ(new B.a4(x,w,x+12,w+8),A.VT(g))
w=e+5
x=f-22
A.QN(d,w,f,w,x,2.4,g)
A.QN(d,w,x,e+11,f-16,2.4,g)},
lNK(d,e,f){var x,w,v,u,t=B.aY($.ab().r)
t.O(new B.bi(e[0],e[1]))
for(x=t.e,w=2;w<e.length;w+=2){v=new B.aG(e[w],e[w+1])
x.push(v)
u=t.d
if(u!=null)v.aF(u)}t.O(new B.cC())
d.aw(t,f)},
c8X:function c8X(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[11],A)
D=c[32]
A.c8X.prototype={
au(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this.d,d=B.aL(e,C.G,0.88)
d.toString
x=B.aL(e,C.G,0.5)
x.toString
w=B.aL(e,C.aj,0.45)
w.toString
v=C.G.D(0.1)
u=a1.a
t=a1.b
a0.bE(new B.a4(0,0,0+u,0+t),A.VT(e))
s=this.c
r=14+C.h.T(s,7)
q=C.e.eA(u+t,r)+2
for(p=a0.a,o=r/2,n=0;n<q;++n){m=n*r
switch(C.h.T(s,4)){case 0:l=A.W6(v,4).a5()
p.drawLine.apply(p,[m,0,m-t,t,l])
l.delete()
break
case 1:for(k=o;k<t;k+=r){l=A.VT(v).a5()
p.drawCircle(m,k,2,l)
l.delete()}break
case 2:l=A.W6(v,3).a5()
p.drawCircle(u,t,m,l)
l.delete()
break
default:l=A.W6(v,2).a5()
p.drawLine.apply(p,[0,m,u,m,l])
l.delete()}}j=Math.min(u,t)/100
p.translate(u/2,t/2)
a0.nd(0,(s&8)===0?j:-j,j)
p.translate(-50,-50)
switch(this.b){case 0:A.cE9(a0,80,30,d)
A.l6l(a0,-0.55)
A.yr(a0,46.5,6,7,40,2,x)
A.yr(a0,44,0,12,10,3,w)
A.ud(a0,50,70,19,d)
A.ud(a0,50,48,14,d)
A.ud(a0,50,58,6.5,w)
A.yr(a0,42,74,16,4,2,w)
for(m=48;m<53;m+=2)A.QN(a0,m,4,m,76,0.7,w)
break
case 1:i=B.aY($.ab().r)
i.O(new B.bi(42,16))
i.O(new B.aG(42,62))
i.O(new B.fu(42,84,58,84))
i.O(new B.fu(72,84,72,66))
i.O(new B.aG(72,58))
a0.aw(i,A.W6(d,13))
A.ud(a0,72,52,11,d)
A.ud(a0,72,52,6.5,w)
A.QN(a0,42,16,30,8,5,x)
for(o=28;o<66;o+=11)A.ud(a0,42,o,3.2,w)
A.cE9(a0,24,64,d)
break
case 2:A.lNK(a0,B.a([80,6,68,28,76,28,66,50,88,22,80,22,86,6],y.k),A.VT(d.D(0.7)))
A.l6l(a0,-0.55)
A.yr(a0,47,6,6,50,2,x)
A.yr(a0,45,0,10,9,2,w)
A.ud(a0,45,70,16,d)
A.ud(a0,58,62,12,d)
A.yr(a0,43,58,14,4,1,w)
A.yr(a0,43,66,14,4,1,w)
A.ud(a0,60,74,2.5,w)
A.ud(a0,64,68,2.5,w)
break
case 3:A.ud(a0,50,50,36,w)
for(h=31;h>14;h-=4){l=A.W6(v,1).a5()
p.drawCircle(50,50,h,l)
l.delete()}A.ud(a0,50,50,13,x)
A.ud(a0,50,50,2.5,w)
a0.mQ(B.fs(C.bq5,27),-2.5,0.9,!1,A.W6(d.D(0.55),2.5))
break
case 4:A.QN(a0,16,84,84,18,2.2,x)
A.l6l(a0,0.4)
A.ud(a0,50,66,16,d)
A.ud(a0,50,40,12.5,d)
A.ud(a0,35.5,53,5,e)
A.ud(a0,64.5,53,5,e)
A.yr(a0,47.5,14,5,52,2,w)
A.ud(a0,50,10,5,x)
A.yr(a0,46.5,70,7,11,2.5,w)
A.QN(a0,42,50,42,62,1.5,w)
A.QN(a0,58,50,58,62,1.5,w)
break
case 5:A.yr(a0,12,14,76,54,8,d)
A.ud(a0,40,41,22,w)
A.ud(a0,40,41,7,x)
A.QN(a0,76,22,60,52,3,x)
A.ud(a0,76,22,4,w)
A.ud(a0,78,60,3,w)
for(n=0;n<10;++n){g=3+C.h.T(C.h.lu(s,n),9)
e=15+n*7.8
A.QN(a0,e,82-g,e,82+g,3.5,d)}break
case 6:a0.mQ(D.k7i,0.2,2.74,!1,A.W6(x,4))
A.yr(a0,47,64,6,16,2,x)
A.yr(a0,32,80,36,7,3.5,x)
A.yr(a0,37,12,26,40,13,d)
for(o=22;o<46;o+=7)A.QN(a0,40,o,60,o,1.2,w)
for(e=[30,38],f=0;f<2;++f){h=e[f]
d=B.fs(D.bq4,h)
l=A.W6(v,2.5).a5()
p.drawArc.apply(p,[B.cV(d),-34.37746770784939,68.75493541569878,!1,l])
l.delete()
d=B.fs(D.bq4,h)
l=A.W6(v,2.5).a5()
p.drawArc.apply(p,[B.cV(d),145.5312799632291,68.75493541569878,!1,l])
l.delete()}break
case 7:A.yr(a0,20,32,26,54,10,d)
A.yr(a0,54,24,26,62,10,d)
a0.nJ(D.k6P,A.VT(x))
a0.nJ(D.k7k,A.VT(x))
for(e=[50,70],f=0;f<2;++f){o=e[f]
A.QN(a0,22,o,44,o,2,w)
d=o-6
A.QN(a0,56,d,78,d,2,w)}break
case 9:A.yr(a0,16,46,52,8,4,d)
a0.c8(B.cE(D.k7e,C.la),A.W6(d,4))
for(m=34;m<56;m+=8)A.yr(a0,m,32,5,16,2,x)
A.lNK(a0,B.a([64,46,86,32,86,68,64,54],y.k),A.VT(d))
a0.nJ(D.k7m,A.VT(w))
A.yr(a0,8,47,10,6,2,x)
A.cE9(a0,30,26,d)
break
default:A.cE9(a0,30,66,d)
A.cE9(a0,62,54,d)
A.yr(a0,36,32,32,4,2,d)
for(n=0;n<5;++n)A.ud(a0,16+n*17,18+C.h.T(C.h.lu(s,n),3)*6,2.5,x)}},
bq(d){return d.b!==this.b||!d.d.A(0,this.d)||d.c!==this.c}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inherit
x(A.c8X,B.Em)})()
B.IT(b.typeUniverse,JSON.parse('{"c8X":{"b0":[]}}'))
var y={g:B.ap("ds"),h:B.ap("O<h>"),k:B.ap("O<Z>")};(function constants(){var x=a.makeConstList
D.dRx=x(["acoustic guitar","saxophone","electric guitar and lightning","vinyl record","violin and bow","turntable and sound wave","microphone","hand drums","music notes","trumpet"],y.h)
D.bq4=new B.r(50,32)
D.k6P=new B.a4(20,27,46,37)
D.k7e=new B.a4(26,52,62,68)
D.k7i=new B.a4(30,24,70,64)
D.k7k=new B.a4(54,19,80,29)
D.k7m=new B.a4(82,32,90,68)})()};
(a=>{a["JIxIQaq9XBbzU7WdgLS0BpjSzT8="]=a.current})($__dart_deferred_initializers__);