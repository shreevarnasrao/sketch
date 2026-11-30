import{r as u,n as m}from"./percentages-BXMCSKIN-DTGmc9M7.js";import{save as $}from"./download-CiEn9fXC.js";import"./index-D5SzNRag.js";import"./react-B853B0RK.js";const j=t=>({...t,exportBackground:!0,exportWithDarkMode:!1,viewBackgroundColor:t?.viewBackgroundColor||"#ffffff"}),R=t=>(t||[]).filter(e=>!e.isDeleted);async function C(t,e,n){const r=R(e.elements);if(!r.length)throw new Error("This whiteboard is empty: there is nothing to download.");const s={elements:r,appState:j(e.appState),files:e.files||{},exportPadding:24};let a;if(n==="svg"){const c=await u(s);a=new Blob([new XMLSerializer().serializeToString(c)],{type:"image/svg+xml"})}else if(n==="pdf"){const c=await m({...s,mimeType:"image/jpeg",quality:.92,maxWidthOrHeight:4096});a=await v(c)}else a=await m({...s,mimeType:"image/png",maxWidthOrHeight:4096});const p=URL.createObjectURL(a),i=$(p,`${t}.${n}`);return setTimeout(()=>URL.revokeObjectURL(p),6e4),i}function T(t){for(let e=2;e+9<t.length;){if(t[e]!==255)return null;const n=t[e+1],r=t[e+2]<<8|t[e+3];if(n>=192&&n<=207&&![196,200,204].includes(n))return{h:t[e+5]<<8|t[e+6],w:t[e+7]<<8|t[e+8],parts:t[e+9]};e+=2+r}return null}async function v(t){const e=new Uint8Array(await t.arrayBuffer()),n=T(e);if(!n)throw new Error("The picture of the whiteboard could not be made.");const r=+(n.w*.75).toFixed(2),s=+(n.h*.75).toFixed(2),a=`q ${r} 0 0 ${s} 0 0 cm /Im1 Do Q`,p=n.parts===1?"/DeviceGray":"/DeviceRGB",i=o=>new TextEncoder().encode(o),c=[],g=[];let f=0;const l=o=>{c.push(o),f+=o.length},d=(o,x)=>{g[o]=f,l(i(`${o} 0 obj
${x}
endobj
`))};l(i(`%PDF-1.4
%âãÏÓ
`)),d(1,"<< /Type /Catalog /Pages 2 0 R >>"),d(2,"<< /Type /Pages /Kids [3 0 R] /Count 1 >>"),d(3,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${r} ${s}] /Resources << /XObject << /Im1 4 0 R >> >> /Contents 5 0 R >>`),g[4]=f,l(i(`4 0 obj
<< /Type /XObject /Subtype /Image /Width ${n.w} /Height ${n.h} /ColorSpace ${p} /BitsPerComponent 8 /Filter /DCTDecode /Length ${e.length} >>
stream
`)),l(e),l(i(`
endstream
endobj
`)),d(5,`<< /Length ${a.length} >>
stream
${a}
endstream`);const h=f,w=g.slice(1).map(o=>`${String(o).padStart(10,"0")} 00000 n 
`).join("");return l(i(`xref
0 6
0000000000 65535 f 
${w}trailer
<< /Size 6 /Root 1 0 R >>
startxref
${h}
%%EOF
`)),new Blob(c,{type:"application/pdf"})}export{C as downloadSheet};
