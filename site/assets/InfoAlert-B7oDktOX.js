import{j as e}from"./iframe-C5hSGEMd.js";import{c as l}from"./cn-a2cGjBH1.js";import{C as c}from"./circle-x-D8HAH8tu.js";import{C as f}from"./circle-check-big-DXdugKQr.js";import{T as d}from"./triangle-alert-BS0HdVZq.js";import{I as u}from"./info-CpjYFtKP.js";const m={info:{icon:u,classes:"pf-info-alert-info"},warning:{icon:d,classes:"pf-info-alert-warning"},success:{icon:f,classes:"pf-info-alert-success"},error:{icon:c,classes:"pf-info-alert-error"}};function p({children:r,variant:a="info",icon:o,hideIcon:s=!1,className:i}){const n=m[a],t=o||n.icon;return e.jsxs("div",{className:l("pf-info-alert-root",n.classes,i),role:"alert",children:[!s&&e.jsx(t,{className:"pf-info-alert-icon"}),e.jsx("div",{className:"pf-info-alert-body",children:r})]})}p.__docgenInfo={description:`Alert/info box for contextual messages.
Includes proper dark mode support.

@example
<InfoAlert variant="warning">
  This action cannot be undone.
</InfoAlert>`,methods:[],displayName:"InfoAlert",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Alert content"},variant:{required:!1,tsType:{name:"union",raw:'"info" | "warning" | "success" | "error"',elements:[{name:"literal",value:'"info"'},{name:"literal",value:'"warning"'},{name:"literal",value:'"success"'},{name:"literal",value:'"error"'}]},description:`Visual variant
- info: blue (default)
- warning: amber/yellow
- success: green
- error: red`,defaultValue:{value:'"info"',computed:!1}},icon:{required:!1,tsType:{name:"LucideIcon"},description:"Custom icon (overrides default variant icon)"},hideIcon:{required:!1,tsType:{name:"boolean"},description:"Hide the icon",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"Additional CSS classes"}}};export{p as I};
