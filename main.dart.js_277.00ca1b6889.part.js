((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
f5G(d){var y=new A.e69(d)
if(y.$1(C.Us))return"image/png"
if(y.$1(C.SP))return"image/jpeg"
if(y.$1(C.T6)&&y.$2(C.T7,8))return"image/webp"
if(y.$1(C.TS))return"application/pdf"
return null},
euj(d,e){var y,x,w,v,u,t,s,r=null,q=e.length
if(q===0)return new A.Ca(B.a("Dosya bo\u015f.",r))
if(q>5242880)return new A.Ca(B.a("Dosya 5 MB s\u0131n\u0131r\u0131n\u0131 a\u015f\u0131yor.",r))
y=A.f5G(e)
if(y==null)return new A.Ca(B.a("Yaln\u0131zca PNG, JPEG, WEBP g\xf6rsel ya da PDF y\xfckleyebilirsiniz.",r))
x=d.toLowerCase()
w=C.b.te(x,".")
q=w<0
v=q?"":C.b.bf(x,w+1)
switch(y){case"image/jpeg":u=v==="jpg"||v==="jpeg"
break
default:u=v===D.ZT.h(0,y)
break}if(!u)return new A.Ca(B.a("Dosya uzant\u0131s\u0131 i\xe7eri\u011fiyle uyu\u015fmuyor; dosya y\xfcklenmedi.",r))
if(y==="application/pdf"){u=$.eBO()
t=C.fz.aVz(e,!0)
u=u.b.test(t)}else u=!1
if(u)return new A.Ca(B.a("PDF \xe7al\u0131\u015ft\u0131r\u0131labilir i\xe7erik (betik, g\xf6m\xfcl\xfc dosya ya da otomatik eylem) bar\u0131nd\u0131r\u0131yor; g\xfcvenlik nedeniyle y\xfcklenmedi.",r))
q=q?d:C.b.a5(d,0,w)
u=B.a2("[^A-Za-z0-9_-]",!0,!1)
s=B.ap(q,u,"_")
if(s.length===0)s="ek"
if(s.length>40)s=C.b.a5(s,0,40)
return new A.a6q(y,s+"."+B.f(D.ZT.h(0,y)))},
b9o:function b9o(){},
a6q:function a6q(d,e){this.a=d
this.b=e},
Ca:function Ca(d){this.a=d},
e69:function e69(d){this.a=d}},D,E
B=c[0]
C=c[2]
A=a.updateHolder(c[91],A)
D=c[311]
E=c[312]
A.b9o.prototype={}
A.a6q.prototype={}
A.Ca.prototype={}
var z=a.updateTypes([])
A.e69.prototype={
$2(d,e){var y,x=this.a,w=d.length
if(x.length<e+w)return!1
for(y=0;y<w;++y)if(x[e+y]!==d[y])return!1
return!0},
$1(d){return this.$2(d,0)},
$S:1976};(function inheritance(){var y=a.inherit,x=a.inheritMany
y(A.b9o,B.R)
x(A.b9o,[A.a6q,A.Ca])
y(A.e69,B.cV)})();(function constants(){D.ZT=new B.aF(E.a0e,["png","jpg","webp","pdf"],B.S("aF<i,i>"))})();(function lazyInitializers(){var y=a.lazyFinal
y($,"fds","eBO",()=>B.a2("/(JavaScript|JS|Launch|EmbeddedFile|OpenAction|AA|RichMedia|XFA|SubmitForm)\\b",!0,!1))})()};
(a=>{a["4t3dagDfGcuUuAHIy+8/tMEVHQ4="]=a.current})($__dart_deferred_initializers__);