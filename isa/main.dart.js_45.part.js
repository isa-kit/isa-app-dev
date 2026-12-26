((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,H,G,E,F,B={
mKo(){},
mKp(d){},
kKw(d,e,f,g){var x,w,v,u,t,s,r=null,q=A.a([],y.E)
for(x=y.x,w=0;w<6;++w){v=D.b7F[w]
u=C.h.U(w,3)
t=D.aYR[u]
s=12+C.h.aj(w,2)
q.push(new E.jj("a"+w,v,t.a,"",A.br(2026,6,6,s,0,0,0,0),A.br(2026,6,6,s,45,0,0,0),A.a([D.aZW[u]],x),C.l,r,r,!1))}x=A.a([],y.i)
for(w=0;w<f;++w)x.push(new E.Ha(w===0?"Rain plan: sets move indoors.":"Elm Street is closed to cars.","",r,r,!1))
v=A.a([],y.k)
if(g)C.a.p(v,D.e6o)
return E.S4("",r,q,60,v,C.yd,"",r,C.bG,r,d,!1,"en","Quillhaven, ZZ",r,G.hV,e,x,D.aYR,"","",r,F.tW)},
mWJ(d,e,f){return $.lU_().ra(d,e,f)},
mFQ(d){var x=J.D(d),w=B.kKw(!1,"Maple Row Porchfest",0,J.m(x.h(d,"signs"),!0)),v=J.m(x.h(d,"filterOn"),!0)?D.ar6:F.u8
if(J.m(x.h(d,"mode"),"filter"))return E.kB0(w.z,null,C.hx,w.Q,null,A.br(2026,6,6,12,20,0,0,0),B.jLX(),B.M6(),v,w.y,F.tW)
return E.l6p(w.z,F.i3,w.Q,null,B.jLX(),B.M6(),B.jLX(),v,w.y,F.tW)},
mMn(d){var x,w,v,u,t,s,r=null,q=2026,p=J.D(d),o=A.dp(p.h(d,"sets")),n=A.a([],y.E)
for(x=y.x,w=0;w<o;++w){v=12+w
n.push(new E.jj("c"+w,D.b7F[w],"p1","",A.br(q,6,6,v,0,0,0,0),A.br(q,6,6,v,45,0,0,0),A.a([D.aZW[C.h.U(w,3)]],x),C.l,r,r,!1))}u=p.h(d,"state")
A:{if("next"===u){x=A.br(q,6,6,11,40,0,0,0)
break A}if("upcoming"===u){x=A.br(q,6,6,9,0,0,0,0)
break A}if("done"===u){x=A.br(q,6,6,23,0,0,0,0)
break A}x=A.br(q,6,6,12,20,0,0,0)
break A}if(J.m(p.h(d,"size"),"small")){x=C.a.gI(n)
v=B.lur(p.h(d,"state"))
t=C.a.gI(n)
s=C.a.gI(n).f
s.toString
s=E.Du(t.e,s,!1,C.hx)
return new A.b1(C.cD,r,1,E.l_N(F.aby,x.b,C.a.gI(n).r,!0,r,200,r,r,o,J.m(p.h(d,"picture"),!0),v,s,r),r)}return E.l4y(n,C.hx,C.h.E(A.dp(p.h(d,"index"))-1,0,o-1),r,!0,x,r,B.M6(),r,r,r,r,r,F.u8,D.bv2,"",r,!0,J.m(p.h(d,"picture"),!0),0,0,F.m6)},
mJm(d){if(J.m(J.d(d,"button"),"zoom"))return new A.c0(new B.jvk(),null)
return new A.c0(new B.jvl(d),null)},
lur(d){var x
A:{if("next"===d){x=G.mA
break A}if("upcoming"===d){x=G.ui
break A}if("done"===d){x=G.kE
break A}x=G.h1
break A}return x},
iuQ:function iuQ(d){this.a=null
this.b=d},
iuR:function iuR(){},
jvk:function jvk(){},
jvl:function jvl(d){this.a=d},
cjK:function cjK(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
iti:function iti(d){this.a=d},
itj:function itj(){},
bel:function bel(d,e,f){this.c=d
this.d=e
this.a=f},
cfS:function cfS(){this.d=$
this.c=this.a=null},
cqY:function cqY(d,e,f){this.c=d
this.d=e
this.a=f},
cqZ:function cqZ(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g}},D
J=c[1]
A=c[0]
C=c[2]
H=c[15]
G=c[26]
E=c[14]
F=c[25]
B=a.updateHolder(c[12],B)
D=c[18]
B.iuQ.prototype={
ra(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=null,n="count",m=J.D(f),l=J.m(m.h(f,"shade"),"dark")
A:{if("screen"===e){m=new B.cqY(J.m(m.h(f,"size"),"computer"),l,o)
break A}if("ground"===e){m=p.drm(f)
break A}x="pin"===e
if(x&&J.m(m.h(f,"kind"),"sign")){m=A.aW(new B.cjK(A.aM(m.h(f,"sign")),J.m(m.h(f,"picked"),!0),J.m(m.h(f,"faded"),!0),o),o,o,o)
break A}if("mapbutton"===e){m=B.mJm(f)
break A}if("filter"===e){m=B.mFQ(f)
break A}if("card"===e){m=B.mMn(f)
break A}if(x){w=A.q(m.h(f,"label"))
if(w==null)w="12 Elm Street"
v=B.lur(m.h(f,"state"))
u=Math.max(1,A.dp(m.h(f,n)))
t=A.dp(m.h(f,n))
s=J.m(m.h(f,"picked"),!0)
r=J.m(m.h(f,"faded"),!0)
q=J.m(m.h(f,"stage"),!0)
v=A.aW(E.l8b(!1,J.m(m.h(f,"kind"),"dot"),o,!1,!r,!1,q,s,o,w,G.hV,o,o,o,o,o,u,t>0,v),o,o,o)
m=v
break A}if("chip"===e){m=new A.b1(C.aK,o,o,J.m(m.h(f,"shows"),"demo")?new A.c0(new B.iuR(),o):new E.aVv(A.dp(m.h(f,n)),J.m(m.h(f,"on"),!0),B.M6(),o),o)
break A}if("dock"===e){m=new A.b1(C.d8,o,o,p.dfL(f),o)
break A}if("topbar"===e){w=A.aM(m.h(f,"name"))
v=A.dp(m.h(f,"notices"))
m=new A.b1(C.cD,o,o,E.kAa(B.kKw(J.m(m.h(f,"demo"),!0),w,v,!1),!1,!1,!1,!1,A.dp(m.h(f,"notices")),o,B.M6(),B.M6(),B.M6(),o,o),o)
break A}if("keychip"===e){m=new B.bel(J.m(m.h(f,"open"),!0),J.m(m.h(f,"filterOn"),!0),o)
break A}m=C.a2
break A}w=A.z(d)
if(w!==p.a){p.a=w
p.b.P(0)}v=p.b
u=v.h(0,l)
if(u==null){u=l?C.aG:C.c4
w=w.eMr(u,A.a([l?G.KL:G.KM],y.q))
v.i(0,l,w)}else w=u
return new A.fU(w,A.b_(!1,C.V,!0,o,m,C.q,o,0,o,o,o,o,o,C.eC),o)},
drm(d){var x,w=J.d(d,"layout")
A:{if(2===w){x=D.j4N
break A}if(3===w){x=D.j4O
break A}x=D.j4P
break A}return x},
dfL(d){var x,w=J.D(d),v=J.m(w.h(d,"tab"),"list")?F.rL:F.n6,u=A.dp(w.h(d,"listCount")),t=J.m(w.h(d,"filterOn"),!0)?D.ar6:F.u8,s=w.h(d,"time")
A:{if("now"===s){x=D.kyF
break A}if("range"===s){x=new E.oC(F.qq,A.br(2026,6,6,0,0,0,0,0),A.br(2026,6,6,13,0,0,0,0),A.br(2026,6,6,14,30,0,0,0))
break A}x=F.m6
break A}return E.kAj(v,!0,null,J.m(w.h(d,"filterOpen"),!0),!1,!1,B.M6(),B.jLX(),B.M6(),t,u,J.m(w.h(d,"wide"),!0),null,x,null)}}
B.cjK.prototype={
G(d){var x=null,w=this.d,v=w?1.2:1,u=A.M(8),t=this.e,s=A.a([new A.cZ(0,C.b7,C.aj.C(t?0.1:0.22),C.O,3)],y.c)
if(w)s.push(new A.cZ(3,C.b7,H.dX(d).at,C.O,0))
return A.U6(C.X,new A.df(new A.Q(x,x,x,u,s,x,x,C.v),C.bz,new E.S2(C.a.fb(F.b5J,new B.iti(this),new B.itj()),30,t,x),x),x,v,!0)}}
B.bel.prototype={
Z(){return new B.cfS()}}
B.cfS.prototype={
gbbj(){var x=this.d
return x===$?this.d=this.bQv():x},
bQv(){var x=null,w=B.kKw(!1,"Maple Row Porchfest",0,!1),v=A.br(2026,6,6,12,20,0,0,0),u=this.a,t=u.c
return E.a_Y(F.n6,!0,x,F.i3,!1,!1,w,x,!1,x,x,!1,t,!1,!0,!0,F.tN,1,v,!1,x,x,x,u.d?D.ar6:F.u8,"",x,x,F.pR,x,F.m6,!1)},
b7(d){var x,w=this
w.bd(d)
x=w.a
if(d.c!==x.c||d.d!==x.d){w.gbbj().D()
w.d=w.bQv()}},
D(){this.gbbj().D()
this.al()},
G(d){var x=null
return new A.b1(C.X,x,x,E.lB0(this.gbbj(),H.dX(d),x,B.M6()),x)}}
B.cqY.prototype={
G(d){var x=this.c,w=x?16:38
x=x?8:28
return A.bU(C.eD,null,null,new B.cqZ(w,x,(this.d?G.KL:G.KM).c,null),C.aH)}}
B.cqZ.prototype={
aq(d,e){var x,w=new A.a4(0,0,0+e.a,0+e.b),v=this.b,u=A.cB(w,new A.b9(v,v))
v=this.c
x=A.cB(w.dv(-10),new A.b9(v,v))
$.aa()
v=A.a3()
v.r=C.dH.gv(0)
d.a8s(u,x,v)
v=A.a3()
v.r=this.d.gv(0)
d.c1(x,v)},
bq(d){return d.b!==this.b||d.c!==this.c||!d.d.A(0,this.d)}}
var z=a.updateTypes(["I(ot)","ot()","~()","~(ah?)","t(a7,h,Y<h,ah>)"])
B.iuR.prototype={
$1(d){return E.kQq(H.dX(d),null)},
$S:11}
B.jvk.prototype={
$1(d){return new A.b1(C.cD,null,null,E.kOi(H.dX(d),2,0,B.M6(),B.M6(),1),null)},
$S:4061}
B.jvl.prototype={
$1(d){var x,w=null,v=J.d(this.a,"locate")
A:{if("on"===v){x=F.a3y
break A}if("away"===v){x=F.a3x
break A}x=F.amL
break A}return A.aW(E.l69(H.dX(d).a===C.aG?F.amK:F.amJ,w,w,B.M6(),x,!0),w,w,w)},
$S:4062}
B.iti.prototype={
$1(d){return d.b===this.a.c},
$S:z+0}
B.itj.prototype={
$0(){return G.nz},
$S:z+1};(function installTearOffs(){var x=a._static_0,w=a._static_1,v=a.installStaticTearOff
x(B,"M6","mKo",2)
w(B,"jLX","mKp",3)
v(B,"mXG",3,null,["$3"],["mWJ"],4,0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.iuQ,A.ah)
w(A.w3,[B.iuR,B.jvk,B.jvl,B.iti])
w(A.af,[B.cjK,B.cqY])
x(B.itj,A.DL)
x(B.bel,A.al)
x(B.cfS,A.am)
x(B.cqZ,A.DU)})()
A.It(b.typeUniverse,JSON.parse('{"bel":{"al":[],"t":[]},"cjK":{"af":[],"t":[]},"cfS":{"am":["bel"]},"cqY":{"af":[],"t":[]},"cqZ":{"b0":[]}}'))
var y={E:A.as("O<jj>"),c:A.as("O<cZ>"),k:A.as("O<nH>"),i:A.as("O<Ha>"),x:A.as("O<h>"),q:A.as("O<mR<@>>")};(function constants(){var x=a.makeConstList
D.bVQ=B.mXG()
D.bv2=new E.hh("p1","12 Elm Street","12 Elm Street","North End","","",!1,null,null,null)
D.j3g=new E.hh("p2","40 Oak Avenue","40 Oak Avenue","Mill Pond","","",!1,null,null,null)
D.j3f=new E.hh("p3","7 Birch Lane","7 Birch Lane","North End","","",!1,null,null,null)
D.aYR=x([D.bv2,D.j3g,D.j3f],A.as("O<hh>"))
D.aZW=x(["Folk","Jazz","Rock"],y.x)
D.cCZ=new E.nH("f1","info","Information","","","","",C.l,null,null,null,null,null,!1)
D.cCY=new E.nH("f2","restroom","Restroom","","","","",C.l,null,null,null,null,null,!1)
D.cCX=new E.nH("f3","water","Water","","","","",C.l,null,null,null,null,null,!1)
D.cCW=new E.nH("f4","firstaid","First aid","","","","",C.l,null,null,null,null,null,!1)
D.e6o=x([D.cCZ,D.cCY,D.cCX,D.cCW],y.k)
D.b7F=x(["The Porch Lights","Maple Duo","Low Tide","Paper Kites","Rye Field","Night Owls"],y.x)
D.iF6={Jazz:0}
D.k4K=new A.bd(D.iF6,1,A.as("bd<h>"))
D.ar6=new E.Od(D.k4K,F.TT,C.qi,F.atG,C.ac,F.TR,!1)
D.iOV=new A.r(60,40)
D.j4N=new E.aiR(1.6,D.iOV,null,null)
D.iPR=new A.r(-80,-60)
D.j4O=new E.aiR(2.2,D.iPR,null,null)
D.j4P=new E.aiR(1,C.O,null,null)
D.kyF=new E.oC(F.rU,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"nJr","lU_",()=>new B.iuQ(A.o(A.as("I"),A.as("HW"))))})()};
(a=>{a["y7JVt9ThOLwP58SqkcLWlURw4qE="]=a.current})($__dart_deferred_initializers__);