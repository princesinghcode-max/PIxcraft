import{c as n,r as g,j as e,I as k}from"./index-BuQ9MXhq.js";/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N=n("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j=n("FileWarning",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M=n("HelpCircle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F=n("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.344.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b=n("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]),H=({onFilesSelected:l,accept:y="image/*",multiple:i=!0,maxSizeMB:o=10})=>{const[c,d]=g.useState(!1),[p,h]=g.useState(null),x=a=>{const r=[];let s=null;for(const t of a){if(t.size>o*1024*1024){s=`File "${t.name}" is too large. Max size is ${o}MB.`;continue}if(!t.type.startsWith("image/")){s=`File "${t.name}" is not an image.`;continue}r.push(t)}return h(s||null),r},u=a=>{a.preventDefault(),d(!0)},f=a=>{a.preventDefault(),d(!1)},m=a=>{a.preventDefault(),d(!1);const r=Array.from(a.dataTransfer.files),s=x(r);s.length>0&&l(i?s:[s[0]])},v=a=>{const r=Array.from(a.target.files),s=x(r);s.length>0&&l(i?s:[s[0]])};return e.jsxs("div",{className:"w-full",children:[e.jsxs("div",{onDragOver:u,onDragLeave:f,onDrop:m,className:`
          relative group cursor-pointer
          border-3 border-dashed rounded-3xl p-12
          flex flex-col items-center justify-center
          transition-all duration-300
          ${c?"border-primary bg-blue-50/50 scale-[0.99]":"border-gray-200 bg-gray-50/30 hover:bg-gray-50 hover:border-gray-300"}
        `,children:[e.jsx("input",{type:"file",accept:y,multiple:i,onChange:v,className:"absolute inset-0 w-full h-full opacity-0 cursor-pointer"}),e.jsx("div",{className:`
          p-6 rounded-2xl mb-6 transition-colors duration-300
          ${c?"bg-primary text-white":"bg-white text-gray-400 group-hover:text-primary"}
          soft-shadow
        `,children:e.jsx(b,{className:"w-10 h-10"})}),e.jsx("h3",{className:"text-xl font-bold text-gray-900 mb-2",children:c?"Drop to upload":"Select or drag images here"}),e.jsxs("p",{className:"text-gray-500 text-sm text-center max-w-xs",children:["Supports JPG, PNG, WebP and GIF. ",e.jsx("br",{}),"Max file size ",o,"MB."]}),e.jsxs("div",{className:"mt-8 flex gap-4 text-xs font-bold uppercase tracking-widest text-gray-400",children:[e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx(k,{className:"w-3.5 h-3.5"})," Client-Side"]}),e.jsxs("span",{className:"flex items-center gap-1.5",children:[e.jsx(w,{className:"w-3.5 h-3.5"})," Private"]})]})]}),p&&e.jsxs("div",{className:"mt-4 p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 text-sm",children:[e.jsx(j,{className:"w-5 h-5 shrink-0"}),p]})]})},w=({className:l})=>e.jsx("svg",{className:l,xmlns:"http://www.w3.org/2000/svg",width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"})});export{H as D,M as H,F as T,N as a};
