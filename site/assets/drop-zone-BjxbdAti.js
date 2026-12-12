import{j as e}from"./iframe-DdmS-fNz.js";import{c as s}from"./cn-a2cGjBH1.js";import{B as m}from"./button-g6aL5LGX.js";import{X as f}from"./x-CNr1H2PK.js";const h={added:"pf-status-container-added",removed:"pf-status-container-removed",modified:"pf-status-container-modified",unchanged:"pf-status-container-unchanged",neutral:"pf-status-container-default"};function g({variant:i="neutral",children:n,className:t,showStatus:d=!0}){const a=d?i:"neutral";return e.jsx("div",{className:s("pf-status-container-root",h[a],t),children:n})}g.__docgenInfo={description:`Container with status-based styling for diff views and state changes.
Used in formula comparisons, process step diffs, and change tracking.

@example
<StatusContainer variant="added" showStatus={showDiff}>
  <h3>New Item</h3>
  <p>This was added</p>
</StatusContainer>

@example
<StatusContainer variant={step.changeType} showStatus>
  {children}
</StatusContainer>`,methods:[],displayName:"StatusContainer",props:{variant:{required:!1,tsType:{name:"union",raw:'"added" | "removed" | "modified" | "unchanged" | "neutral"',elements:[{name:"literal",value:'"added"'},{name:"literal",value:'"removed"'},{name:"literal",value:'"modified"'},{name:"literal",value:'"unchanged"'},{name:"literal",value:'"neutral"'}]},description:"Status type for visual styling",defaultValue:{value:'"neutral"',computed:!1}},children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Container children"},className:{required:!1,tsType:{name:"string"},description:"Additional CSS classes"},showStatus:{required:!1,tsType:{name:"boolean"},description:"Show status styling (when false, renders as neutral)",defaultValue:{value:"true",computed:!1}}}};const v={none:"pf-content-card-padding-none",sm:"pf-content-card-padding-small",md:"pf-content-card-padding-medium",lg:"pf-content-card-padding-large"},C={default:"pf-content-card-default",muted:"pf-content-card-muted",elevated:"pf-content-card-elevated"};function y({children:i,padding:n="md",variant:t="default",className:d,onClick:a}){const l=a?"button":"div";return e.jsx(l,{className:s("pf-content-card-root",v[n],C[t],a&&"pf-content-card-interactive",d),onClick:a,type:a?"button":void 0,children:i})}y.__docgenInfo={description:`Generic content card wrapper with consistent styling.
Used for grouping related content with border and padding.

@example
<ContentCard padding="md">
  <h3>Section Title</h3>
  <p>Content goes here</p>
</ContentCard>

@example
<ContentCard variant="muted" padding="sm">
  <ProcessStep {...props} />
</ContentCard>`,methods:[],displayName:"ContentCard",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Card content"},padding:{required:!1,tsType:{name:"union",raw:'"none" | "sm" | "md" | "lg"',elements:[{name:"literal",value:'"none"'},{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"Padding size",defaultValue:{value:'"md"',computed:!1}},variant:{required:!1,tsType:{name:"union",raw:'"default" | "muted" | "elevated"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"muted"'},{name:"literal",value:'"elevated"'}]},description:"Background variant",defaultValue:{value:'"default"',computed:!1}},className:{required:!1,tsType:{name:"string"},description:"Additional CSS classes"},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Click handler (makes card interactive)"}}};const b={sm:{container:"pf-panel-header-padding-small",title:"pf-panel-header-title-small",subtitle:"pf-panel-header-subtitle-small",icon:"pf-panel-header-icon-small"},md:{container:"pf-panel-header-padding-medium",title:"pf-panel-header-title-medium",subtitle:"pf-panel-header-subtitle-regular",icon:"pf-panel-header-icon-large"},lg:{container:"pf-panel-header-padding-large",title:"pf-panel-header-title-large",subtitle:"pf-panel-header-subtitle-regular",icon:"pf-panel-header-icon-large"}};function w({title:i,subtitle:n,icon:t,actions:d,dismissible:a=!1,onDismiss:l,dismissLabel:o="Close panel",bordered:p=!1,size:c="md",className:u}){const r=b[c];return e.jsxs("div",{className:s("pf-panel-header-root",r.container,p&&"pf-panel-header-bordered",u),children:[e.jsxs("div",{className:"pf-panel-header-leading",children:[t&&e.jsx(t,{className:s(r.icon,"pf-panel-header-icon")}),e.jsxs("div",{className:"pf-panel-header-copy",children:[e.jsx("span",{className:s("pf-panel-header-title",r.title),children:i}),n&&e.jsx("span",{className:s("pf-panel-header-subtitle",r.subtitle),children:n})]})]}),e.jsxs("div",{className:"pf-panel-header-actions",children:[d,a&&l&&e.jsx(m,{variant:"ghost",size:"icon",onClick:l,"aria-label":o,className:"pf-panel-header-dismiss",children:e.jsx(f,{className:"pf-panel-header-icon-small"})})]})]})}w.__docgenInfo={description:`Panel header with title, optional icon, and right-aligned actions.
Used in modals, side sheets, panels, and section headers.

@example
<PanelHeader
  title="Ingredients"
  subtitle="12 items"
  actions={<Button size="sm">Add</Button>}
  bordered
/>

@example
<PanelHeader
  icon={Settings}
  title="Settings"
  dismissible
  onDismiss={handleClose}
/>`,methods:[],displayName:"PanelHeader",props:{title:{required:!0,tsType:{name:"string"},description:"Header title"},subtitle:{required:!1,tsType:{name:"string"},description:"Optional subtitle"},icon:{required:!1,tsType:{name:"LucideIcon"},description:"Optional icon before title"},actions:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Right-aligned actions"},dismissible:{required:!1,tsType:{name:"boolean"},description:"Show dismiss button",defaultValue:{value:"false",computed:!1}},onDismiss:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Dismiss handler"},dismissLabel:{required:!1,tsType:{name:"string"},description:"Accessible name for the dismiss action; localize when needed.",defaultValue:{value:'"Close panel"',computed:!1}},bordered:{required:!1,tsType:{name:"boolean"},description:"Show bottom border",defaultValue:{value:"false",computed:!1}},size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"Size variant",defaultValue:{value:'"md"',computed:!1}},className:{required:!1,tsType:{name:"string"},description:"Additional CSS classes"}}};export{y as C,w as P,g as S};
