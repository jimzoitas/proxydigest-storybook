import{j as e}from"./iframe-BEV99J4v.js";import{S as s}from"./skeleton-DWiqJsPz.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";const p={title:"Design System Package/Skeleton",component:s,parameters:{controls:{include:["surface"]}},args:{surface:"default"},argTypes:{surface:{control:"inline-radio",options:["default","muted"]}},render:({surface:r})=>e.jsxs("div",{className:"pf-skeleton-story-card","data-surface":r,"aria-busy":"true","aria-label":"Loading member",children:[e.jsx(s,{surface:r,shape:"pill",className:"pf-skeleton-story-circle"}),e.jsxs("div",{className:"pf-skeleton-story-lines",children:[e.jsx(s,{surface:r,className:"pf-skeleton-story-line"}),e.jsx(s,{surface:r,className:"pf-skeleton-story-line"})]})]})},o={},a={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{className:"pf-skeleton-story-panel","aria-busy":"true","aria-label":"Loading nutrition information",children:[e.jsx("div",{className:"pf-skeleton-story-header",children:e.jsx(s,{surface:"muted",className:"pf-skeleton-story-line"})}),e.jsxs("div",{className:"pf-skeleton-story-body",children:[e.jsx(s,{className:"pf-skeleton-story-line"}),e.jsx(s,{className:"pf-skeleton-story-line"})]})]})},t={render:()=>e.jsxs("div",{className:"pf-skeleton-story-card",children:[e.jsx(s,{className:"pf-skeleton-story-circle",shape:"pill"}),e.jsxs("div",{className:"pf-skeleton-story-lines",children:[e.jsx(s,{className:"pf-skeleton-story-line"}),e.jsx(s,{className:"pf-skeleton-story-line",shape:"control"})]})]})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source},description:{story:"Only the bar in the grey header needs the muted surface option.",...a.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-skeleton-story-card">
      <Skeleton className="pf-skeleton-story-circle" shape="pill" />
      <div className="pf-skeleton-story-lines">
        <Skeleton className="pf-skeleton-story-line" />
        <Skeleton className="pf-skeleton-story-line" shape="control" />
      </div>
    </div>
}`,...t.parameters?.docs?.source}}};const m=["Playground","MutedHeader","RowShapes"];export{a as MutedHeader,o as Playground,t as RowShapes,m as __namedExportsOrder,p as default};
