const _=2.834645669291339,A={a4:[595.28,841.89],letter:[612,792],legal:[612,1008]};function W(n,e){const s=new TextEncoder,$=[],o=[];let f=0;const r=a=>{const d=typeof a=="string"?s.encode(a):a;$.push(d),f+=d.length};let b=1;const i=()=>b++,p=(a,d)=>{o[a]=f,r(`${a} 0 obj
`),d(),r(`
endobj
`)};r(`%PDF-1.4
%âãÏÓ
`);const P=i(),T=i(),F=i(),S=n.some(a=>a.words&&a.words.length)?i():0,R=[];p(F,()=>r(`<< /Title ${k(e)} /Producer (RScan) /CreationDate (D:${G(new Date)}) >>`)),S&&p(S,()=>r("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"));for(const a of n){const d=i(),D=i(),E=a.images.map(()=>i());R.push(d);const B=`/Resources << /XObject << ${E.map((c,g)=>`/Im${g} ${c} 0 R`).join(" ")} >>${S?` /Font << /F1 ${S} 0 R >>`:""} >>`;p(d,()=>r(`<< /Type /Page /Parent ${T} 0 R /MediaBox [0 0 ${t(a.w)} ${t(a.h)}] ${B} /Contents ${D} 0 R >>`));let u="";if(a.images.forEach((c,g)=>{const l=c.x,h=a.h-c.y-c.h;if(u+="q ",c.radius&&(u+=C(l,h,c.w,c.h,c.radius)+" W n "),u+=`${t(c.w)} 0 0 ${t(c.h)} ${t(l)} ${t(h)} cm /Im${g} Do Q
`,c.border){const[m,v,x]=c.border.rgb,z=c.radius?C(l,h,c.w,c.h,c.radius):`${t(l)} ${t(h)} ${t(c.w)} ${t(c.h)} re`;u+=`q ${t(m)} ${t(v)} ${t(x)} RG ${t(c.border.width)} w ${z} S Q
`}}),a.words&&a.words.length){u+=`BT 3 Tr
`;for(const c of a.words){const g=q(c.str);if(!g.length||c.size<=0)continue;const l=L(g)*c.size/1e3,h=l>0?Math.max(1,Math.min(1e3,c.width/l*100)):100;u+=`/F1 ${t(c.size)} Tf ${t(h)} Tz 1 0 0 1 ${t(c.x)} ${t(a.h-c.y)} Tm <${O(g)}> Tj
`}u+=`ET
`}const M=s.encode(u);p(D,()=>{r(`<< /Length ${M.length} >>
stream
`),r(M),r(`
endstream`)}),a.images.forEach((c,g)=>p(E[g],()=>{r(`<< /Type /XObject /Subtype /Image /Width ${c.iw} /Height ${c.ih} /ColorSpace /${c.gray?"DeviceGray":"DeviceRGB"} /BitsPerComponent 8 /Filter /DCTDecode /Length ${c.jpeg.length} >>
stream
`),r(c.jpeg),r(`
endstream`)}))}p(P,()=>r(`<< /Type /Catalog /Pages ${T} 0 R >>`)),p(T,()=>r(`<< /Type /Pages /Count ${R.length} /Kids [${R.map(a=>`${a} 0 R`).join(" ")}] >>`));const j=b,I=f;let w=`xref
0 ${j}
0000000000 65535 f 
`;for(let a=1;a<j;a++)w+=`${String(o[a]).padStart(10,"0")} 00000 n 
`;return r(w),r(`trailer
<< /Size ${j} /Root ${P} 0 R /Info ${F} 0 R >>
startxref
${I}
%%EOF
`),new Blob($,{type:"application/pdf"})}function K(n,e,s){return W(n.map($=>H($.jpeg,$.width,$.height,e)),s)}function H(n,e,s,$,o=0){let f,r;$==="fit"?e<=s?(f=595.28,r=f*s/e):(r=595.28,f=r*e/s):([f,r]=A[$],e>s&&([f,r]=[r,f]));const b=Math.min((f-2*o)/e,(r-2*o)/s),i=e*b,p=s*b;return{w:f,h:r,images:[{jpeg:n,iw:e,ih:s,x:(f-i)/2,y:(r-p)/2,w:i,h:p}]}}function t(n){return(Math.round(n*100)/100).toString()}function C(n,e,s,$,o){o=Math.min(o,s/2,$/2);const f=o*.5523;return[`${t(n+o)} ${t(e)} m`,`${t(n+s-o)} ${t(e)} l`,`${t(n+s-o+f)} ${t(e)} ${t(n+s)} ${t(e+o-f)} ${t(n+s)} ${t(e+o)} c`,`${t(n+s)} ${t(e+$-o)} l`,`${t(n+s)} ${t(e+$-o+f)} ${t(n+s-o+f)} ${t(e+$)} ${t(n+s-o)} ${t(e+$)} c`,`${t(n+o)} ${t(e+$)} l`,`${t(n+o-f)} ${t(e+$)} ${t(n)} ${t(e+$-o+f)} ${t(n)} ${t(e+$-o)} c`,`${t(n)} ${t(e+o)} l`,`${t(n)} ${t(e+o-f)} ${t(n+o-f)} ${t(e)} ${t(n+o)} ${t(e)} c h`].join(" ")}function k(n){if(/^[\x20-\x7E]*$/.test(n))return"("+n.replace(/[\\()]/g,s=>"\\"+s)+")";let e="FEFF";for(const s of n){const $=s.codePointAt(0);if($>65535){const o=$-65536;e+=(55296+(o>>10)).toString(16).padStart(4,"0")+(56320+(o&1023)).toString(16).padStart(4,"0")}else e+=$.toString(16).padStart(4,"0")}return"<"+e.toUpperCase()+">"}function G(n){const e=s=>String(s).padStart(2,"0");return`${n.getFullYear()}${e(n.getMonth()+1)}${e(n.getDate())}${e(n.getHours())}${e(n.getMinutes())}${e(n.getSeconds())}`}function O(n){return n.map(e=>e.toString(16).padStart(2,"0")).join("")}function q(n){const e=[],s={"‘":145,"’":146,"“":147,"”":148,"–":150,"—":151,"•":149,"€":128,"…":133};for(const $ of n){const o=$.charCodeAt(0);o>=32&&o<=126||o>=160&&o<=255?e.push(o):s[$]&&e.push(s[$])}return e}const y=[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];function L(n){let e=0;for(const s of n)e+=s>=32&&s<=126?y[s-32]:556;return e}export{A as PAPER,_ as PT_PER_MM,K as makePdf,k as pdfText,H as plainPage,W as writePdf};
