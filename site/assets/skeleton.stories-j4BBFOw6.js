import{j as e}from"./iframe-dabBkAVH.js";import{S as s}from"./skeleton-DZ582Gpz.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";const c={title:"Design System Package/Skeleton",component:s,parameters:{controls:{include:["surface"]}},args:{surface:"default"},argTypes:{surface:{control:"inline-radio",options:["default","muted"]}},render:({surface:a})=>e.jsxs("div",{className:"pf-skeleton-story-card","data-surface":a,"aria-busy":"true","aria-label":"Loading member",children:[e.jsx(s,{surface:a,className:"pf-skeleton-story-circle"}),e.jsxs("div",{className:"pf-skeleton-story-lines",children:[e.jsx(s,{surface:a,className:"pf-skeleton-story-line"}),e.jsx(s,{surface:a,className:"pf-skeleton-story-line"})]})]})},t={},r={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{className:"pf-skeleton-story-panel","aria-busy":"true","aria-label":"Loading nutrition information",children:[e.jsx("div",{className:"pf-skeleton-story-header",children:e.jsx(s,{surface:"muted",className:"pf-skeleton-story-line"})}),e.jsxs("div",{className:"pf-skeleton-story-body",children:[e.jsx(s,{className:"pf-skeleton-story-line"}),e.jsx(s,{className:"pf-skeleton-story-line"})]})]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="pf-skeleton-story-panel" aria-busy="true" aria-label="Loading nutrition information">
      <div className="pf-skeleton-story-header">
        <Skeleton surface="muted" className="pf-skeleton-story-line" />
      </div>
      <div className="pf-skeleton-story-body">
        <Skeleton className="pf-skeleton-story-line" />
        <Skeleton className="pf-skeleton-story-line" />
      </div>
    </div>
}`,...r.parameters?.docs?.source},description:{story:"Only the bar in the grey header needs the muted surface option.",...r.parameters?.docs?.description}}};const m=["Playground","MutedHeader"];export{r as MutedHeader,t as Playground,m as __namedExportsOrder,c as default};
