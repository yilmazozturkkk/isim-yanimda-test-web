((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
f57(d){var y=new A.e5B(d)
if(y.$1(C.Uq))return"image/png"
if(y.$1(C.SN))return"image/jpeg"
if(y.$1(C.T4)&&y.$2(C.T5,8))return"image/webp"
if(y.$1(C.TQ))return"application/pdf"
return null},
etL(d,e){var y,x,w,v,u,t,s,r=null,q=e.length
if(q===0)return new A.C9(B.a("Dosya bo\u015f.",r))
if(q>5242880)return new A.C9(B.a("Dosya 5 MB s\u0131n\u0131r\u0131n\u0131 a\u015f\u0131yor.",r))
y=A.f57(e)
if(y==null)return new A.C9(B.a("Yaln\u0131zca PNG, JPEG, WEBP g\xf6rsel ya da PDF y\xfckleyebilirsiniz.",r))
x=d.toLowerCase()
w=C.b.td(x,".")
q=w<0
v=q?"":C.b.bf(x,w+1)
switch(y){case"image/jpeg":u=v==="jpg"||v==="jpeg"
break
default:u=v===D.ZR.h(0,y)
break}if(!u)return new A.C9(B.a("Dosya uzant\u0131s\u0131 i\xe7eri\u011fiyle uyu\u015fmuyor; dosya y\xfcklenmedi.",r))
if(y==="application/pdf"){u=$.eBf()
t=C.fy.aVf(e,!0)
u=u.b.test(t)}else u=!1
if(u)return new A.C9(B.a("PDF \xe7al\u0131\u015ft\u0131r\u0131labilir i\xe7erik (betik, g\xf6m\xfcl\xfc dosya ya da otomatik eylem) bar\u0131nd\u0131r\u0131yor; g\xfcvenlik nedeniyle y\xfcklenmedi.",r))
q=q?d:C.b.a5(d,0,w)
u=B.a2("[^A-Za-z0-9_-]",!0,!1)
s=B.ap(q,u,"_")
if(s.length===0)s="ek"
if(s.length>40)s=C.b.a5(s,0,40)
return new A.a6o(y,s+"."+B.f(D.ZR.h(0,y)))},
b9j:function b9j(){},
a6o:function a6o(d,e){this.a=d
this.b=e},
C9:function C9(d){this.a=d},
e5B:function e5B(d){this.a=d}},D,E
B=c[0]
C=c[2]
A=a.updateHolder(c[91],A)
D=c[310]
E=c[311]
A.b9j.prototype={}
A.a6o.prototype={}
A.C9.prototype={}
var z=a.updateTypes([])
A.e5B.prototype={
$2(d,e){var y,x=this.a,w=d.length
if(x.length<e+w)return!1
for(y=0;y<w;++y)if(x[e+y]!==d[y])return!1
return!0},
$1(d){return this.$2(d,0)},
$S:1976};(function inheritance(){var y=a.inherit,x=a.inheritMany
y(A.b9j,B.R)
x(A.b9j,[A.a6o,A.C9])
y(A.e5B,B.cT)})();(function constants(){D.ZR=new B.aF(E.a0c,["png","jpg","webp","pdf"],B.S("aF<i,i>"))})();(function lazyInitializers(){var y=a.lazyFinal
y($,"fcU","eBf",()=>B.a2("/(JavaScript|JS|Launch|EmbeddedFile|OpenAction|AA|RichMedia|XFA|SubmitForm)\\b",!0,!1))})()};
(a=>{a["gky2RtIL71vT5e6nWILGoGogcqQ="]=a.current})($__dart_deferred_initializers__);