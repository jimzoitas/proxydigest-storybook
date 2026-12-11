import{j as t}from"./iframe-DYGtioNv.js";import{c as d}from"./cn-a2cGjBH1.js";import{T as o}from"./Typography-Co81abdc.js";const u={sm:{container:"pf-section-header-padding-small",title:"pf-section-header-title-small",subtitle:"pf-section-header-subtitle-small"},md:{container:"pf-section-header-padding-medium",title:"pf-section-header-title-medium",subtitle:"pf-section-header-subtitle-regular"},lg:{container:"pf-section-header-padding-large",title:"pf-section-header-title-large",subtitle:"pf-section-header-subtitle-regular"}};function p({title:s,heading:a,subtitle:n,actions:i,bordered:e=!1,size:r="md",className:c}){const l=u[r];return t.jsxs("div",{"data-interactive-heading":a?!0:void 0,className:d("pf-section-header-root",l.container,e&&"pf-section-header-bordered",c),children:[t.jsxs("div",{className:"pf-section-header-copy",children:[a??t.jsx(o,{className:d("pf-section-header-title",l.title),children:s}),n&&t.jsx(o,{className:d("pf-section-header-subtitle",l.subtitle),children:n})]}),i&&t.jsx("div",{className:"pf-section-header-actions",children:i})]})}p.__docgenInfo={description:`Section header with title, optional subtitle, and right-aligned actions.
Used in panels, modals, side sheets, and content sections.

@example
<SectionHeader
  title="Ingredients"
  subtitle="12 items"
  actions={<Button size="sm">Add</Button>}
  bordered
/>`,methods:[],displayName:"SectionHeader",props:{title:{required:!0,tsType:{name:"string"},description:"Section title"},heading:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Optional interactive heading in place of the plain title."},subtitle:{required:!1,tsType:{name:"string"},description:"Optional subtitle/description"},actions:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Right-aligned actions or content"},bordered:{required:!1,tsType:{name:"boolean"},description:"Show bottom border",defaultValue:{value:"false",computed:!1}},size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"Size variant",defaultValue:{value:'"md"',computed:!1}},className:{required:!1,tsType:{name:"string"},description:"Additional CSS classes"}}};const m={added:"pf-status-container-added",removed:"pf-status-container-removed",modified:"pf-status-container-modified",unchanged:"pf-status-container-unchanged",neutral:"pf-status-container-default"};function f({variant:s="neutral",children:a,className:n,showStatus:i=!0}){const e=i?s:"neutral";return t.jsx("div",{className:d("pf-status-container-root",m[e],n),children:a})}f.__docgenInfo={description:`Container with status-based styling for diff views and state changes.
Used in formula comparisons, process step diffs, and change tracking.

@example
<StatusContainer variant="added" showStatus={showDiff}>
  <h3>New Item</h3>
  <p>This was added</p>
</StatusContainer>

@example
<StatusContainer variant={step.changeType} showStatus>
  {children}
</StatusContainer>`,methods:[],displayName:"StatusContainer",props:{variant:{required:!1,tsType:{name:"union",raw:'"added" | "removed" | "modified" | "unchanged" | "neutral"',elements:[{name:"literal",value:'"added"'},{name:"literal",value:'"removed"'},{name:"literal",value:'"modified"'},{name:"literal",value:'"unchanged"'},{name:"literal",value:'"neutral"'}]},description:"Status type for visual styling",defaultValue:{value:'"neutral"',computed:!1}},children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Container children"},className:{required:!1,tsType:{name:"string"},description:"Additional CSS classes"},showStatus:{required:!1,tsType:{name:"boolean"},description:"Show status styling (when false, renders as neutral)",defaultValue:{value:"true",computed:!1}}}};const h={none:"pf-content-card-padding-none",sm:"pf-content-card-padding-small",md:"pf-content-card-padding-medium",lg:"pf-content-card-padding-large"},g={default:"pf-content-card-default",muted:"pf-content-card-muted",elevated:"pf-content-card-elevated"};function v({children:s,padding:a="md",variant:n="default",className:i,onClick:e}){const r=e?"button":"div";return t.jsx(r,{className:d("pf-content-card-root",h[a],g[n],e&&"pf-content-card-interactive",i),onClick:e,type:e?"button":void 0,children:s})}v.__docgenInfo={description:`Generic content card wrapper with consistent styling.
Used for grouping related content with border and padding.

@example
<ContentCard padding="md">
  <h3>Section Title</h3>
  <p>Content goes here</p>
</ContentCard>

@example
<ContentCard variant="muted" padding="sm">
  <ProcessStep {...props} />
</ContentCard>`,methods:[],displayName:"ContentCard",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Card content"},padding:{required:!1,tsType:{name:"union",raw:'"none" | "sm" | "md" | "lg"',elements:[{name:"literal",value:'"none"'},{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"Padding size",defaultValue:{value:'"md"',computed:!1}},variant:{required:!1,tsType:{name:"union",raw:'"default" | "muted" | "elevated"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"muted"'},{name:"literal",value:'"elevated"'}]},description:"Background variant",defaultValue:{value:'"default"',computed:!1}},className:{required:!1,tsType:{name:"string"},description:"Additional CSS classes"},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Click handler (makes card interactive)"}}};export{v as C,p as S,f as a};
