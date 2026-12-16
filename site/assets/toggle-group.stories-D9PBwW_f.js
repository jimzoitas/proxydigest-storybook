import{j as e}from"./iframe-C0bvcu5-.js";import{T as l}from"./toggle-3y36dqE5.js";import{T as r}from"./toggle-group-8bNtJrvr.js";import{c}from"./createLucideIcon-DMzETc0P.js";import{C as p}from"./chart-line-CHzN8vrh.js";import{T as d}from"./table-BHItiNML.js";import"./preload-helper-PPVm8Dsz.js";import"./Toggle-Da9DqJ3y.js";import"./useControlled-H2B-rUBO.js";import"./useBaseUiId-CMEm2ptJ.js";import"./reason-parts-CrEA8qA-.js";import"./useIsoLayoutEffect-BVewgFmZ.js";import"./useRenderElement-C2gk2x9g.js";import"./useButton-DLSAiVHl.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./CompositeItem-_5GWa-mO.js";import"./useCompositeItem-BmimBd9y.js";import"./useCompositeListItem-6eQDQR8h.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                     */import"./ToggleGroup-PRhHRrcI.js";import"./CompositeRoot-sL8zfBm5.js";import"./CompositeList-BQ-Vqrh-.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-cKO4YBU6.js";import"./ToolbarRootContext-Dt210IFC.js";const u=[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M17 12H7",key:"16if0g"}],["path",{d:"M19 19H5",key:"vjpgq2"}]],o=c("text-align-center",u);const m=[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M21 19H7",key:"4cu937"}]],s=c("text-align-end",m);const h=[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M15 12H3",key:"6jk70r"}],["path",{d:"M17 19H3",key:"z6ezky"}]],g=c("text-align-start",h),K={title:"Design System Package/ToggleGroup",component:r,parameters:{controls:{include:["emphasis","size","multiple","disabled","orientation"]}},args:{emphasis:"ghost",size:"regular",multiple:!1,disabled:!1,orientation:"horizontal"},argTypes:{emphasis:{control:"select",options:["ghost","tertiary"]},size:{control:"select",options:["compact","small","regular","large"]},multiple:{control:"boolean"},disabled:{control:"boolean"},orientation:{control:"select",options:["horizontal","vertical"]}},render:a=>e.jsxs(r,{"aria-label":"Text alignment",...a,children:[e.jsx(l,{value:"left","aria-label":"Align left",children:e.jsx(g,{})}),e.jsx(l,{value:"center","aria-label":"Align center",children:e.jsx(o,{})}),e.jsx(l,{value:"right","aria-label":"Align right",children:e.jsx(s,{})})]})},i={},n={render:a=>e.jsxs("div",{children:[e.jsxs(r,{...a,"aria-label":"Single",defaultValue:["center"],children:[e.jsx(l,{value:"left","aria-label":"Align left",children:e.jsx(g,{})}),e.jsx(l,{value:"center","aria-label":"Align center",children:e.jsx(o,{})}),e.jsx(l,{value:"right","aria-label":"Align right",children:e.jsx(s,{})})]}),e.jsxs(r,{...a,"aria-label":"Multiple",multiple:!0,defaultValue:["left","right"],children:[e.jsx(l,{value:"left","aria-label":"Align left",children:e.jsx(g,{})}),e.jsx(l,{value:"center","aria-label":"Align center",children:e.jsx(o,{})}),e.jsx(l,{value:"right","aria-label":"Align right",children:e.jsx(s,{})})]}),e.jsxs(r,{...a,"aria-label":"Disabled",disabled:!0,children:[e.jsx(l,{value:"left","aria-label":"Align left",children:e.jsx(g,{})}),e.jsx(l,{value:"center","aria-label":"Align center",children:e.jsx(o,{})}),e.jsx(l,{value:"right","aria-label":"Align right",children:e.jsx(s,{})})]})]})},t={args:{multiple:!0,size:"compact",emphasis:"tertiary"},render:a=>e.jsxs(r,{...a,"aria-label":"Report views",defaultValue:["chart"],children:[e.jsx(l,{iconOnly:!0,value:"chart","aria-label":"Show chart",children:e.jsx(p,{})}),e.jsx(l,{iconOnly:!0,value:"table","aria-label":"Show table",children:e.jsx(d,{})})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => <div>
      <ToggleGroup {...args} aria-label="Single" defaultValue={["center"]}>
        <Toggle value="left" aria-label="Align left">
          <AlignLeft />
        </Toggle>
        <Toggle value="center" aria-label="Align center">
          <AlignCenter />
        </Toggle>
        <Toggle value="right" aria-label="Align right">
          <AlignRight />
        </Toggle>
      </ToggleGroup>
      <ToggleGroup {...args} aria-label="Multiple" multiple defaultValue={["left", "right"]}>
        <Toggle value="left" aria-label="Align left">
          <AlignLeft />
        </Toggle>
        <Toggle value="center" aria-label="Align center">
          <AlignCenter />
        </Toggle>
        <Toggle value="right" aria-label="Align right">
          <AlignRight />
        </Toggle>
      </ToggleGroup>
      <ToggleGroup {...args} aria-label="Disabled" disabled>
        <Toggle value="left" aria-label="Align left">
          <AlignLeft />
        </Toggle>
        <Toggle value="center" aria-label="Align center">
          <AlignCenter />
        </Toggle>
        <Toggle value="right" aria-label="Align right">
          <AlignRight />
        </Toggle>
      </ToggleGroup>
    </div>
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    multiple: true,
    size: "compact",
    emphasis: "tertiary"
  },
  render: args => <ToggleGroup {...args} aria-label="Report views" defaultValue={["chart"]}>
      <Toggle iconOnly value="chart" aria-label="Show chart">
        <LineChart />
      </Toggle>
      <Toggle iconOnly value="table" aria-label="Show table">
        <Table />
      </Toggle>
    </ToggleGroup>
}`,...t.parameters?.docs?.source},description:{story:"Chart and table visibility are independent. The host can require one visible section.",...t.parameters?.docs?.description}}};const Q=["Playground","States","ReportViews"];export{i as Playground,t as ReportViews,n as States,Q as __namedExportsOrder,K as default};
