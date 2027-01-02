((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,H,G,E,F,B={
n87(){},
n88(d){},
l2P(d,e,f,g){var x,w,v,u,t,s,r=null,q=A.a([],y.E)
for(x=y.x,w=0;w<6;++w){v=D.b8z[w]
u=C.h.T(w,3)
t=D.aZG[u]
s=12+C.h.ak(w,2)
q.push(new E.jt("a"+w,v,t.a,"",A.bt(2026,6,6,s,0,0,0,0),A.bt(2026,6,6,s,45,0,0,0),A.a([D.b_M[u]],x),C.l,r,r,!1))}x=A.a([],y.i)
for(w=0;w<f;++w)x.push(new E.HA(w===0?"Rain plan: sets move indoors.":"Elm Street is closed to cars.","",r,r,!1))
v=A.a([],y.k)
if(g)C.a.m(v,D.e8z)
return E.SG("",r,q,60,v,C.ym,"",r,C.bF,r,d,!1,"en","Quillhaven, ZZ",r,G.i4,e,x,D.aZG,"","",r,F.u6)},
nkK(d,e,f){return $.mfc().rm(d,e,f)},
n3n(d){var x=J.C(d),w=B.l2P(!1,"Maple Row Porchfest",0,J.m(x.h(d,"signs"),!0)),v=J.m(x.h(d,"filterOn"),!0)?D.as5:F.uj
if(J.m(x.h(d,"mode"),"filter"))return E.kTA(w.z,null,C.hC,w.Q,null,A.bt(2026,6,6,12,20,0,0,0),B.k1X(),B.MG(),v,w.y,F.u6)
return E.lqH(w.z,F.ie,w.Q,null,B.k1X(),B.MG(),B.k1X(),v,w.y,F.u6)},
naa(d){var x,w,v,u,t,s,r=null,q=2026,p=J.C(d),o=A.dp(p.h(d,"sets")),n=A.a([],y.E)
for(x=y.x,w=0;w<o;++w){v=12+w
n.push(new E.jt("c"+w,D.b8z[w],"p1","",A.bt(q,6,6,v,0,0,0,0),A.bt(q,6,6,v,45,0,0,0),A.a([D.b_M[C.h.T(w,3)]],x),C.l,r,r,!1))}u=p.h(d,"state")
A:{if("next"===u){x=A.bt(q,6,6,11,40,0,0,0)
break A}if("upcoming"===u){x=A.bt(q,6,6,9,0,0,0,0)
break A}if("done"===u){x=A.bt(q,6,6,23,0,0,0,0)
break A}x=A.bt(q,6,6,12,20,0,0,0)
break A}if(J.m(p.h(d,"size"),"small")){x=C.a.gH(n)
v=B.lPX(p.h(d,"state"))
t=C.a.gH(n)
s=C.a.gH(n).f
s.toString
s=E.DU(t.e,s,!1,C.hC)
return new A.b2(C.cC,r,1,E.ljU(F.act,x.b,C.a.gH(n).r,!0,r,200,r,r,o,J.m(p.h(d,"picture"),!0),v,s,r),r)}return E.loR(n,C.hC,C.h.C(A.dp(p.h(d,"index"))-1,0,o-1),r,!0,x,r,B.MG(),r,r,r,r,r,F.uj,D.bw_,"",r,!0,J.m(p.h(d,"picture"),!0),0,0,F.md)},
n72(d){if(J.m(J.d(d,"button"),"zoom"))return new A.c_(new B.jLy(),null)
return new A.c_(new B.jLz(d),null)},
lPX(d){var x
A:{if("next"===d){x=G.mG
break A}if("upcoming"===d){x=G.uv
break A}if("done"===d){x=G.kK
break A}x=G.h5
break A}return x},
iHO:function iHO(d){this.a=null
this.b=d},
iHP:function iHP(){},
jLy:function jLy(){},
jLz:function jLz(d){this.a=d},
cnM:function cnM(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
iGd:function iGd(d){this.a=d},
iGe:function iGe(){},
bh9:function bh9(d,e,f){this.c=d
this.d=e
this.a=f},
cjQ:function cjQ(){this.d=$
this.c=this.a=null},
cva:function cva(d,e,f){this.c=d
this.d=e
this.a=f},
cvb:function cvb(d,e,f,g){var _=this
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
B.iHO.prototype={
rm(d,e,f){var x,w,v,u,t,s,r,q,p=this,o=null,n="count",m=J.C(f),l=J.m(m.h(f,"shade"),"dark")
A:{if("screen"===e){m=new B.cva(J.m(m.h(f,"size"),"computer"),l,o)
break A}if("ground"===e){m=p.dvT(f)
break A}x="pin"===e
if(x&&J.m(m.h(f,"kind"),"sign")){m=A.aV(new B.cnM(A.aI(m.h(f,"sign")),J.m(m.h(f,"picked"),!0),J.m(m.h(f,"faded"),!0),o),o,o,o)
break A}if("mapbutton"===e){m=B.n72(f)
break A}if("filter"===e){m=B.n3n(f)
break A}if("card"===e){m=B.naa(f)
break A}if(x){w=A.q(m.h(f,"label"))
if(w==null)w="12 Elm Street"
v=B.lPX(m.h(f,"state"))
u=Math.max(1,A.dp(m.h(f,n)))
t=A.dp(m.h(f,n))
s=J.m(m.h(f,"picked"),!0)
r=J.m(m.h(f,"faded"),!0)
q=J.m(m.h(f,"stage"),!0)
v=A.aV(E.lss(!1,J.m(m.h(f,"kind"),"dot"),o,!1,!r,!1,q,s,o,w,G.i4,o,o,o,o,o,u,t>0,v),o,o,o)
m=v
break A}if("chip"===e){m=new A.b2(C.aK,o,o,J.m(m.h(f,"shows"),"demo")?new A.c_(new B.iHP(),o):new E.aXG(A.dp(m.h(f,n)),J.m(m.h(f,"on"),!0),B.MG(),o),o)
break A}if("dock"===e){m=new A.b2(C.db,o,o,p.dkb(f),o)
break A}if("topbar"===e){w=A.aI(m.h(f,"name"))
v=A.dp(m.h(f,"notices"))
m=new A.b2(C.cC,o,o,E.kSG(B.l2P(J.m(m.h(f,"demo"),!0),w,v,!1),!1,!1,!1,!1,A.dp(m.h(f,"notices")),o,B.MG(),B.MG(),B.MG(),o,o),o)
break A}if("keychip"===e){m=new B.bh9(J.m(m.h(f,"open"),!0),J.m(m.h(f,"filterOn"),!0),o)
break A}m=C.a3
break A}w=A.z(d)
if(w!==p.a){p.a=w
p.b.P(0)}v=p.b
u=v.h(0,l)
if(u==null){u=l?C.aH:C.c4
w=w.eSg(u,A.a([l?G.L1:G.L2],y.q))
v.i(0,l,w)}else w=u
return new A.fY(w,A.b_(!1,C.U,!0,o,m,C.p,o,0,o,o,o,o,o,C.eG),o)},
dvT(d){var x,w=J.d(d,"layout")
A:{if(2===w){x=D.jap
break A}if(3===w){x=D.jaq
break A}x=D.jar
break A}return x},
dkb(d){var x,w=J.C(d),v=J.m(w.h(d,"tab"),"list")?F.rU:F.nk,u=A.dp(w.h(d,"listCount")),t=J.m(w.h(d,"filterOn"),!0)?D.as5:F.uj,s=w.h(d,"time")
A:{if("now"===s){x=D.kFQ
break A}if("range"===s){x=new E.oN(F.qx,A.bt(2026,6,6,0,0,0,0,0),A.bt(2026,6,6,13,0,0,0,0),A.bt(2026,6,6,14,30,0,0,0))
break A}x=F.md
break A}return E.kSP(v,!0,null,J.m(w.h(d,"filterOpen"),!0),!1,!1,B.MG(),B.k1X(),B.MG(),t,u,J.m(w.h(d,"wide"),!0),null,x,null)}}
B.cnM.prototype={
G(d){var x=null,w=this.d,v=w?1.2:1,u=A.N(8),t=this.e,s=A.a([new A.d_(0,C.b9,C.aj.D(t?0.1:0.22),C.O,3)],y.c)
if(w)s.push(new A.d_(3,C.b9,H.e1(d).at,C.O,0))
return A.UP(C.X,new A.d8(new A.Q(x,x,x,u,s,x,x,C.u),C.bx,new E.SD(C.a.eY(F.b6B,new B.iGd(this),new B.iGe()),30,t,x),x),x,v,!0)}}
B.bh9.prototype={
Y(){return new B.cjQ()}}
B.cjQ.prototype={
gbdM(){var x=this.d
return x===$?this.d=this.bTE():x},
bTE(){var x=null,w=B.l2P(!1,"Maple Row Porchfest",0,!1),v=A.bt(2026,6,6,12,20,0,0,0),u=this.a,t=u.c
return E.a0U(F.nk,!0,x,F.ie,!1,!1,w,x,!1,x,x,!1,t,!1,!0,!0,F.tZ,1,v,!1,x,x,x,u.d?D.as5:F.uj,"",x,x,F.pZ,x,F.md,!1)},
b3(d){var x,w=this
w.bb(d)
x=w.a
if(d.c!==x.c||d.d!==x.d){w.gbdM().E()
w.d=w.bTE()}},
E(){this.gbdM().E()
this.al()},
G(d){var x=null
return new A.b2(C.X,x,x,E.lWA(this.gbdM(),H.e1(d),x,B.MG()),x)}}
B.cva.prototype={
G(d){var x=this.c,w=x?16:38
x=x?8:28
return A.bU(C.ez,null,null,new B.cvb(w,x,(this.d?G.L1:G.L2).c,null),C.aG)}}
B.cvb.prototype={
au(d,e){var x,w=new A.a4(0,0,0+e.a,0+e.b),v=this.b,u=A.cE(w,new A.bb(v,v))
v=this.c
x=A.cE(w.dn(-10),new A.bb(v,v))
$.ab()
v=A.a3()
v.r=C.dL.gv(0)
d.a9L(u,x,v)
v=A.a3()
v.r=this.d.gv(0)
d.c8(x,v)},
bq(d){return d.b!==this.b||d.c!==this.c||!d.d.A(0,this.d)}}
var z=a.updateTypes(["I(oG)","oG()","~()","~(ai?)","t(a5,h,Y<h,ai>)"])
B.iHP.prototype={
$1(d){return E.l8Q(H.e1(d),null)},
$S:11}
B.jLy.prototype={
$1(d){return new A.b2(C.cC,null,null,E.l6H(H.e1(d),2,0,B.MG(),B.MG(),1),null)},
$S:4152}
B.jLz.prototype={
$1(d){var x,w=null,v=J.d(this.a,"locate")
A:{if("on"===v){x=F.a4g
break A}if("away"===v){x=F.a4f
break A}x=F.anK
break A}return A.aV(E.lqr(H.e1(d).a===C.aH?F.anJ:F.anI,w,w,B.MG(),x,!0),w,w,w)},
$S:4153}
B.iGd.prototype={
$1(d){return d.b===this.a.c},
$S:z+0}
B.iGe.prototype={
$0(){return G.nO},
$S:z+1};(function installTearOffs(){var x=a._static_0,w=a._static_1,v=a.installStaticTearOff
x(B,"MG","n87",2)
w(B,"k1X","n88",3)
v(B,"nlJ",3,null,["$3"],["nkK"],4,0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.iHO,A.ai)
w(A.wo,[B.iHP,B.jLy,B.jLz,B.iGd])
w(A.af,[B.cnM,B.cva])
x(B.iGe,A.Ed)
x(B.bh9,A.al)
x(B.cjQ,A.am)
x(B.cvb,A.Em)})()
A.IT(b.typeUniverse,JSON.parse('{"bh9":{"al":[],"t":[]},"cnM":{"af":[],"t":[]},"cjQ":{"am":["bh9"]},"cva":{"af":[],"t":[]},"cvb":{"b0":[]}}'))
var y={E:A.ap("O<jt>"),c:A.ap("O<d_>"),k:A.ap("O<nR>"),i:A.ap("O<HA>"),x:A.ap("O<h>"),q:A.ap("O<n_<@>>")};(function constants(){var x=a.makeConstList
D.bXd=B.nlJ()
D.bw_=new E.ho("p1","12 Elm Street","12 Elm Street","North End","","",!1,null,null,null)
D.j8T=new E.ho("p2","40 Oak Avenue","40 Oak Avenue","Mill Pond","","",!1,null,null,null)
D.j8S=new E.ho("p3","7 Birch Lane","7 Birch Lane","North End","","",!1,null,null,null)
D.aZG=x([D.bw_,D.j8T,D.j8S],A.ap("O<ho>"))
D.b_M=x(["Folk","Jazz","Rock"],y.x)
D.cEV=new E.nR("f1","info","Information","","","","",C.l,null,null,null,null,null,!1)
D.cEU=new E.nR("f2","restroom","Restroom","","","","",C.l,null,null,null,null,null,!1)
D.cET=new E.nR("f3","water","Water","","","","",C.l,null,null,null,null,null,!1)
D.cES=new E.nR("f4","firstaid","First aid","","","","",C.l,null,null,null,null,null,!1)
D.e8z=x([D.cEV,D.cEU,D.cET,D.cES],y.k)
D.b8z=x(["The Porch Lights","Maple Duo","Low Tide","Paper Kites","Rye Field","Night Owls"],y.x)
D.iKl={Jazz:0}
D.kbb=new A.ba(D.iKl,1,A.ap("ba<h>"))
D.as5=new E.OY(D.kbb,F.Up,C.qp,F.auJ,C.a2,F.Un,!1)
D.iUw=new A.r(60,40)
D.jap=new E.ak4(1.6,D.iUw,null,null)
D.iVs=new A.r(-80,-60)
D.jaq=new E.ak4(2.2,D.iVs,null,null)
D.jar=new E.ak4(1,C.O,null,null)
D.kFQ=new E.oN(F.t3,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"o8S","mfc",()=>new B.iHO(A.o(A.ap("I"),A.ap("Il"))))})()};
(a=>{a["HTuTCPuJkLtbw4mciEZL7pGkhlg="]=a.current})($__dart_deferred_initializers__);