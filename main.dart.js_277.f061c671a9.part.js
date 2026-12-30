((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
f6z(d){var y=new A.e6W(d)
if(y.$1(C.Ux))return"image/png"
if(y.$1(C.ST))return"image/jpeg"
if(y.$1(C.Ta)&&y.$2(C.Tb,8))return"image/webp"
if(y.$1(C.TX))return"application/pdf"
return null},
ev8(d,e){var y,x,w,v,u,t,s,r=null,q=e.length
if(q===0)return new A.Cc(B.a("Dosya bo\u015f.",r))
if(q>5242880)return new A.Cc(B.a("Dosya 5 MB s\u0131n\u0131r\u0131n\u0131 a\u015f\u0131yor.",r))
y=A.f6z(e)
if(y==null)return new A.Cc(B.a("Yaln\u0131zca PNG, JPEG, WEBP g\xf6rsel ya da PDF y\xfckleyebilirsiniz.",r))
x=d.toLowerCase()
w=C.b.tg(x,".")
q=w<0
v=q?"":C.b.bf(x,w+1)
switch(y){case"image/jpeg":u=v==="jpg"||v==="jpeg"
break
default:u=v===D.ZY.h(0,y)
break}if(!u)return new A.Cc(B.a("Dosya uzant\u0131s\u0131 i\xe7eri\u011fiyle uyu\u015fmuyor; dosya y\xfcklenmedi.",r))
if(y==="application/pdf"){u=$.eCC()
t=C.fz.aVZ(e,!0)
u=u.b.test(t)}else u=!1
if(u)return new A.Cc(B.a("PDF \xe7al\u0131\u015ft\u0131r\u0131labilir i\xe7erik (betik, g\xf6m\xfcl\xfc dosya ya da otomatik eylem) bar\u0131nd\u0131r\u0131yor; g\xfcvenlik nedeniyle y\xfcklenmedi.",r))
q=q?d:C.b.a4(d,0,w)
u=B.a2("[^A-Za-z0-9_-]",!0,!1)
s=B.ao(q,u,"_")
if(s.length===0)s="ek"
if(s.length>40)s=C.b.a4(s,0,40)
return new A.a6v(y,s+"."+B.f(D.ZY.h(0,y)))},
b9v:function b9v(){},
a6v:function a6v(d,e){this.a=d
this.b=e},
Cc:function Cc(d){this.a=d},
e6W:function e6W(d){this.a=d}},D,E
B=c[0]
C=c[2]
A=a.updateHolder(c[91],A)
D=c[310]
E=c[311]
A.b9v.prototype={}
A.a6v.prototype={}
A.Cc.prototype={}
var z=a.updateTypes([])
A.e6W.prototype={
$2(d,e){var y,x=this.a,w=d.length
if(x.length<e+w)return!1
for(y=0;y<w;++y)if(x[e+y]!==d[y])return!1
return!0},
$1(d){return this.$2(d,0)},
$S:1982};(function inheritance(){var y=a.inherit,x=a.inheritMany
y(A.b9v,B.R)
x(A.b9v,[A.a6v,A.Cc])
y(A.e6W,B.cY)})();(function constants(){D.ZY=new B.aE(E.a0k,["png","jpg","webp","pdf"],B.S("aE<j,j>"))})();(function lazyInitializers(){var y=a.lazyFinal
y($,"fel","eCC",()=>B.a2("/(JavaScript|JS|Launch|EmbeddedFile|OpenAction|AA|RichMedia|XFA|SubmitForm)\\b",!0,!1))})()};
(a=>{a["N6ceqD6HpOibWfiB4fKR9Ewtzs8="]=a.current})($__dart_deferred_initializers__);