import{j as e}from"./iframe--tQF9L0Q.js";import{T as l}from"./toggle-CaGok98M.js";import{T as t}from"./toggle-group-Di4gZ6Fz.js";import{c as p}from"./createLucideIcon-uVY4LbOK.js";import{C as d}from"./chart-line-XzyCIreW.js";import{T as m}from"./table-zzUbG4Jb.js";import"./preload-helper-PPVm8Dsz.js";import"./Toggle-B542dTxs.js";import"./useControlled-BqbDyJmB.js";import"./useBaseUiId-k_fz_SQe.js";import"./reason-parts-WXlEnI3Y.js";import"./useIsoLayoutEffect-CECrRE43.js";import"./useRenderElement-DoyzuBCm.js";import"./useButton-CfoydsCM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./CompositeItem-C8bLfEaX.js";import"./useCompositeItem--e6jVMyA.js";import"./useCompositeListItem-BJPWc04z.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                     */import"./ToggleGroup-C3xSDCdO.js";import"./CompositeRoot-BjpABzf5.js";import"./CompositeList-YGM_Qnxx.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-xm8TjQ1k.js";import"./ToolbarRootContext-BuAIxtHf.js";const u=[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M17 12H7",key:"16if0g"}],["path",{d:"M19 19H5",key:"vjpgq2"}]],s=p("text-align-center",u);const h=[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M21 19H7",key:"4cu937"}]],g=p("text-align-end",h);const b=[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M15 12H3",key:"6jk70r"}],["path",{d:"M17 19H3",key:"z6ezky"}]],c=p("text-align-start",b),Q={title:"Design System Package/ToggleGroup",component:t,parameters:{controls:{include:["emphasis","size","multiple","disabled","orientation"]}},args:{emphasis:"ghost",size:"regular",multiple:!1,disabled:!1,orientation:"horizontal"},argTypes:{emphasis:{control:"select",options:["ghost","tertiary"]},size:{control:"select",options:["xsmall","compact","small","regular","large"]},multiple:{control:"boolean"},disabled:{control:"boolean"},orientation:{control:"select",options:["horizontal","vertical"]}},render:a=>e.jsxs(t,{"aria-label":"Text alignment",...a,children:[e.jsx(l,{value:"left","aria-label":"Align left",children:e.jsx(c,{})}),e.jsx(l,{value:"center","aria-label":"Align center",children:e.jsx(s,{})}),e.jsx(l,{value:"right","aria-label":"Align right",children:e.jsx(g,{})})]})},n={},o={render:a=>e.jsxs("div",{children:[e.jsxs(t,{...a,"aria-label":"Single",defaultValue:["center"],children:[e.jsx(l,{value:"left","aria-label":"Align left",children:e.jsx(c,{})}),e.jsx(l,{value:"center","aria-label":"Align center",children:e.jsx(s,{})}),e.jsx(l,{value:"right","aria-label":"Align right",children:e.jsx(g,{})})]}),e.jsxs(t,{...a,"aria-label":"Multiple",multiple:!0,defaultValue:["left","right"],children:[e.jsx(l,{value:"left","aria-label":"Align left",children:e.jsx(c,{})}),e.jsx(l,{value:"center","aria-label":"Align center",children:e.jsx(s,{})}),e.jsx(l,{value:"right","aria-label":"Align right",children:e.jsx(g,{})})]}),e.jsxs(t,{...a,"aria-label":"Disabled",disabled:!0,children:[e.jsx(l,{value:"left","aria-label":"Align left",children:e.jsx(c,{})}),e.jsx(l,{value:"center","aria-label":"Align center",children:e.jsx(s,{})}),e.jsx(l,{value:"right","aria-label":"Align right",children:e.jsx(g,{})})]})]})},r={args:{multiple:!0,size:"compact",emphasis:"tertiary"},render:a=>e.jsxs(t,{...a,"aria-label":"Report views",defaultValue:["chart"],children:[e.jsx(l,{iconOnly:!0,value:"chart","aria-label":"Show chart",children:e.jsx(d,{})}),e.jsx(l,{iconOnly:!0,value:"table","aria-label":"Show table",children:e.jsx(m,{})})]})},i={...r,args:{...r.args,size:"xsmall"}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source},description:{story:"The same independent visibility controls beside a short report label.",...i.parameters?.docs?.description}}};const U=["Playground","States","ReportViews","SmallReportViews"];export{n as Playground,r as ReportViews,i as SmallReportViews,o as States,U as __namedExportsOrder,Q as default};
