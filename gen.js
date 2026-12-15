/* Problem generators: each skill has templates [level, fn]. fn returns an item or null (retry).
   Items: {q, c:[4], a:index, e} for multiple choice, or {t:"spr", q, a:number, ad?:display, e}. */
(function(){
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const P=a=>a[Math.floor(Math.random()*a.length)];
const nz=(a,b)=>{let v;do v=R(a,b);while(v===0);return v};
const m=v=>{v=Math.round(v*1e6)/1e6;return v<0?"−"+(-v):String(v)};
const pa=v=>v<0?`(${m(v)})`:m(v);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const fr=(n,d)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;n/=g;d/=g;return d===1?m(n):m(n)+"/"+d};
const sup=n=>String(n).split("").map(c=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[c]||(c==="-"?"⁻":c)).join("");
const poly=t=>{let s="";for(const[c,v]of t){if(!c)continue;const ab=Math.abs(c);const b=(ab===1&&v?"":m(ab))+v;s+=s?(c<0?" − ":" + ")+b:(c<0?"−":"")+b}return s||"0"};
const $=v=>"$"+(Number.isInteger(v)?v.toLocaleString("en-US"):v.toFixed(2));
const sh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function mc(q,ok,ds,e,long){const c=[ok,...ds];if(c.length!==4||new Set(c).size<4)return null;const o=sh([0,1,2,3]);return{q,c:o.map(i=>c[i]),a:o.indexOf(0),e,long}}
const mcFixed=(q,c,a,e,long)=>({q,c,a,e,long});
const spr=(q,a,e,ad)=>({t:"spr",q,a,e,ad});
const sys=(a,b)=>`<span class="sys">${a}<br>${b}</span>`;
const NS=["Zero","Exactly one","Exactly two","Infinitely many"];

const G={
/* ======================= ALGEBRA ======================= */
lin1:[
[1,()=>{const x=nz(-9,9),a=R(2,9),c=R(1,a-1),b=R(-15,15),d=a*x+b-c*x;
 return spr(`What value of x satisfies ${poly([[a,"x"],[b,""]])} = ${poly([[c,"x"],[d,""]])}?`,x,
 `Subtract ${poly([[c,"x"]])} from both sides: ${poly([[a-c,"x"],[b,""]])} = ${m(d)}. Then ${poly([[a-c,"x"]])} = ${m(d-b)}, so x = ${m(x)}.`)}],
[1,()=>{const x=R(-6,12),k=R(2,7),q=R(1,9),n=k*(x-q),ex=poly([[1,"x"],[-q,""]]);
 return Math.random()<.5?spr(`If ${k}(${ex}) = ${m(n)}, what is the value of ${ex}?`,x-q,`Divide both sides by ${k}: ${ex} = ${m(x-q)}. There's no need to find x.`)
 :spr(`What value of x satisfies ${k}(${ex}) = ${m(n)}?`,x,`Divide both sides by ${k}: ${ex} = ${m(x-q)}, so x = ${m(x)}.`)}],
[2,()=>{const x=nz(-6,9),p=R(2,6),q=nz(-12,12),r=p*x+q,k=R(2,4),s=nz(-15,15),ans=k*p*x+s;
 return spr(`If ${poly([[p,"x"],[q,""]])} = ${m(r)}, what is the value of ${poly([[k*p,"x"],[s,""]])}?`,ans,
 `${p}x = ${m(r-q)}, so ${k*p}x = ${k} × ${pa(r-q)} = ${m(k*(r-q))}. Then ${poly([[k*p,"x"],[s,""]])} = ${m(k*(r-q))} ${s<0?"−":"+"} ${Math.abs(s)} = ${m(ans)}.`)}],
[3,()=>{const p=R(2,5),q=P([2,3,4,5].filter(v=>v!==p)),x=nz(-8,8),a=R(1,4),c=R(1,4),b=nz(-9,9),L=q*(a*x+b);
 if(L%p||a*q===c*p)return null;const d=L/p-c*x;if(Math.abs(d)>30)return null;
 return spr(`What is the solution to (${poly([[a,"x"],[b,""]])})/${p} = (${poly([[c,"x"],[d,""]])})/${q} ?`,x,
 `Cross-multiply: ${q}(${poly([[a,"x"],[b,""]])}) = ${p}(${poly([[c,"x"],[d,""]])}), so ${poly([[q*a,"x"],[q*b,""]])} = ${poly([[p*c,"x"],[p*d,""]])}. Collect terms: ${poly([[q*a-p*c,"x"]])} = ${m(p*d-q*b)}, so x = ${m(x)}.`)}]
],
linm:[
[1,()=>{const k=nz(-5,5),b=R(-10,10),x1=R(-3,3),x2=x1+R(1,5),x3=P([0,x2+R(1,4),x1-R(1,3)]),f=x=>k*x+b;
 return spr(`The function f is linear, f(${m(x1)}) = ${m(f(x1))}, and f(${m(x2)}) = ${m(f(x2))}. What is the value of f(${m(x3)})?`,f(x3),
 `Slope = (${m(f(x2))} − ${pa(f(x1))}) ÷ (${m(x2)} − ${pa(x1)}) = ${m(k)}. Then f(x) = ${poly([[k,"x"],[b,""]])}, so f(${m(x3)}) = ${m(f(x3))}.`)}],
[2,()=>{const[nm,u,us]=P([["plumber","hour","hours"],["bike rental shop","hour","hours"],["print shop","poster","posters"],["moving company","mile","miles"],["tutoring service","session","sessions"]]);
 const r=R(3,40),b=R(10,90),n1=R(2,6),n2=n1+R(2,8),t1=r*n1+b,t2=r*n2+b;if(r===b)return null;
 return mc(`A ${nm} charges a fixed fee plus a constant amount per ${u}. The total cost is ${$(t1)} for ${n1} ${us} and ${$(t2)} for ${n2} ${us}. Which equation gives the total cost C, in dollars, for n ${us}?`,
 `C = ${r}n + ${b}`,[`C = ${b}n + ${r}`,`C = ${r}n + ${t1}`,`C = ${r+b}n`],
 `Rate = (${t2} − ${t1}) ÷ (${n2} − ${n1}) = ${r} dollars per ${u}. Fixed fee: ${t1} − ${r}(${n1}) = ${b}. So C = ${r}n + ${b}.`)}],
[1,()=>{const ctx=P([
 {A:R(400,1500),r:R(6,40),eq:(A,r)=>`G = ${A.toLocaleString("en-US")} − ${r}m`,d:"gives the number of gallons of water, G, in a tank m minutes after the tank started draining",
  rate:(A,r)=>`The amount of water in the tank decreases by ${r} gallons each minute.`,start:(A,r)=>`The tank contained ${A.toLocaleString("en-US")} gallons when it started draining.`,
  bad:(A,r)=>[`The tank is empty after ${r} minutes.`,`The amount of water in the tank decreases by ${A.toLocaleString("en-US")} gallons each minute.`,`The tank contained ${r} gallons when it started draining.`]},
 {A:R(50,600),r:R(8,75),eq:(A,r)=>`S = ${A} + ${r}w`,d:"gives the amount of money S, in dollars, in a savings account w weeks after it was opened",
  rate:(A,r)=>`The account balance increases by $${r} each week.`,start:(A,r)=>`The account contained $${A} when it was opened.`,
  bad:(A,r)=>[`The account balance reaches $${A} after ${r} weeks.`,`The account balance increases by $${A} each week.`,`The account contained $${r} when it was opened.`]},
 {A:R(4,30),r:P([0.4,0.5,0.8,1.2,1.5,2.5]),eq:(A,r)=>`h = ${A} + ${r}d`,d:"gives the height h, in centimeters, of a plant d days after it was first measured",
  rate:(A,r)=>`The plant grows ${r} centimeters each day.`,start:(A,r)=>`The plant was ${A} centimeters tall when it was first measured.`,
  bad:(A,r)=>[`The plant stops growing after ${r} days.`,`The plant grows ${A} centimeters each day.`,`The plant was ${r} centimeters tall when it was first measured.`]}]);
 const{A,r}=ctx,askR=Math.random()<.6;
 return mc(`The equation ${ctx.eq(A,r)} ${ctx.d}. What is the best interpretation of ${askR?r:A.toLocaleString("en-US")} in this context?`,askR?ctx.rate(A,r):ctx.start(A,r),ctx.bad(A,r),
 askR?`${r} multiplies the variable, so it is the change for each one-unit increase: the rate.`:`${A.toLocaleString("en-US")} is the constant term: the value when the variable is 0, the starting amount.`,1)}],
[3,()=>{const A=R(6,20)*100,t=R(4,12),loss=R(4,25)*t,r=loss/t;
 return mc(`A tank holds ${A.toLocaleString("en-US")} gallons when it begins draining at a constant rate. After ${t} minutes, it holds ${(A-loss).toLocaleString("en-US")} gallons. Which equation gives the number of gallons, G, in the tank m minutes after it began draining?`,
 `G = ${A.toLocaleString("en-US")} − ${r}m`,[`G = ${(A-loss).toLocaleString("en-US")} − ${r}m`,`G = ${A.toLocaleString("en-US")} − ${t}m`,`G = ${A.toLocaleString("en-US")} − ${loss}m`],
 `It loses ${loss} gallons in ${t} minutes: ${loss} ÷ ${t} = ${r} gallons per minute, starting from ${A.toLocaleString("en-US")}.`)}]
],
line:[
[1,()=>{const x1=R(-6,6),y1=R(-6,6),dx=R(1,6),dy=nz(-9,9);
 return spr(`In the xy-plane, a line passes through the points (${m(x1)}, ${m(y1)}) and (${m(x1+dx)}, ${m(y1+dy)}). What is the slope of the line?`,dy/dx,
 `Slope = (${m(y1+dy)} − ${pa(y1)}) ÷ (${m(x1+dx)} − ${pa(x1)}) = ${m(dy)}/${dx}${fr(dy,dx)!==m(dy)+"/"+dx?" = "+fr(dy,dx):""}.`,fr(dy,dx))}],
[1,()=>{const A=nz(-6,6),B=nz(-6,6),C=nz(-15,15);if(Math.abs(A)===Math.abs(B))return null;
 return mc(`What is the slope of the line with equation ${poly([[A,"x"],[B,"y"]])} = ${m(C)} in the xy-plane?`,fr(-A,B),[fr(A,B),fr(-B,A),fr(B,A)],
 `Solve for y: ${poly([[B,"y"]])} = ${poly([[-A,"x"],[C,""]])}, so y = ${fr(-A,B)}x + … The slope is −A/B = ${fr(-A,B)}.`)}],
[2,()=>{const k=nz(-4,4),b=R(-8,8),x1=nz(-4,4),x2=x1+R(1,4);
 return spr(`A line in the xy-plane passes through (${m(x1)}, ${m(k*x1+b)}) and (${m(x2)}, ${m(k*x2+b)}). What is the y-coordinate of the line's y-intercept?`,b,
 `Slope = (${m(k*x2+b)} − ${pa(k*x1+b)}) ÷ (${m(x2)} − ${pa(x1)}) = ${m(k)}. Then ${m(k*x1+b)} = ${m(k)}(${m(x1)}) + b, so b = ${m(b)}.`)}],
[3,()=>{const t=R(0,2),x0=R(-4,6),y0=R(-6,6),c=nz(-6,6);
 if(t===0){const k=nz(-4,4);const b=y0-k*x0;return spr(`Line p is defined by y = ${poly([[k,"x"],[c,""]])}. Line q is parallel to line p and passes through (${m(x0)}, ${m(y0)}). What is the y-coordinate of the y-intercept of line q?`,b,`Parallel lines have equal slopes, ${m(k)}. ${m(y0)} = ${m(k)}(${m(x0)}) + b, so b = ${m(b)}.`)}
 if(t===1){const k=R(2,4);const b=y0+k*x0;return spr(`Line p is defined by y = (1/${k})x ${c<0?"−":"+"} ${Math.abs(c)}. Line q is perpendicular to line p and passes through (${m(x0)}, ${m(y0)}). What is the y-coordinate of the y-intercept of line q?`,b,`The perpendicular slope is the negative reciprocal of 1/${k}: −${k}. ${m(y0)} = −${k}(${m(x0)}) + b, so b = ${m(b)}.`)}
 const k=R(2,4),xx=k*R(-2,3);const b=y0+xx/k;return spr(`Line p is defined by y = ${k}x ${c<0?"−":"+"} ${Math.abs(c)}. Line q is perpendicular to line p and passes through (${m(xx)}, ${m(y0)}). What is the y-coordinate of the y-intercept of line q?`,b,`The perpendicular slope is −1/${k}. ${m(y0)} = −(1/${k})(${m(xx)}) + b = ${m(-xx/k)} + b, so b = ${m(b)}.`)}]
],
sys:[
[1,()=>{const x=nz(-6,8),y=nz(-6,8),a1=R(1,4),a2=R(1,4),b=R(1,5),c1=a1*x+b*y,c2=a2*x-b*y,ask=P(["x","y"]);
 return spr(sys(`${poly([[a1,"x"],[b,"y"]])} = ${m(c1)}`,`${poly([[a2,"x"],[-b,"y"]])} = ${m(c2)}`)+`If (x, y) is the solution to the system of equations, what is the value of ${ask}?`,ask==="x"?x:y,
 `Add the equations: ${a1+a2}x = ${m(c1+c2)}, so x = ${m(x)}. Substitute: ${b}y = ${m(c1)} − ${pa(a1*x)}, so y = ${m(y)}.`)}],
[2,()=>{const[i1,i2]=P([["student tickets","adult tickets"],["small candles","large candles"],["paperback books","hardcover books"],["bags of rice","bags of beans"],["muffins","cakes"]]);
 const p1=R(2,8),p2=p1+R(1,7),n1=R(5,40),n2=R(5,40),N=n1+n2,T=p1*n1+p2*n2,askB=Math.random()<.6;
 return spr(`A store sells ${i1} for ${$(p1)} each and ${i2} for ${$(p2)} each. One day it sold ${N} items in all for a total of ${$(T)}. How many ${askB?i2:i1} did it sell?`,askB?n2:n1,
 `Let s = ${i1} and ℓ = ${i2}: s + ℓ = ${N} and ${p1}s + ${p2}ℓ = ${T}. Substitute s = ${N} − ℓ: ${p1*N} + ${p2-p1}ℓ = ${T}, so ℓ = ${n2} and s = ${n1}.`)}],
[1,()=>{const x0=nz(-5,6),k=nz(-4,4),b=nz(-6,6),y0=k*x0+b,a=R(1,5),e=a*x0+y0;
 const ds=[`(${m(y0)}, ${m(x0)})`,`(${m(x0+1)}, ${m(k*(x0+1)+b)})`,`(${m(x0+2)}, ${m(e-a*(x0+2))})`];
 return mc(sys(`y = ${poly([[k,"x"],[b,""]])}`,`${poly([[a,"x"],[1,"y"]])} = ${m(e)}`)+`What is the solution (x, y) to the given system of equations?`,`(${m(x0)}, ${m(y0)})`,ds,
 `Substitute: ${poly([[a,"x"]])} + (${poly([[k,"x"],[b,""]])}) = ${m(e)}, so ${poly([[a+k,"x"]])} = ${m(e-b)} and x = ${m(x0)}. Then y = ${m(y0)}.`)}],
[3,()=>{const x=nz(-5,6),y=nz(-5,6),a1=R(1,5),b1=nz(-5,5),a2=R(1,5),b2=nz(-5,5);if(a1*b2-a2*b1===0)return null;const ask=P(["xy","x + y","x − y"]),v=ask==="xy"?x*y:ask==="x + y"?x+y:x-y;
 return spr(sys(`${poly([[a1,"x"],[b1,"y"]])} = ${m(a1*x+b1*y)}`,`${poly([[a2,"x"],[b2,"y"]])} = ${m(a2*x+b2*y)}`)+`If (x, y) is the solution to the system of equations, what is the value of ${ask}?`,v,
 `Eliminate a variable (scale and add or subtract), giving x = ${m(x)} and y = ${m(y)}. Then ${ask} = ${m(v)}.`)}]
],
nsol:[
[1,()=>{const a=R(2,7),b=nz(-6,6),t=R(0,2);let d,c,ans,e;
 if(t===0){d=a;c=a*b;ans=3;e=`Distribute: ${poly([[a,"x"],[a*b,""]])} = ${poly([[d,"x"],[c,""]])}. Both sides are identical, so every x works: infinitely many solutions.`}
 else if(t===1){d=a;c=a*b+nz(-5,5);ans=0;e=`Distribute: ${poly([[a,"x"],[a*b,""]])} = ${poly([[d,"x"],[c,""]])}. Subtracting ${a}x leaves ${m(a*b)} = ${m(c)}, which is false: no solution.`}
 else{d=a+nz(-3,3);if(d===0)return null;c=R(-12,12);ans=1;e=`The x-coefficients (${a} and ${m(d)}) differ, so the equation can be solved for exactly one value of x.`}
 return mcFixed(`How many solutions does the equation ${a}(${poly([[1,"x"],[b,""]])}) = ${poly([[d,"x"],[c,""]])} have?`,NS,ans,e)}],
[2,()=>{const a=nz(-5,5),b=nz(-5,5),c=nz(-12,12),s=R(2,4);
 if(Math.random()<.5){const c2=s*c+nz(-4,4);return spr(`In the system below, k is a constant.`+sys(`${poly([[a,"x"],[b,"y"]])} = ${m(c)}`,`kx ${s*b<0?"−":"+"} ${Math.abs(s*b)}y = ${m(c2)}`)+`If the system has no solution, what is the value of k?`,s*a,
 `No solution means parallel lines: the coefficients are proportional but the constants aren't. The y-coefficient is ${s} times as large, so k = ${s} × ${pa(a)} = ${m(s*a)} (and ${s} × ${pa(c)} = ${m(s*c)} ≠ ${m(c2)}).`)}
 return spr(`In the system below, k is a constant.`+sys(`${poly([[a,"x"],[b,"y"]])} = ${m(c)}`,`${poly([[s*a,"x"],[s*b,"y"]])} = k`)+`If the system has infinitely many solutions, what is the value of k?`,s*c,
 `Infinitely many solutions means the equations describe the same line: the second is ${s} times the first, so k = ${s} × ${pa(c)} = ${m(s*c)}.`)}],
[3,()=>{const b=R(2,6),p=R(2,6),q=R(1,9),N=b*p;
 return spr(`In the equation p(${b}x − ${q}) = ${N}x − r, p and r are constants. If the equation has infinitely many solutions, what is the value of r?`,p*q,
 `Distribute: ${b}px − ${q}p = ${N}x − r. Matching x-terms, ${b}p = ${N}, so p = ${p}. Matching constants, r = ${q}p = ${p*q}.`)}]
],
ineq:[
[1,()=>{const k=nz(-8,8),a=nz(-6,6),b=R(-10,10),op=P([">","<","≥","≤"]),c=a*k+b,flip={">":"<","<":">","≥":"≤","≤":"≥"},res=a<0?flip[op]:op;
 return mc(`Which of the following describes all solutions to ${poly([[a,"x"],[b,""]])} ${op} ${m(c)}?`,`x ${res} ${m(k)}`,[`x ${flip[res]} ${m(k)}`,`x ${res} ${m(-k)}`,`x ${flip[res]} ${m(-k)}`],
 `${poly([[a,"x"]])} ${op} ${m(c-b)}. Divide by ${m(a)}${a<0?", flipping the sign because it's negative":""}: x ${res} ${m(k)}.`)}],
[2,()=>{const t=R(0,2);let q,C,F,u;
 if(t===0){C=R(12,30)*100;F=R(150,230);u=R(25,90);q=`A van can carry at most ${C.toLocaleString("en-US")} pounds, including the driver. The driver weighs ${F} pounds, and each crate weighs ${u} pounds. What is the greatest number of crates the van can carry on one trip with the driver?`}
 else if(t===1){C=R(10,30)*100;F=R(120,200);u=R(30,95);q=`An elevator can hold at most ${C.toLocaleString("en-US")} pounds. A worker who weighs ${F} pounds is moving boxes that weigh ${u} pounds each. What is the greatest number of boxes the worker can take in one trip while riding the elevator?`}
 else{C=R(30,90);F=R(8,25);u=P([1.25,1.5,2.25,2.5,2.75,3.5,3.75]);q=`Maya has $${C} to spend at a fair. Admission costs ${$(F)}, and each ride ticket costs ${$(u)}. What is the greatest number of ride tickets she can buy after paying admission?`}
 const n=Math.floor((C-F)/u+1e-9);
 return spr(q,n,`${F} + ${u}n ≤ ${C}, so ${u}n ≤ ${C-F} and n ≤ ${m(Math.round((C-F)/u*100)/100)}. The greatest whole number is ${n}.`)}],
[2,()=>{const m1=nz(-3,3),b1=R(-4,4),m2=nz(-3,3),b2=R(-2,8);if(m1===m2)return null;
 const ok=[],bad=[];for(let x=-5;x<=5;x++)for(let y=-6;y<=9;y++){const g1=y-(m1*x+b1),g2=(m2*x+b2)-y;if(Math.abs(g1)<1||Math.abs(g2)<1)continue;(g1>0&&g2>0?ok:bad).push(`(${m(x)}, ${m(y)})`)}
 if(!ok.length||bad.length<3)return null;
 return mc(`Which point (x, y) is a solution to the system of inequalities y > ${poly([[m1,"x"],[b1,""]])} and y < ${poly([[m2,"x"],[b2,""]])}?`,P(ok),sh(bad).slice(0,3),
 `Substitute each point into both inequalities. Only the correct point makes both true; each of the others fails at least one.`)}]
],
/* ======================= ADVANCED MATH ======================= */
expr:[
[1,()=>{const a=R(2,7),b=nz(-9,9),c=nz(-9,9),d=R(1,a-1),e=nz(-9,9),f=nz(-9,9);
 const t=(x,y,z)=>poly([[x,"x²"],[y,"x"],[z,""]]);
 return mc(`Which expression is equivalent to (${t(a,b,c)}) − (${t(d,e,f)})?`,t(a-d,b-e,c-f),[t(a-d,b+e,c+f),t(a-d,b-e,c+f),t(a+d,b+e,c+f)],
 `Change the sign of every term in the second polynomial, then combine: ${t(a-d,b-e,c-f)}.`)}],
[1,()=>{const p=R(2,6),q=R(2,6),a=R(1,5),b=R(1,4),c=R(1,5),d=R(1,4);const T=(k,x,y)=>`${k}x${x>1?sup(x):""}y${y>1?sup(y):""}`;
 return mc(`Which expression is equivalent to (${T(p,a,b)})(${T(q,c,d)})?`,T(p*q,a+c,b+d),[T(p+q,a+c,b+d),T(p*q,a*c,b*d),T(p*q,a+c,b*d)],
 `Multiply the coefficients (${p} · ${q} = ${p*q}) and add the exponents of each variable.`)}],
[2,()=>{const k=R(2,7),n=R(1,9);if(k===n)return null;
 return mc(`Which expression is equivalent to ${k*k}x² − ${n*n}?`,`(${k}x − ${n})(${k}x + ${n})`,[`(${k}x − ${n})²`,`(${k}x + ${n})²`,`(${k*k}x − ${n})(x + ${n})`],
 `Difference of squares: (${k}x)² − ${n}² = (${k}x − ${n})(${k}x + ${n}).`)}],
[2,()=>{const b=R(2,4),p=R(1,4),q=P([1,3,5]),k=p-q/2;if(k===0)return null;
 return spr(`For x > 0, (x${sup(b*p)})^(1/${b}) ÷ x^(${q}/2) = xᵏ. What is the value of k?`,k,`(x${sup(b*p)})^(1/${b}) = x${sup(p)}, and x${sup(p)} ÷ x^(${q}/2) = x^(${p} − ${q}/2) = x^(${fr(2*p-q,2)}). So k = ${fr(2*p-q,2)}.`,fr(2*p-q,2))}],
[3,()=>{const k=nz(-4,5),b=nz(-6,6),c=R(2,4),d=nz(-6,6),A=k*c,B=k*d+b*c,C=b*d;if(Math.abs(k)===1)return null;
 return spr(`If (ax ${b<0?"−":"+"} ${Math.abs(b)})(${c}x ${d<0?"−":"+"} ${Math.abs(d)}) = ${poly([[A,"x²"],[0,"x"]])} + bx ${C<0?"−":"+"} ${Math.abs(C)} for all values of x, where a and b are constants, what is the value of b?`,B,
 `Expand: ${c}ax² + ${pa(d)}ax + ${pa(b*c)}x + ${pa(C)}. Matching x² terms, ${c}a = ${m(A)}, so a = ${m(k)}. Then b = ${pa(d)}(${m(k)}) + ${pa(b*c)} = ${m(B)}.`)}]
],
quad:[
[1,()=>{const r1=nz(-9,9),r2=nz(-9,9);if(r1===r2||r1===-r2)return null;const L=(a,b)=>{const[x,y]=[a,b].sort((u,v)=>u-v);return`${m(x)} and ${m(y)}`};
 return mc(`What are the solutions to ${poly([[1,"x²"],[-(r1+r2),"x"],[r1*r2,""]])} = 0?`,L(r1,r2),[L(-r1,-r2),L(r1,-r2),L(-r1,r2)],
 `Factor: (${poly([[1,"x"],[-r1,""]])})(${poly([[1,"x"],[-r2,""]])}) = 0, so x = ${m(r1)} or x = ${m(r2)}.`)}],
[2,()=>{const p=R(1,3),q=R(1,12),s=R(1,9);if(q%p===0&&p>1)return null;
 return spr(`What is the positive solution to ${poly([[p,"x²"],[p*s-q,"x"],[-q*s,""]])} = 0?`,q/p,`Factor: (${poly([[p,"x"],[-q,""]])})(x + ${s}) = 0, so x = ${fr(q,p)} or x = −${s}. The positive solution is ${fr(q,p)}.`,fr(q,p))}],
[2,()=>{const a=R(1,3),r1=nz(-8,8),r2=nz(-8,8),askS=Math.random()<.5;
 return spr(`What is the ${askS?"sum":"product"} of the solutions to ${poly([[a,"x²"],[-a*(r1+r2),"x"],[a*r1*r2,""]])} = 0?`,askS?r1+r2:r1*r2,
 askS?`Sum of solutions = −b/a = ${m(a*(r1+r2))}/${a} = ${m(r1+r2)}. (The solutions are ${m(r1)} and ${m(r2)}.)`:`Product of solutions = c/a = ${m(a*r1*r2)}/${a} = ${m(r1*r2)}. (The solutions are ${m(r1)} and ${m(r2)}.)`)}],
[3,()=>{const h=nz(-5,5),n=P([2,3,5,6,7,10,11]),c=h*h-n;
 return mc(`Which of the following is a solution to ${poly([[1,"x²"],[-2*h,"x"],[c,""]])} = 0?`,`${m(h)} + √${n}`,[`${m(-h)} + √${n}`,`${m(2*h)} + √${n}`,`${m(h)} + √${4*n}`],
 `x = (${m(2*h)} ± √(${4*h*h} − ${pa(4*c)})) / 2 = (${m(2*h)} ± √${4*n}) / 2 = (${m(2*h)} ± 2√${n}) / 2 = ${m(h)} ± √${n}.`)}]
],
qgr:[
[1,()=>{const a=nz(-3,3),h=nz(-7,7),k=nz(-9,9);const V=(x,y)=>`(${m(x)}, ${m(y)})`;
 return mc(`What is the vertex of the graph of y = ${a===1?"":a===-1?"−":m(a)}(${poly([[1,"x"],[-h,""]])})² ${k<0?"−":"+"} ${Math.abs(k)} in the xy-plane?`,V(h,k),[V(-h,k),V(h,-k),V(-h,-k)],
 `In y = a(x − h)² + k, the vertex is (h, k). Here x ${h<0?"+ "+(-h):"− "+h} means h = ${m(h)}, and k = ${m(k)}.`)}],
[1,()=>{if(Math.random()<.5){const h=nz(-7,7),c=R(-10,20);return spr(`What is the x-coordinate of the vertex of the graph of y = ${poly([[1,"x²"],[-2*h,"x"],[c,""]])}?`,h,`x = −b/(2a) = ${m(2*h)}/2 = ${m(h)}.`)}
 const p=nz(-8,8),q=nz(-8,8);if(p===q)return null;return spr(`What is the x-coordinate of the vertex of the graph of y = (${poly([[1,"x"],[-p,""]])})(${poly([[1,"x"],[-q,""]])})?`,(p+q)/2,`The zeros are ${m(p)} and ${m(q)}; the vertex is halfway between: (${m(p)} + ${pa(q)}) ÷ 2 = ${m((p+q)/2)}.`)}],
[2,()=>{const p=nz(-8,8),d=2*R(1,5),q=p+d,h=(p+q)/2,v=(h-p)*(h-q);
 return spr(`What is the minimum value of y = (${poly([[1,"x"],[-p,""]])})(${poly([[1,"x"],[-q,""]])})?`,v,`The vertex is halfway between the zeros ${m(p)} and ${m(q)}: x = ${m(h)}. Then y = (${m(h-p)})(${m(h-q)}) = ${m(v)}.`)}],
[3,()=>{const t=R(0,2),r=nz(-5,5);let B,C;
 if(t===0){B=-2*r;C=r*r}else if(t===1){const s=r+nz(-5,5);if(s===r)return null;B=-(r+s);C=r*s}else{B=-2*r;C=r*r+R(1,9)}
 const mm=nz(-4,4),n=R(-8,8),b=B+mm,c=C+n,ans=t===0?1:t===1?2:0;
 return mcFixed(sys(`y = ${poly([[1,"x²"],[b,"x"],[c,""]])}`,`y = ${poly([[mm,"x"],[n,""]])}`)+`How many real solutions does the given system of equations have?`,NS,ans,
 `Set the right sides equal: ${poly([[1,"x²"],[B,"x"],[C,""]])} = 0. The discriminant is ${m(B*B)} − 4(${m(C)}) = ${m(B*B-4*C)}, which is ${B*B-4*C>0?"positive: two solutions":B*B-4*C===0?"zero: exactly one solution":"negative: no real solutions"}.`)}],
[3,()=>{const h=nz(-6,6);return spr(`In the xy-plane, the graph of y = ${poly([[1,"x²"],[-2*h,"x"]])} + c, where c is a constant, intersects the x-axis at exactly one point. What is the value of c?`,h*h,
 `Exactly one x-intercept means the discriminant is 0: ${m(4*h*h)} − 4c = 0, so c = ${h*h}. The equation is then (${poly([[1,"x"],[-h,""]])})².`)}]
],
expo:[
[1,()=>{const A=R(2,40)*50,r=P([2,3,4,5,6,8,12,15,20]),g=Math.random()<.5,f=g?1+r/100:1-r/100,o=g?1-r/100:1+r/100;
 return mc(`Which function models a quantity that starts at ${A.toLocaleString("en-US")} and ${g?"increases":"decreases"} by ${r}% each year, where t is the number of years?`,
 `f(t) = ${A.toLocaleString("en-US")}(${m(f)})ᵗ`,[`f(t) = ${A.toLocaleString("en-US")}(${m(o)})ᵗ`,`f(t) = ${A.toLocaleString("en-US")}(${m(r/100)})ᵗ`,`f(t) = ${A.toLocaleString("en-US")} ${g?"+":"−"} ${r}t`],
 `${g?"Growth":"Decay"} by ${r}% means a factor of 1 ${g?"+":"−"} ${m(r/100)} = ${m(f)} each year.`)}],
[2,()=>{const n=R(2,4),d=R(2,8),half=Math.random()<.5,A=half?R(1,12)*2**n:R(5,60)*10,v=half?A/2**n:A*2**n;
 return spr(half?`A substance has a half-life of ${d} days. If there are ${A} grams now, how many grams will remain after ${n*d} days?`:`A colony of bacteria doubles every ${d} hours. If there are ${A} bacteria now, how many will there be after ${n*d} hours?`,v,
 `${n*d} ÷ ${d} = ${n} ${half?"half-lives":"doublings"}: ${A} × ${half?"(1/2)":"2"}${sup(n)} = ${v}.`)}],
[2,()=>{const g=Math.random()<.5,p=g?P([2,3,4,5,8,10,15]):P([2,4,5,6,8,10,15]),b=g?1+p/100:1-p/100,A=R(10,90)*100;
 return mc(`The function f(t) = ${A.toLocaleString("en-US")}(${m(b)})ᵗ gives the value, in dollars, of an investment t years from now. Which is the best interpretation of ${m(b)} in this context?`,
 `The value ${g?"increases":"decreases"} by ${p}% each year.`,[`The value ${g?"increases":"decreases"} by ${m(Math.round(b*100))}% each year.`,`The value ${g?"decreases":"increases"} by ${p}% each year.`,`The value ${g?"increases":"decreases"} by $${p} each year.`],
 `The factor ${m(b)} = 1 ${g?"+":"−"} ${m(p/100)}, so each year the value is multiplied by ${m(b)}: a ${p}% ${g?"increase":"decrease"}.`,1)}],
[3,()=>{const a=R(2,7),b=R(2,4),x=P([3,4]);
 return spr(`The function g is defined by g(x) = a · bˣ, where a and b are positive constants. If g(0) = ${a} and g(2) = ${a*b*b}, what is the value of g(${x})?`,a*b**x,
 `g(0) = a = ${a}. Then ${a}b² = ${a*b*b}, so b² = ${b*b} and b = ${b}. g(${x}) = ${a} · ${b}${sup(x)} = ${a*b**x}.`)}]
],
func:[
[1,()=>{const a=nz(-4,4),b=nz(-6,6),c=R(-9,9),x=nz(-4,-1),v=a*x*x+b*x+c;
 return spr(`If f(x) = ${poly([[a,"x²"],[b,"x"],[c,""]])}, what is the value of f(${m(x)})?`,v,`${a===1?"":a===-1?"−":m(a)}(${m(x)})² ${b<0?"−":"+"} ${Math.abs(b)}(${m(x)}) ${c<0?"−":"+"} ${Math.abs(c)} = ${m(a*x*x)} ${b*x<0?"−":"+"} ${Math.abs(b*x)} ${c<0?"−":"+"} ${Math.abs(c)} = ${m(v)}.`)}],
[1,()=>{const a=nz(-6,6),b=nz(-9,9),x=nz(-8,10),k=a*x+b;
 return spr(`The function f is defined by f(x) = ${poly([[a,"x"],[b,""]])}. For what value of x is f(x) = ${m(k)}?`,x,`Set ${poly([[a,"x"],[b,""]])} = ${m(k)}: ${poly([[a,"x"]])} = ${m(k-b)}, so x = ${m(x)}.`)}],
[2,()=>{const h=nz(-6,6),k=nz(-6,6),f=P(["x²","|x|","√x"]);const F=x=>f==="x²"?`(${x})²`:f==="|x|"?`|${x}|`:`√(${x})`;
 const hz=Math.abs(h),kz=Math.abs(k),E=(hh,kk)=>`y = ${F(poly([[1,"x"],[-hh,""]]))} ${kk<0?"−":"+"} ${Math.abs(kk)}`;
 return mc(`The graph of y = ${f} is shifted ${hz} unit${hz>1?"s":""} to the ${h>0?"right":"left"} and ${kz} unit${kz>1?"s":""} ${k>0?"up":"down"}. Which equation represents the new graph?`,E(h,k),[E(-h,k),E(h,-k),E(-h,-k)],
 `A shift right by h replaces x with x − h (left: x + h); a shift up by k adds k to the output.`)}],
[2,()=>{const a=nz(-4,4),b=nz(-5,5),c=R(1,3),d=R(-9,9),x=nz(-3,3),g=a*x+b,v=c*g*g+d;
 return spr(`If f(x) = ${poly([[c,"x²"],[d,""]])} and g(x) = ${poly([[a,"x"],[b,""]])}, what is the value of f(g(${m(x)}))?`,v,`Inside first: g(${m(x)}) = ${m(g)}. Then f(${m(g)}) = ${c===1?"":c}(${m(g)})² ${d<0?"−":"+"} ${Math.abs(d)} = ${m(v)}.`)}],
[3,()=>{const b=nz(-6,6),c=nz(-15,15),x1=nz(-4,5),x2=nz(-4,4),g=x=>x*x+b*x+c;if(x1===x2)return null;
 return spr(`The function g is defined by g(x) = x² + bx ${c<0?"−":"+"} ${Math.abs(c)}, where b is a constant. If g(${m(x1)}) = ${m(g(x1))}, what is the value of g(${m(x2)})?`,g(x2),
 `${m(x1*x1)} + ${pa(x1)}b ${c<0?"−":"+"} ${Math.abs(c)} = ${m(g(x1))}, so b = ${m(b)}. Then g(${m(x2)}) = ${m(x2*x2)} ${b*x2<0?"−":"+"} ${Math.abs(b*x2)} ${c<0?"−":"+"} ${Math.abs(c)} = ${m(g(x2))}.`)}]
],
rat:[
[1,()=>{const a=nz(-9,12),b=R(2,9);return spr(`What is the solution to √(${poly([[1,"x"],[a,""]])}) = ${b}?`,b*b-a,`Square both sides: ${poly([[1,"x"],[a,""]])} = ${b*b}, so x = ${m(b*b-a)}. Check: √${b*b} = ${b} ✓.`)}],
[1,()=>{const x=nz(-6,8),b=nz(-5,5),c=nz(-4,4);if(x+b===0)return null;const a=c*(x+b);
 return spr(`What is the solution to ${m(a)}/(${poly([[1,"x"],[b,""]])}) = ${m(c)}?`,x,`Multiply both sides by (${poly([[1,"x"],[b,""]])}): ${m(a)} = ${m(c)}(${poly([[1,"x"],[b,""]])}), so ${poly([[1,"x"],[b,""]])} = ${m(a/c)} and x = ${m(x)}.`)}],
[2,()=>{const n=R(1,9),k=nz(-9,9);if(k===n||k===-n)return null;const X=v=>poly([[1,"x"],[v,""]]);
 return mc(`For x values where it is defined, which expression is equivalent to (x² − ${n*n}) / (${poly([[1,"x²"],[n+k,"x"],[n*k,""]])})?`,`(${X(-n)}) / (${X(k)})`,[`(${X(n)}) / (${X(k)})`,`(${X(-n)}) / (${X(-k)})`,`−${n*n} / (${poly([[n+k,"x"],[n*k,""]])})`],
 `Factor: (x − ${n})(x + ${n}) / ((x + ${n})(${X(k)})). Cancel the common factor (x + ${n}).`)}],
[3,()=>{const b=R(1,4),s=R(1,6),t=1-2*b-s,a=b*b-s*t;if(t===s||t+b>=0||s+a<0)return null;
 return mc(`What are all solutions to the equation √(${poly([[1,"x"],[a,""]])}) = ${poly([[1,"x"],[b,""]])}?`,`${m(s)} only`,[`${m(t)} only`,`${m(Math.min(s,t))} and ${m(Math.max(s,t))}`,`No solution`],
 `Square both sides: ${poly([[1,"x"],[a,""]])} = ${poly([[1,"x²"],[2*b,"x"],[b*b,""]])}, so ${poly([[1,"x²"],[2*b-1,"x"],[b*b-a,""]])} = 0 and x = ${m(s)} or x = ${m(t)}. Check x = ${m(t)}: the right side is ${m(t+b)}, negative, so it is extraneous.`)}]
],
/* ======================= PROBLEM-SOLVING & DATA ======================= */
rate:[
[1,()=>{const[a,b]=P([["flour","sugar"],["blue paint","white paint"],["water","juice concentrate"],["sand","cement"]]),p=R(2,7),q=R(2,7),k=R(2,8);if(p===q)return null;
 return spr(`A mixture uses ${p} cups of ${a} for every ${q} cups of ${b}. At this rate, how many cups of ${a} are needed for ${q*k} cups of ${b}?`,p*k,`${a} : ${b} = ${p} : ${q}. ${q*k} is ${k} times ${q}, so use ${k} × ${p} = ${p*k} cups.`)}],
[1,()=>{const s=P([5,10,12,15,20,25,40,50]),d=P([1.2,2.5,3.4,4,4.8,6.5,7.2]);
 return spr(`On a map, 1 inch represents ${s} miles. Two towns are ${d} inches apart on the map. How many miles apart are the towns?`,s*d,`${d} × ${s} = ${m(s*d)} miles.`)}],
[2,()=>{const r=R(8,40),hrs=R(2,9),N=r*60*hrs,t=R(2,6);
 return spr(`A machine produces ${r*t} items every ${t} minutes. At this rate, how many hours will it take to produce ${N.toLocaleString("en-US")} items?`,hrs,`Unit rate: ${r*t} ÷ ${t} = ${r} items per minute. ${N.toLocaleString("en-US")} ÷ ${r} = ${N/r} minutes = ${hrs} hours.`)}],
[2,()=>{const p=R(1,7),q=R(2,9),k=R(2,9);if(p===q||gcd(p,q)!==1)return null;const N=(p+q)*k;
 return mc(`The ratio of boys to girls in a club is ${p} : ${q}. The club has ${N} members. How many members are girls?`,String(q*k),[String(p*k),String(q*(k+1)),String(N-q)],`${p} + ${q} = ${p+q} parts, so each part is ${N} ÷ ${p+q} = ${k}. Girls: ${q} × ${k} = ${q*k}.`)}],
[3,()=>{if(Math.random()<.5){const mph=15*R(1,5);return spr(`A car travels at a constant speed of ${mph*22/15} feet per second. What is its speed in miles per hour? (1 mile = 5,280 feet)`,mph,`${mph*22/15} ft/s × 3,600 s/h = ${(mph*22/15*3600).toLocaleString("en-US")} ft/h; ÷ 5,280 = ${mph} mph.`)}
 const k=18*R(1,6);return spr(`A cyclist travels at ${k} kilometers per hour. What is this speed in meters per second? (1 kilometer = 1,000 meters)`,k/3.6,`${k} km/h × 1,000 m/km ÷ 3,600 s/h = ${m(k/3.6)} m/s.`)}]
],
pct:[
[1,()=>{const p=P([5,10,12,15,20,25,30,35,40,45,60,75]),N=20*R(2,30);return spr(`What is ${p}% of ${N}?`,p*N/100,`${m(p/100)} × ${N} = ${m(p*N/100)}.`)}],
[2,()=>{const o=20*R(2,40),r=5*R(1,12),up=Math.random()<.6,n=o*(up?100+r:100-r)/100;
 return spr(`The price of an item ${up?"rose":"fell"} from ${$(o)} to ${$(n)}. By what percent did the price ${up?"increase":"decrease"}?`,r,`Change = ${m(Math.abs(n-o))}. Divide by the original: ${m(Math.abs(n-o))} ÷ ${o} = ${m(r/100)}, or ${r}%.`)}],
[2,()=>{const o=20*R(2,30),r=5*R(1,9),up=Math.random()<.5,n=o*(up?100+r:100-r)/100;
 return spr(up?`After a ${r}% increase, a stock is worth ${$(n)} per share. What was its value per share, in dollars, before the increase?`:`After a ${r}% discount, a jacket costs ${$(n)}. What was the original price, in dollars?`,o,
 `New = original × ${m(up?1+r/100:1-r/100)}, so original = ${m(n)} ÷ ${m(up?1+r/100:1-r/100)} = ${o}.`)}],
[3,()=>{const a=10*R(1,5),b=10*R(1,5),v=(100+a)*(100-b)/100;
 return spr(`A price was increased by ${a}%. The new price was then decreased by ${b}%. The final price is p% of the original price. What is the value of p?`,v,`${m(1+a/100)} × ${m(1-b/100)} = ${m(v/100)}, so p = ${m(v)}. Successive percents multiply; they don't add.`)}]
],
data:[
[1,()=>{const n=R(4,6),k=R(8,20);const xs=Array.from({length:n},()=>R(k-6,k+6));const s=xs.reduce((a,b)=>a+b,0);if(s%n)return null;
 return spr(`What is the mean of the data set ${xs.join(", ")}?`,s/n,`Sum = ${s}; ${s} ÷ ${n} = ${s/n}.`)}],
[2,()=>{const n=R(3,8),a=R(10,40),b=a+nz(-5,8);const v=(n+1)*b-n*a;if(v<=0)return null;
 return spr(`The mean of ${n} numbers is ${a}. When one more number is added, the mean of the ${n+1} numbers is ${b}. What number was added?`,v,`Sum of ${n}: ${n} × ${a} = ${n*a}. Sum of ${n+1}: ${n+1} × ${b} = ${(n+1)*b}. The added number is ${(n+1)*b} − ${n*a} = ${v}.`)}],
[2,()=>{const n=P([5,6,7,8]);const xs=Array.from({length:n},()=>R(1,30));const s=[...xs].sort((a,b)=>a-b);const med=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;
 return spr(`What is the median of the data set ${xs.join(", ")}?`,med,`Order the values: ${s.join(", ")}. ${n%2?`The middle value is ${med}.`:`The two middle values are ${s[n/2-1]} and ${s[n/2]}; their mean is ${m(med)}.`}`)}],
[2,()=>{const c=P([{x:"hours of TV watched per day",y:"test score",u:"points"},{x:"daily high temperature, in °F",y:"number of cold drinks sold",u:"drinks"},{x:"number of hours of practice",y:"number of free throws made out of 50",u:"free throws"},{x:"age of a car, in years",y:"value of the car, in thousands of dollars",u:"thousand dollars"}]);
 const k=P([-4.5,-2.5,-1.2,0.8,1.5,2.4,3.5]),b=R(20,90);
 return mc(`A line of best fit for data on x, the ${c.x}, and y, the ${c.y}, is y = ${m(k)}x + ${b}. What is the best interpretation of ${m(k)} in this context?`,
 `For each one-unit increase in x, the predicted value of y ${k<0?"decreases":"increases"} by ${m(Math.abs(k))} ${c.u}.`,
 [`When x is 0, the predicted value of y is ${m(k)}.`,`For each one-unit increase in x, the predicted value of y ${k<0?"increases":"decreases"} by ${m(Math.abs(k))} ${c.u}.`,`For each one-unit increase in x, the predicted value of y ${k<0?"decreases":"increases"} by ${b} ${c.u}.`],
 `The slope is the predicted change in y for each one-unit increase in x.`,1)}],
[3,()=>{const s=[R(2,8)];for(let i=0;i<4;i++)s.push(s[i]+R(2,6));const both=Math.random()<.5;const t=[...s];let e;
 if(both){t[2]=s[2]+1;if(t[2]>=s[3])return null;e=`The middle value changes from ${s[2]} to ${t[2]}, so the median changes, and the sum rises, so the mean changes too.`}else{t[4]=s[4]+R(10,40);e=`Only the largest value changes, so the middle value (the median, ${s[2]}) stays the same, but the sum rises, so the mean increases.`}
 return mcFixed(`In the data set ${s.join(", ")}, the value ${both?s[2]:s[4]} is replaced with ${both?t[2]:t[4]}. Which statistic(s) change?`,["The mean only","The median only","Both the mean and the median","Neither the mean nor the median"],both?2:0,e,1)}]
],
prob:[
[1,()=>{const[r,b,g]=[R(2,12),R(2,12),R(2,12)],T=r+b+g,col=P(["red","blue","green"]),cnt={red:r,blue:b,green:g},n=cnt[col],oth=cnt[P(["red","blue","green"].filter(c=>c!==col))];
 return mc(`A bag contains ${r} red, ${b} blue and ${g} green marbles. If one marble is drawn at random, what is the probability that it is not ${col}?`,fr(T-n,T),[fr(n,T),fr(oth,T),fr(n,T-n)],`Not ${col}: ${T-n} of the ${T} marbles, so ${fr(T-n,T)}.`)}],
[2,()=>{const[r1,r2,c1,c2]=P([["Juniors","Seniors","Online","In person"],["Adults","Teens","Cats","Dogs"],["Grade 9","Grade 10","Bus","Car"],["Morning","Evening","Coffee","Tea"]]);
 const a=R(5,60),b=R(5,60),c=R(5,60),d=R(5,60),T=a+b+c+d,rowQ=Math.random()<.5;
 const tbl=`<table class="tb"><thead><tr><th></th><th>${c1}</th><th>${c2}</th><th>Total</th></tr></thead><tbody><tr><th>${r1}</th><td>${a}</td><td>${b}</td><td>${a+b}</td></tr><tr><th>${r2}</th><td>${c}</td><td>${d}</td><td>${c+d}</td></tr><tr><th>Total</th><td>${a+c}</td><td>${b+d}</td><td>${T}</td></tr></tbody></table>`;
 return rowQ?mc(`The table shows the results of a survey.${tbl}If a person in the "${c1}" column is selected at random, what is the probability the person is in the "${r2}" row?`,fr(c,a+c),[fr(c,T),fr(c,c+d),fr(a+c,T)],`Restrict to the ${a+c} people in the ${c1} column; ${c} of them are ${r2}: ${fr(c,a+c)}.`)
 :mc(`The table shows the results of a survey.${tbl}If a person in the "${r1}" row is selected at random, what is the probability the person is in the "${c2}" column?`,fr(b,a+b),[fr(b,T),fr(b,b+d),fr(a+b,T)],`Restrict to the ${a+b} people in the ${r1} row; ${b} of them are ${c2}: ${fr(b,a+b)}.`)}],
[1,()=>{const n=P([6,8,10,12]),k=R(1,n-2);return spr(`A fair spinner has ${n} equal sections numbered 1 through ${n}. What is the probability that the spinner lands on a number greater than ${k}?`,(n-k)/n,`${n-k} of the ${n} numbers are greater than ${k}: ${fr(n-k,n)}.`,fr(n-k,n))}]
],
infer:[
[1,()=>{const N=P([200,300,400,500,600,800,1000]),p=R(35,75),e=R(2,5),[pop,big]=P([["adults in a city","adults in the state"],["students at a high school","students in the country"],["residents of a town","residents of the county"],["employees of a company","workers in the industry"]]),topic=P(["support a new park","use public transit weekly","want a longer lunch break","read at least one book per month"]);
 return mc(`A random sample of ${N} ${pop} found that ${p}% ${topic}, with a margin of error of ${e}%. Which is the most appropriate conclusion?`,`It is plausible that between ${p-e}% and ${p+e}% of all ${pop} ${topic}.`,
 [`Exactly ${p}% of all ${pop} ${topic}.`,`Between ${p-e}% and ${p+e}% of all ${big} ${topic}.`,`More than ${p+e}% of all ${pop} ${topic}.`],
 `Estimate ± margin gives a plausible range (${p-e}% to ${p+e}%), and the conclusion applies only to the population that was sampled: ${pop}.`,1)}],
[1,()=>{const c=P([["how often adults in a city exercise","people at a gym"],["how much adults in a town read","people at the public library"],["how students at a school feel about the cafeteria","students in the cafeteria line"],["the favorite sport of residents in a city","fans leaving a baseball game"]]);
 return mcFixed(`To estimate ${c[0]}, a researcher surveys randomly chosen ${c[1]}. Why is the conclusion unreliable?`,["The sample is not representative of the population.","The sample was chosen at random.","Surveys can never be used to make estimates.","The researcher should have asked fewer questions."],0,`Only ${c[1]} could be chosen, and they differ from the population in a way related to the question. That makes the sample biased.`,1)}],
[2,()=>mcFixed(`A survey of a random sample of ${P([150,200,250,300])} people reported a margin of error of ${R(4,7)}%. Which change to the study would most likely decrease the margin of error?`,["Increasing the size of the random sample","Surveying only volunteers","Decreasing the size of the random sample","Asking each person more questions"],0,"Larger random samples produce more precise estimates, so the margin of error shrinks.",1)],
[2,()=>{const rnd=Math.random()<.5,t=P(["a new study app","a daily walking program","a new sleep schedule","a vitamin supplement"]),o=P(["higher test scores","lower stress","more energy","better focus"]);
 return rnd?mcFixed(`${R(80,200)} volunteers were randomly assigned either to use ${t} or not. Those using ${t} reported significantly ${o}. Which is the most appropriate conclusion?`,[`${t[0].toUpperCase()+t.slice(1)} likely causes ${o} for people similar to the volunteers.`,`${t[0].toUpperCase()+t.slice(1)} causes ${o} for all people.`,`${t[0].toUpperCase()+t.slice(1)} has no effect.`,`People with ${o} are more likely to choose ${t}.`],0,"Random assignment supports a cause-and-effect conclusion, but only for people like the volunteers.",1)
 :mcFixed(`A researcher surveyed ${R(200,600)} adults and found that those who chose to use ${t} reported significantly ${o}. Which is the most appropriate conclusion?`,[`There is an association between using ${t} and ${o}, but it doesn't show cause and effect.`,`Using ${t} causes ${o}.`,`Using ${t} has no relationship with ${o}.`,`${o[0].toUpperCase()+o.slice(1)} causes people to use ${t}.`],0,"Without random assignment, an observed association can't establish cause and effect.",1)}]
],
/* ======================= GEOMETRY & TRIG ======================= */
area:[
[1,()=>{const l=R(3,15),w=R(2,10),h=R(2,12);return spr(`A rectangular box has a length of ${l} inches, a width of ${w} inches, and a volume of ${l*w*h} cubic inches. What is the height of the box, in inches?`,h,`V = ℓwh: ${l*w*h} = ${l} × ${w} × h = ${l*w}h, so h = ${h}.`)}],
[1,()=>{const l=R(5,20),w=R(2,15);if(l===w)return null;return spr(`A rectangle has a perimeter of ${2*(l+w)} and a length of ${l}. What is its area?`,l*w,`2(${l}) + 2w = ${2*(l+w)}, so w = ${w}. Area = ${l} × ${w} = ${l*w}.`)}],
[2,()=>{const r=R(2,9),h=R(2,12);return spr(`A right circular cylinder has a volume of ${r*r*h}π cubic centimeters and a height of ${h} centimeters. What is the radius of the cylinder, in centimeters?`,r,`πr²(${h}) = ${r*r*h}π, so r² = ${r*r} and r = ${r}.`)}],
[2,()=>{const k=R(2,5),vol=Math.random()<.5,S=sh(["triangle","rectangle","circle"])[0],T=P(["cube","sphere","cylinder"]);
 return mc(vol?`Each dimension of a ${T} is multiplied by ${k}. The volume of the new ${T} is how many times the volume of the original?`:`Each side length of a ${S} is multiplied by ${k}. The area of the new ${S} is how many times the area of the original?`,String(vol?k**3:k*k),[String(k),String(vol?k*k:k**3),String(vol?3*k:2*k)],
 `Lengths scale by ${k}, areas by ${k}² = ${k*k}, and volumes by ${k}³ = ${k**3}.`)}],
[3,()=>{const s=R(2,9),ask=Math.random()<.5;return ask?spr(`A cube has a total surface area of ${6*s*s} square inches. What is the volume of the cube, in cubic inches?`,s**3,`Each of the 6 faces has area ${s*s}, so the edge is ${s} and the volume is ${s}³ = ${s**3}.`):spr(`A cube has a volume of ${s**3} cubic inches. What is its total surface area, in square inches?`,6*s*s,`Edge = ∛${s**3} = ${s}. Surface area = 6 × ${s}² = ${6*s*s}.`)}]
],
ang:[
[1,()=>{const a=R(20,90),b=R(20,150-a);return spr(`Two angles of a triangle measure ${a}° and ${b}°. What is the measure, in degrees, of the third angle?`,180-a-b,`180 − ${a} − ${b} = ${180-a-b}.`)}],
[2,()=>{const x=R(8,30),t=R(0,1);if(t===0){const a=R(2,6),c=R(1,a-1),d=R(-20,20),v=a*x+d,e=v-c*x;if(v<=0||v>=180)return null;
 return spr(`Two parallel lines are cut by a transversal. Two ${P(["alternate interior","corresponding"])} angles measure (${poly([[a,"x"],[d,""]])})° and (${poly([[c,"x"],[e,""]])})°. What is the value of x?`,x,`These angles are equal: ${poly([[a,"x"],[d,""]])} = ${poly([[c,"x"],[e,""]])}, so ${poly([[a-c,"x"]])} = ${m(e-d)} and x = ${x}.`)}
 const a=R(2,5),c=R(1,4),d=R(-10,20),v=a*x+d,e=180-v-c*x;if(v<=0||v>=180||180-v<=0)return null;
 return spr(`Two parallel lines are cut by a transversal. Two same-side interior angles measure (${poly([[a,"x"],[d,""]])})° and (${poly([[c,"x"],[e,""]])})°. What is the value of x?`,x,`Same-side interior angles are supplementary: ${poly([[a+c,"x"],[d+e,""]])} = 180, so x = ${x}.`)}],
[2,()=>{const x=R(5,25),a=R(1,4),b=R(1,4),c=R(0,20),ext=a*x+b*x+c;if(ext>=180)return null;
 return spr(`In triangle ABC, the measure of angle A is ${a===1?"":a}x°, the measure of angle B is (${poly([[b,"x"],[c,""]])})°, and the exterior angle at C measures ${ext}°. What is the value of x?`,x,`An exterior angle equals the sum of the two remote interior angles: ${poly([[a+b,"x"],[c,""]])} = ${ext}, so x = ${x}.`)}],
[2,()=>{const k=P([1.5,2,2.5,3,4]),ab=2*R(2,7),bc=2*R(2,9);if(ab===bc)return null;
 return spr(`Triangle ABC is similar to triangle DEF, where A, B and C correspond to D, E and F. If AB = ${ab}, BC = ${bc} and DE = ${m(ab*k)}, what is the length of EF?`,bc*k,`Scale factor = DE/AB = ${m(ab*k)}/${ab} = ${k}. EF = ${k} × ${bc} = ${m(bc*k)}.`)}],
[3,()=>{const k=P([1.5,2,2.5,3]),ab=2*R(2,6),A=R(3,20)*4;
 return spr(`Triangle ABC is similar to triangle DEF. AB = ${ab}, DE = ${m(ab*k)}, and the area of triangle ABC is ${A}. What is the area of triangle DEF?`,A*k*k,`Scale factor ${k}, so areas scale by ${k}² = ${m(k*k)}: ${A} × ${m(k*k)} = ${m(A*k*k)}.`)}]
],
trig:[
[1,()=>{const[a,b,c]=P([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]),k=R(1,4),askH=Math.random()<.6;
 return askH?spr(`A right triangle has legs of length ${a*k} and ${b*k}. What is the length of the hypotenuse?`,c*k,`√(${(a*k)**2} + ${(b*k)**2}) = √${(c*k)**2} = ${c*k}.`)
 :spr(`A right triangle has a hypotenuse of length ${c*k} and one leg of length ${a*k}. What is the length of the other leg?`,b*k,`√(${(c*k)**2} − ${(a*k)**2}) = √${(b*k)**2} = ${b*k}.`)}],
[1,()=>{const a=R(10,80);if(a===45)return null;const s=Math.random()<.5;
 return mc(`Which of the following is equal to ${s?"sin":"cos"} ${a}°?`,`${s?"cos":"sin"} ${90-a}°`,[`${s?"cos":"sin"} ${a}°`,`${s?"sin":"cos"} ${90-a}°`,`tan ${90-a}°`],`${s?"sin θ = cos(90° − θ)":"cos θ = sin(90° − θ)"}, and 90 − ${a} = ${90-a}.`)}],
[2,()=>{const s=R(2,12),t=R(0,3);
 if(t===0)return mc(`In a 30°-60°-90° triangle, the side opposite the 30° angle has length ${s}. What is the length of the hypotenuse?`,`${2*s}`,[`${s}√3`,`${s}√2`,`${2*s}√3`],`The sides are x, x√3 and 2x with x opposite 30°: hypotenuse = 2(${s}) = ${2*s}.`);
 if(t===1)return mc(`In a 30°-60°-90° triangle, the side opposite the 30° angle has length ${s}. What is the length of the side opposite the 60° angle?`,`${s}√3`,[`${2*s}`,`${s}√2`,`${2*s}√3`],`The sides are x, x√3 and 2x with x opposite 30°: the longer leg is ${s}√3.`);
 if(t===2)return mc(`An isosceles right triangle has legs of length ${s}. What is the length of the hypotenuse?`,`${s}√2`,[`${2*s}`,`${s}√3`,`${2*s}√2`],`In a 45°-45°-90° triangle, hypotenuse = leg × √2 = ${s}√2.`);
 return mc(`An isosceles right triangle has a hypotenuse of length ${2*s}. What is the length of each leg?`,`${s}√2`,[`${s}`,`${2*s}√2`,`${s}√3`],`Hypotenuse = leg × √2, so leg = ${2*s}/√2 = ${s}√2.`)}],
[2,()=>{const[a,b,c]=P([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]),f=P(["sin","cos","tan"]),ok={sin:fr(a,c),cos:fr(b,c),tan:fr(a,b)}[f];
 return mc(`In right triangle ABC, the right angle is at C, BC = ${a}, AC = ${b} and AB = ${c}. What is the value of ${f} A?`,ok,[fr(a,c),fr(b,c),fr(a,b),fr(b,a)].filter(v=>v!==ok).slice(0,3),
 `For angle A, the opposite side is BC = ${a}, the adjacent side is AC = ${b}, and the hypotenuse is ${c}. ${f} A = ${f==="sin"?"opposite/hypotenuse":f==="cos"?"adjacent/hypotenuse":"opposite/adjacent"} = ${ok}.`)}],
[3,()=>{const[a,b,c]=P([[3,4,5],[5,12,13],[8,15,17]]),k=R(1,3);
 return mc(`In right triangle RST, the right angle is at T. If sin R = ${fr(a,c)}, what is the value of cos S?`,fr(a,c),[fr(b,c),fr(a,b),fr(c,a)],`R and S are complementary, so cos S = sin R = ${fr(a,c)}. The side opposite R is the side adjacent to S.`)}]
],
circ:[
[1,()=>{const h=nz(-8,8),k=nz(-8,8),r=R(2,9);const C=(x,y,rr)=>`Center (${m(x)}, ${m(y)}), radius ${rr}`;
 return mc(`What are the center and radius of the circle (${poly([[1,"x"],[-h,""]])})² + (${poly([[1,"y"],[-k,""]])})² = ${r*r}?`,C(h,k,r),[C(-h,-k,r),C(h,k,r*r),C(-h,-k,r*r)],`(x − h)² + (y − k)² = r² has center (h, k). Here h = ${m(h)}, k = ${m(k)}, and r = √${r*r} = ${r}.`)}],
[2,()=>{const r=R(2,9),th=P([30,40,45,60,72,90,120,135,150,180,240,270]);const k=th/360*2*r;if(Math.round(k*12)!==k*12)return null;
 return spr(`A circle has radius ${r}. The length of an arc with a central angle of ${th}° is kπ. What is the value of k?`,k,`Arc length = (${th}/360) × 2π(${r}) = ${fr(th*2*r,360)}π, so k = ${fr(th*2*r,360)}.`,fr(th*2*r,360))}],
[2,()=>{const q=P([2,3,4,5,6,9,10,12]),p=R(1,2*q-1);if(gcd(p,q)!==1)return null;
 return spr(`What is the measure, in degrees, of an angle of ${p===1?"":p}π/${q} radians?`,180*p/q,`Multiply by 180°/π: (${p===1?"":p}π/${q}) × (180/π) = ${m(180*p/q)}°.`)}],
[3,()=>{const h=nz(-6,6),k=nz(-6,6),r=R(2,9),F=r*r-h*h-k*k;
 return spr(`The equation ${poly([[1,"x²"],[1,"y²"],[-2*h,"x"],[-2*k,"y"]])} = ${m(F)} defines a circle in the xy-plane. What is the radius of the circle?`,r,
 `Complete the square: (${poly([[1,"x"],[-h,""]])})² + (${poly([[1,"y"],[-k,""]])})² = ${m(F)} + ${h*h} + ${k*k} = ${r*r}, so r = ${r}.`)}],
[3,()=>{const r=R(2,12);return spr(`The circumference of a circle is ${2*r}π. The area of the circle is kπ. What is the value of k?`,r*r,`2πr = ${2*r}π, so r = ${r}. Area = π(${r})² = ${r*r}π, so k = ${r*r}.`)}]
]
};
window.GEN=G;
window.genProblem=function(k,score,avoid){
 const ts=G[k];const max=score<30?1:score<70?2:3;
 let pool=ts.filter(t=>t[0]<=max);if(!pool.length)pool=ts;
 const w=pool.map(t=>t[0]===max?2:1),W=w.reduce((a,b)=>a+b,0);
 for(let i=0;i<60;i++){let r=Math.random()*W,j=0;while(r>=w[j]){r-=w[j];j++}const it=pool[j][1]();if(it&&!(avoid||[]).includes(it.q)){it.lv=pool[j][0];return it}}
 return null;
};
})();
