import{j as r}from"./iframe-Sl9476fi.js";import{c as i}from"./cn-a2cGjBH1.js";const s={default:"pf-status-indicator-default",success:"pf-status-indicator-success",warning:"pf-status-indicator-warning",error:"pf-status-indicator-error",info:"pf-status-indicator-info",muted:"pf-status-indicator-muted",categorical:"pf-status-indicator-categorical",gradient:"pf-status-indicator-gradient"},l={sm:"pf-status-indicator-small",md:"pf-status-indicator-medium"};function o({children:a,variant:e="default",size:t="sm",className:n}){return r.jsx("span",{className:i("pf-status-indicator-root",s[e],l[t],n),children:a})}o.__docgenInfo={description:`Inline status indicator/badge.
Used for "Coming Soon", "In Progress", "Beta", etc.

@example
<StatusIndicator variant="warning">Coming Soon</StatusIndicator>
<StatusIndicator variant="success">Active</StatusIndicator>`,methods:[],displayName:"StatusIndicator",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Status label text"},variant:{required:!1,tsType:{name:"union",raw:`| "default"
| "success"
| "warning"
| "error"
| "info"
| "muted"
| "categorical"
| "gradient"`,elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"success"'},{name:"literal",value:'"warning"'},{name:"literal",value:'"error"'},{name:"literal",value:'"info"'},{name:"literal",value:'"muted"'},{name:"literal",value:'"categorical"'},{name:"literal",value:'"gradient"'}]},description:`Visual variant
- default: neutral gray
- success: green
- warning: amber
- error: red
- info: blue
- muted: subtle gray
- categorical: chart-legend colors with a neutral fallback
- gradient: agentic gradient`,defaultValue:{value:'"default"',computed:!1}},size:{required:!1,tsType:{name:"union",raw:'"sm" | "md"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'}]},description:"Size of the indicator",defaultValue:{value:'"sm"',computed:!1}},className:{required:!1,tsType:{name:"string"},description:"Additional CSS classes"}}};export{o as S};
