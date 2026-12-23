import{j as e}from"./iframe-CCD7yW7m.js";import{T as a}from"./toggle-CxvzjhEs.js";import{T as t}from"./toggle-group-CJ-mDQ-i.js";import{c as d}from"./createLucideIcon-o2Gsw-4W.js";import{C as f}from"./chart-line-BYjdSmvS.js";import{T as x}from"./table-B9LIj7zB.js";import"./preload-helper-PPVm8Dsz.js";import"./toggle-context-DEv1QUiF.js";import"./Toggle-CZsyb9lO.js";import"./useControlled-0Aobam8_.js";import"./useBaseUiId-CTilaqLr.js";import"./reason-parts-DLl43Bcy.js";import"./useIsoLayoutEffect-DAwEiFTv.js";import"./useRenderElement-C6JOu2sW.js";import"./useButton-OgavLgYL.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./CompositeItem-DBL3xski.js";import"./useCompositeItem-B49503K3.js";import"./useCompositeListItem-y6t22nN-.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                     */import"./ToggleGroup-C9cbsvX1.js";import"./CompositeRoot-CdtyDcN9.js";import"./CompositeList-_0wN4VEJ.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-CdhVRKwb.js";import"./ToolbarRootContext-BwmsJEQW.js";const v=[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M17 12H7",key:"16if0g"}],["path",{d:"M19 19H5",key:"vjpgq2"}]],g=d("text-align-center",v);const T=[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M21 19H7",key:"4cu937"}]],c=d("text-align-end",T);const j=[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M15 12H3",key:"6jk70r"}],["path",{d:"M17 19H3",key:"z6ezky"}]],p=d("text-align-start",j),{expect:u,userEvent:A,within:y}=__STORYBOOK_MODULE_TEST__,le={title:"Design System Package/ToggleGroup",component:t,parameters:{controls:{include:["emphasis","size","multiple","disabled","orientation","wrap"]}},args:{emphasis:"ghost",size:"regular",wrap:!1,multiple:!1,disabled:!1,orientation:"horizontal"},argTypes:{emphasis:{control:"select",options:["ghost","tertiary"]},size:{control:"select",options:["xsmall","compact","small","regular","large"]},wrap:{control:"boolean"},multiple:{control:"boolean"},disabled:{control:"boolean"},orientation:{control:"select",options:["horizontal","vertical"]}},render:l=>e.jsxs(t,{"aria-label":"Text alignment",...l,children:[e.jsx(a,{value:"left","aria-label":"Align left",children:e.jsx(p,{})}),e.jsx(a,{value:"center","aria-label":"Align center",children:e.jsx(g,{})}),e.jsx(a,{value:"right","aria-label":"Align right",children:e.jsx(c,{})})]})},n={},o={globals:{viewport:{value:"mobile1",isRotated:!1}},args:{wrap:!0,emphasis:"tertiary",size:"small"},render:l=>e.jsxs(t,{...l,"aria-label":"Duplicate file",defaultValue:["both"],children:[e.jsx(a,{value:"both",children:"Keep both files"}),e.jsx(a,{value:"new",children:"Keep new"}),e.jsx(a,{value:"link",children:"Link existing file"})]}),play:async({canvasElement:l})=>{const m=y(l),h=m.getByRole("button",{name:"Keep both files"}),b=m.getByRole("button",{name:"Link existing file"});h.focus(),await A.keyboard("{ArrowRight}{ArrowRight} "),await u(b).toHaveFocus(),await u(b).toHaveAttribute("aria-pressed","true"),await u(h).toHaveAttribute("aria-pressed","false")}},s={render:l=>e.jsxs("div",{children:[e.jsxs(t,{...l,"aria-label":"Single",defaultValue:["center"],children:[e.jsx(a,{value:"left","aria-label":"Align left",children:e.jsx(p,{})}),e.jsx(a,{value:"center","aria-label":"Align center",children:e.jsx(g,{})}),e.jsx(a,{value:"right","aria-label":"Align right",children:e.jsx(c,{})})]}),e.jsxs(t,{...l,"aria-label":"Multiple",multiple:!0,defaultValue:["left","right"],children:[e.jsx(a,{value:"left","aria-label":"Align left",children:e.jsx(p,{})}),e.jsx(a,{value:"center","aria-label":"Align center",children:e.jsx(g,{})}),e.jsx(a,{value:"right","aria-label":"Align right",children:e.jsx(c,{})})]}),e.jsxs(t,{...l,"aria-label":"Disabled",disabled:!0,children:[e.jsx(a,{value:"left","aria-label":"Align left",children:e.jsx(p,{})}),e.jsx(a,{value:"center","aria-label":"Align center",children:e.jsx(g,{})}),e.jsx(a,{value:"right","aria-label":"Align right",children:e.jsx(c,{})})]})]})},r={args:{multiple:!0,size:"compact",emphasis:"tertiary"},render:l=>e.jsxs(t,{...l,"aria-label":"Report views",defaultValue:["chart"],children:[e.jsx(a,{iconOnly:!0,value:"chart","aria-label":"Show chart",children:e.jsx(f,{})}),e.jsx(a,{iconOnly:!0,value:"table","aria-label":"Show table",children:e.jsx(x,{})})]})},i={...r,args:{...r.args,size:"xsmall"}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: "mobile1",
      isRotated: false
    }
  },
  args: {
    wrap: true,
    emphasis: "tertiary",
    size: "small"
  },
  render: args => <ToggleGroup {...args} aria-label="Duplicate file" defaultValue={["both"]}>
      <Toggle value="both">Keep both files</Toggle>
      <Toggle value="new">Keep new</Toggle>
      <Toggle value="link">Link existing file</Toggle>
    </ToggleGroup>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("button", {
      name: "Keep both files"
    });
    const last = canvas.getByRole("button", {
      name: "Link existing file"
    });
    first.focus();
    await userEvent.keyboard("{ArrowRight}{ArrowRight} ");
    await expect(last).toHaveFocus();
    await expect(last).toHaveAttribute("aria-pressed", "true");
    await expect(first).toHaveAttribute("aria-pressed", "false");
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source},description:{story:"Selected views use light icons on black. Switch chart and table independently.",...i.parameters?.docs?.description}}};const re=["Playground","WrappingChoices","States","ReportViews","SmallReportViews"];export{n as Playground,r as ReportViews,i as SmallReportViews,s as States,o as WrappingChoices,re as __namedExportsOrder,le as default};
