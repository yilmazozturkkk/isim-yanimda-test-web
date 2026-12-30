((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
f7O(d){var y=new A.e7R(d)
if(y.$1(C.UN))return"image/png"
if(y.$1(C.Ta))return"image/jpeg"
if(y.$1(C.Ts)&&y.$2(C.Tt,8))return"image/webp"
if(y.$1(C.Ue))return"application/pdf"
return null},
ew7(d,e){var y,x,w,v,u,t,s,r=null,q=e.length
if(q===0)return new A.Ce(B.a("Dosya bo\u015f.",r))
if(q>5242880)return new A.Ce(B.a("Dosya 5 MB s\u0131n\u0131r\u0131n\u0131 a\u015f\u0131yor.",r))
y=A.f7O(e)
if(y==null)return new A.Ce(B.a("Yaln\u0131zca PNG, JPEG, WEBP g\xf6rsel ya da PDF y\xfckleyebilirsiniz.",r))
x=d.toLowerCase()
w=C.b.vJ(x,".")
q=w<0
v=q?"":C.b.bj(x,w+1)
switch(y){case"image/jpeg":u=v==="jpg"||v==="jpeg"
break
default:u=v===D.a_d.h(0,y)
break}if(!u)return new A.Ce(B.a("Dosya uzant\u0131s\u0131 i\xe7eri\u011fiyle uyu\u015fmuyor; dosya y\xfcklenmedi.",r))
if(y==="application/pdf"){u=$.eDA()
t=C.fC.aW2(e,!0)
u=u.b.test(t)}else u=!1
if(u)return new A.Ce(B.a("PDF \xe7al\u0131\u015ft\u0131r\u0131labilir i\xe7erik (betik, g\xf6m\xfcl\xfc dosya ya da otomatik eylem) bar\u0131nd\u0131r\u0131yor; g\xfcvenlik nedeniyle y\xfcklenmedi.",r))
q=q?d:C.b.a5(d,0,w)
u=B.a1("[^A-Za-z0-9_-]",!0,!1)
s=B.at(q,u,"_")
if(s.length===0)s="ek"
if(s.length>40)s=C.b.a5(s,0,40)
return new A.a6F(y,s+"."+B.f(D.a_d.h(0,y)))},
b9U:function b9U(){},
a6F:function a6F(d,e){this.a=d
this.b=e},
Ce:function Ce(d){this.a=d},
e7R:function e7R(d){this.a=d}},D,E
B=c[0]
C=c[2]
A=a.updateHolder(c[92],A)
D=c[309]
E=c[310]
A.b9U.prototype={}
A.a6F.prototype={}
A.Ce.prototype={}
var z=a.updateTypes([])
A.e7R.prototype={
$2(d,e){var y,x=this.a,w=d.length
if(x.length<e+w)return!1
for(y=0;y<w;++y)if(x[e+y]!==d[y])return!1
return!0},
$1(d){return this.$2(d,0)},
$S:1991};(function inheritance(){var y=a.inherit,x=a.inheritMany
y(A.b9U,B.R)
x(A.b9U,[A.a6F,A.Ce])
y(A.e7R,B.cX)})();(function constants(){D.a_d=new B.aE(E.a0A,["png","jpg","webp","pdf"],B.S("aE<i,i>"))})();(function lazyInitializers(){var y=a.lazyFinal
y($,"ffC","eDA",()=>B.a1("/(JavaScript|JS|Launch|EmbeddedFile|OpenAction|AA|RichMedia|XFA|SubmitForm)\\b",!0,!1))})()};
(a=>{a["ysO249bOVCB6KpQcGkOy2gxkeLI="]=a.current})($__dart_deferred_initializers__);