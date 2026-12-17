import{j as r,r as u}from"./iframe-8tNZV8IJ.js";import{F as l}from"./filter-field-CLqsPIbf.js";import{S as g}from"./search-field-BQt0PjJv.js";import{I as v}from"./input-k18j9RhQ.js";import{T as x}from"./toggle-group-CvXfxdXF.js";import{T as h}from"./toggle-DyPYvlZx.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-CXW6gkAe.js";import"./tooltip-Druj-IEC.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DRdS6M30.js";import"./ReactStore-BwT4M5AB.js";import"./index-BF185eGC.js";import"./index-Uahv2QxO.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Cov85E2v.js";import"./useIsoLayoutEffect-jgCkyva-.js";import"./useRenderElement-GtHj1aqf.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DrI51PYI.js";import"./with-selector-CmbLLg-f.js";import"./FloatingRootStore-DPh5OKxh.js";import"./useOpenChangeComplete-BQbYMbwR.js";import"./useAnimationFrame-Bmkl5miu.js";import"./useOnMount-B6MmVUgy.js";import"./useTimeout-B4N2b5wq.js";import"./useTransitionStatus-Bo_ZJ5Th.js";import"./store-BBC9MQ9Z.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-ouEAwrOB.js";import"./useBaseUiId-D3pNkOp5.js";import"./safePolygon-Vtnds-sq.js";import"./useFocus-DVmavEY1.js";import"./usePopupHandleStore-BhwDj0Kx.js";import"./FloatingPortalLite-ColoJukl.js";import"./usePositioner-dEnW9z9o.js";import"./DirectionContext-Dwvp0TYC.js";import"./useRender-C6wwvMOj.js";import"./index.module-Xj6nrLS8.js";import"./search-YbtqwgPR.js";import"./createLucideIcon-1Q_U0Jfj.js";/* empty css                    */import"./Input-oVe9Ajtm.js";import"./useSetFieldFocused-BGLc2Rec.js";import"./useValueChanged-uttbOMba.js";import"./toggle-context-Co_Tp8rW.js";/* empty css                     */import"./ToggleGroup-D7k177SD.js";import"./useControlled--Xpa4s09.js";import"./CompositeRoot-CjFK1Bgq.js";import"./CompositeList-Bttj1zuf.js";import"./useCompositeListItem-Do23ei9r.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-DnIU5dO5.js";import"./ToolbarRootContext-B4FmVHvK.js";import"./Toggle-DjUAoWVy.js";import"./CompositeItem-BdwPspjr.js";import"./useCompositeItem-BlIZX4jf.js";const{expect:n,userEvent:p,within:m}=__STORYBOOK_MODULE_TEST__;function b({caption:t,required:e}){const a=u.useId();return r.jsx(l,{caption:t,htmlFor:a,required:e,children:r.jsx(v,{id:a,required:e,placeholder:"Spring ingredients"})})}function y({caption:t}){const e=u.useId();return r.jsx(l,{caption:t,htmlFor:e,children:r.jsx(g,{id:e,placeholder:"Search nutrients"})})}function w({caption:t}){const[e,a]=u.useState(["chart","table"]);return r.jsx(l,{caption:t,children:r.jsxs(x,{"aria-label":"Visible sections",multiple:!0,size:"small",emphasis:"tertiary",value:e,onValueChange:o=>{o.length&&a(o)},children:[r.jsx(h,{value:"chart",children:"Chart"}),r.jsx(h,{value:"table",children:"Table"})]})})}const _t={title:"Design System Package/FilterField",component:l,tags:["autodocs"],args:{caption:"Search",children:null},argTypes:{children:{control:!1}},parameters:{docs:{description:{component:"Groups one or more related filter controls under a visible caption. The caption names the group. Each control keeps its own accessible name and keyboard behavior."}}},render:({caption:t})=>r.jsx(y,{caption:t})},i={args:{caption:"Batch name",required:!0},render:({caption:t,required:e})=>r.jsx(b,{caption:t,required:e}),play:async({canvasElement:t,args:e})=>{const a=m(t),o=a.getByRole("textbox",{name:e.caption});await p.click(a.getByText(e.caption,{selector:"label"})),await n(o).toHaveFocus(),await n(o).toBeRequired(),await n(a.getByText("*")).toHaveAttribute("aria-hidden","true")}},s={play:async({canvasElement:t})=>{const e=m(t),a=e.getByRole("textbox",{name:"Search"});await p.click(e.getByText("Search",{selector:"label"})),await n(a).toHaveFocus()}},c={args:{caption:"Report sections"},render:({caption:t})=>r.jsx(w,{caption:t}),play:async({canvasElement:t})=>{const e=m(t),a=m(e.getByRole("group",{name:"Report sections"})),o=a.getByRole("button",{name:"Chart"}),d=a.getByRole("button",{name:"Table"});await p.click(o),await n(o).toHaveAttribute("aria-pressed","false"),await p.keyboard("{ArrowRight}{Space}"),await n(d).toHaveFocus(),await n(d).toHaveAttribute("aria-pressed","true")}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    caption: "Batch name",
    required: true
  },
  render: ({
    caption,
    required
  }) => <BatchNameField caption={caption} required={required} />,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox", {
      name: args.caption
    });
    await userEvent.click(canvas.getByText(args.caption, {
      selector: "label"
    }));
    await expect(input).toHaveFocus();
    await expect(input).toBeRequired();
    await expect(canvas.getByText("*")).toHaveAttribute("aria-hidden", "true");
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox", {
      name: "Search"
    });
    await userEvent.click(canvas.getByText("Search", {
      selector: "label"
    }));
    await expect(input).toHaveFocus();
  }
}`,...s.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    caption: "Report sections"
  },
  render: ({
    caption
  }) => <ReportSectionsField caption={caption} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const group = within(canvas.getByRole("group", {
      name: "Report sections"
    }));
    const chart = group.getByRole("button", {
      name: "Chart"
    });
    const table = group.getByRole("button", {
      name: "Table"
    });
    await userEvent.click(chart);
    await expect(chart).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard("{ArrowRight}{Space}");
    await expect(table).toHaveFocus();
    await expect(table).toHaveAttribute("aria-pressed", "true");
  }
}`,...c.parameters?.docs?.source}}};const Ct=["Required","Search","RelatedControls"];export{c as RelatedControls,i as Required,s as Search,Ct as __namedExportsOrder,_t as default};
