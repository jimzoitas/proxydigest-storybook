import{j as e}from"./iframe-DgB6_TQn.js";import{T as l}from"./toggle-CpcKgT_D.js";import{T as t}from"./toggle-group-CARzS2m4.js";import{c as p}from"./createLucideIcon-CtGtz6aO.js";import{C as d}from"./chart-line-B_-Vj3GS.js";import{T as m}from"./table-DaRMD17o.js";import"./preload-helper-PPVm8Dsz.js";import"./toggle-context-S3qlsAQK.js";import"./Toggle-D266lyKn.js";import"./useControlled-TRCF0x9O.js";import"./useBaseUiId-3pqkkew4.js";import"./reason-parts-Cw7sl8gW.js";import"./useIsoLayoutEffect-Dc0UGiSO.js";import"./useRenderElement-L_-yD4f7.js";import"./useButton-CMZIgM82.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./CompositeItem-DHlMeld-.js";import"./useCompositeItem-DEuxNx7j.js";import"./useCompositeListItem-C_ZjTxPm.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                     */import"./ToggleGroup-B8RH5jly.js";import"./CompositeRoot-3UTbR4DH.js";import"./CompositeList-D4xYTYXZ.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-35IpxPxF.js";import"./ToolbarRootContext-B1wa5CWY.js";const u=[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M17 12H7",key:"16if0g"}],["path",{d:"M19 19H5",key:"vjpgq2"}]],s=p("text-align-center",u);const h=[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M21 19H7",key:"4cu937"}]],g=p("text-align-end",h);const b=[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M15 12H3",key:"6jk70r"}],["path",{d:"M17 19H3",key:"z6ezky"}]],c=p("text-align-start",b),U={title:"Design System Package/ToggleGroup",component:t,parameters:{controls:{include:["emphasis","size","multiple","disabled","orientation"]}},args:{emphasis:"ghost",size:"regular",multiple:!1,disabled:!1,orientation:"horizontal"},argTypes:{emphasis:{control:"select",options:["ghost","tertiary"]},size:{control:"select",options:["xsmall","compact","small","regular","large"]},multiple:{control:"boolean"},disabled:{control:"boolean"},orientation:{control:"select",options:["horizontal","vertical"]}},render:a=>e.jsxs(t,{"aria-label":"Text alignment",...a,children:[e.jsx(l,{value:"left","aria-label":"Align left",children:e.jsx(c,{})}),e.jsx(l,{value:"center","aria-label":"Align center",children:e.jsx(s,{})}),e.jsx(l,{value:"right","aria-label":"Align right",children:e.jsx(g,{})})]})},n={},o={render:a=>e.jsxs("div",{children:[e.jsxs(t,{...a,"aria-label":"Single",defaultValue:["center"],children:[e.jsx(l,{value:"left","aria-label":"Align left",children:e.jsx(c,{})}),e.jsx(l,{value:"center","aria-label":"Align center",children:e.jsx(s,{})}),e.jsx(l,{value:"right","aria-label":"Align right",children:e.jsx(g,{})})]}),e.jsxs(t,{...a,"aria-label":"Multiple",multiple:!0,defaultValue:["left","right"],children:[e.jsx(l,{value:"left","aria-label":"Align left",children:e.jsx(c,{})}),e.jsx(l,{value:"center","aria-label":"Align center",children:e.jsx(s,{})}),e.jsx(l,{value:"right","aria-label":"Align right",children:e.jsx(g,{})})]}),e.jsxs(t,{...a,"aria-label":"Disabled",disabled:!0,children:[e.jsx(l,{value:"left","aria-label":"Align left",children:e.jsx(c,{})}),e.jsx(l,{value:"center","aria-label":"Align center",children:e.jsx(s,{})}),e.jsx(l,{value:"right","aria-label":"Align right",children:e.jsx(g,{})})]})]})},r={args:{multiple:!0,size:"compact",emphasis:"tertiary"},render:a=>e.jsxs(t,{...a,"aria-label":"Report views",defaultValue:["chart"],children:[e.jsx(l,{iconOnly:!0,value:"chart","aria-label":"Show chart",children:e.jsx(d,{})}),e.jsx(l,{iconOnly:!0,value:"table","aria-label":"Show table",children:e.jsx(m,{})})]})},i={...r,args:{...r.args,size:"xsmall"}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source},description:{story:"Chart and table visibility are independent. The host can require one visible section.",...r.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  ...ReportViews,
  args: {
    ...ReportViews.args,
    size: "xsmall"
  }
}`,...i.parameters?.docs?.source},description:{story:"Selected views use light icons on black. Switch chart and table independently.",...i.parameters?.docs?.description}}};const W=["Playground","States","ReportViews","SmallReportViews"];export{n as Playground,r as ReportViews,i as SmallReportViews,o as States,W as __namedExportsOrder,U as default};
