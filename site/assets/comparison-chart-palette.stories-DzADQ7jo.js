import{j as a}from"./iframe-D3pIidsu.js";/* empty css                      */import{g as i}from"./comparison-chart-palette-_CWBs03y.js";import{C as l}from"./circle-Dzz7AP57.js";import"./preload-helper-PPVm8Dsz.js";import"./resolved-token-value-FJX-5wiF.js";import"./createLucideIcon-I5Bt1XBP.js";const S={title:"Foundations/Color/Comparison chart palette",args:{targetCount:10},argTypes:{targetCount:{control:{type:"range",min:0,max:12,step:1}}},render:({targetCount:n})=>{const{anchor:c,targets:m}=i(n),p=[{label:"Anchor formula",color:c},...m.map((e,r)=>({label:`Comparison ${r+1}`,color:e}))];return a.jsx("ul",{className:"pf-story-compact-stack","aria-label":"Comparison chart colors",children:p.map(({label:e,color:r})=>a.jsxs("li",{className:"pf-story-toolbar",children:[a.jsx(l,{"aria-hidden":!0,color:r,fill:r,size:"1em"}),e,a.jsx("code",{children:r})]},e))})}},o={},s={args:{targetCount:0}},t={args:{targetCount:12}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    targetCount: 0
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    targetCount: 12
  }
}`,...t.parameters?.docs?.source}}};const j=["ComparisonSeries","AnchorOnly","RepeatedSeries"];export{s as AnchorOnly,o as ComparisonSeries,t as RepeatedSeries,j as __namedExportsOrder,S as default};
