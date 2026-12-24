import{j as e}from"./iframe-BMpJfKQF.js";import{S as s,V as a,T as d}from"./skeleton-CekxozHM.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";const k={title:"Design System Package/Skeleton",component:s,parameters:{controls:{include:["surface"]}},args:{surface:"default"},argTypes:{surface:{control:"inline-radio",options:["default","muted"]}},render:({surface:n})=>e.jsxs("div",{className:"pf-skeleton-story-card","data-surface":n,"aria-busy":"true","aria-label":"Loading member",children:[e.jsx(s,{surface:n,shape:"pill",className:"pf-skeleton-story-circle"}),e.jsxs("div",{className:"pf-skeleton-story-lines",children:[e.jsx(s,{surface:n,className:"pf-skeleton-story-line"}),e.jsx(s,{surface:n,className:"pf-skeleton-story-line"})]})]})},o={},r={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{className:"pf-skeleton-story-panel","aria-busy":"true","aria-label":"Loading nutrition information",children:[e.jsx("div",{className:"pf-skeleton-story-header",children:e.jsx(s,{surface:"muted",className:"pf-skeleton-story-line"})}),e.jsxs("div",{className:"pf-skeleton-story-body",children:[e.jsx(s,{className:"pf-skeleton-story-line"}),e.jsx(s,{className:"pf-skeleton-story-line"})]})]})},i={render:()=>e.jsxs("div",{className:"pf-skeleton-story-card",children:[e.jsx(s,{className:"pf-skeleton-story-circle",shape:"pill"}),e.jsxs("div",{className:"pf-skeleton-story-lines",children:[e.jsx(s,{className:"pf-skeleton-story-line"}),e.jsx(s,{className:"pf-skeleton-story-line",shape:"control"})]})]})},t={parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{className:"pf-skeleton-story-panel","aria-busy":"true","aria-label":"Loading recipe values",children:[e.jsxs("div",{className:"pf-skeleton-story-header",children:[e.jsx(a,{surface:"muted",align:"left",height:"large",width:"wide"}),e.jsx(a,{surface:"muted"})]}),e.jsxs("div",{className:"pf-skeleton-story-body",children:[e.jsx(s,{className:"pf-skeleton-story-line"}),e.jsx(a,{align:"left",width:"long"}),e.jsx(a,{align:"left",width:"extra-wide"}),e.jsx(a,{align:"left",width:"wider"}),e.jsx(a,{align:"center",width:"large",height:"small"}),e.jsx(a,{width:"medium"}),e.jsx(a,{width:"compact"}),e.jsx(a,{width:"full"})]})]})},l={parameters:{controls:{disable:!0}},render:()=>e.jsx("div",{className:"pf-skeleton-story-panel","aria-busy":"true","aria-label":"Loading recipe table",children:e.jsx(d,{rows:4,columns:3})})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source},description:{story:"Only the bar in the grey header needs the muted surface option.",...r.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-skeleton-story-card">
      <Skeleton className="pf-skeleton-story-circle" shape="pill" />
      <div className="pf-skeleton-story-lines">
        <Skeleton className="pf-skeleton-story-line" />
        <Skeleton className="pf-skeleton-story-line" shape="control" />
      </div>
    </div>
}`,...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="pf-skeleton-story-panel" aria-busy="true" aria-label="Loading recipe values">
      <div className="pf-skeleton-story-header">
        <ValueSkeleton surface="muted" align="left" height="large" width="wide" />
        <ValueSkeleton surface="muted" />
      </div>
      <div className="pf-skeleton-story-body">
        <Skeleton className="pf-skeleton-story-line" />
        <ValueSkeleton align="left" width="long" />
        <ValueSkeleton align="left" width="extra-wide" />
        <ValueSkeleton align="left" width="wider" />
        <ValueSkeleton align="center" width="large" height="small" />
        <ValueSkeleton width="medium" />
        <ValueSkeleton width="compact" />
        <ValueSkeleton width="full" />
      </div>
    </div>
}`,...t.parameters?.docs?.source},description:{story:"Align values to their content and let narrow cells clamp the bar.",...t.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="pf-skeleton-story-panel" aria-busy="true" aria-label="Loading recipe table">
      <TableSkeleton rows={4} columns={3} />
    </div>
}`,...l.parameters?.docs?.source},description:{story:"Use a table placeholder until the host knows its live columns.",...l.parameters?.docs?.description}}};const y=["Playground","MutedHeader","RowShapes","LoadingValues","LoadingTable"];export{l as LoadingTable,t as LoadingValues,r as MutedHeader,o as Playground,i as RowShapes,y as __namedExportsOrder,k as default};
