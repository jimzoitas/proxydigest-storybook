import{j as r,r as u}from"./iframe-DEU6feR7.js";import{F as l}from"./filter-field-D1zkNCkX.js";import{S as g}from"./search-field-CFAHwX9J.js";import{I as v}from"./input-CjlpxrAI.js";import{T as x}from"./toggle-group-BSWAr5-0.js";import{T as h}from"./toggle-C1P10WID.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-CiOhV1IE.js";import"./tooltip-DG0B_73a.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DiV8j4_e.js";import"./ReactStore-m4hFJkwo.js";import"./index-BhTKgOFO.js";import"./index-ClDh2sqE.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-By99HkhO.js";import"./useIsoLayoutEffect-eFirgy1f.js";import"./useRenderElement-BkwgBjv5.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CZnoxNM6.js";import"./with-selector-oBD7t6M3.js";import"./FloatingRootStore-BplwVm67.js";import"./useOpenChangeComplete-BU5jD-gp.js";import"./useAnimationFrame-DpZaAVFN.js";import"./useOnMount-BTQSj1vw.js";import"./useTimeout-BK4yzbXL.js";import"./useTransitionStatus-DId1IvSK.js";import"./store-Bddl6mZE.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-D9Z_UHGo.js";import"./useBaseUiId-CQKxJGPl.js";import"./safePolygon-DowsUfG4.js";import"./useFocus-LBq6XVRl.js";import"./usePopupHandleStore-C5w3HJGQ.js";import"./FloatingPortalLite-BwNgVSpq.js";import"./usePositioner-BwnjFPP8.js";import"./DirectionContext-DcBZpP7w.js";import"./useRender-B8yt_rVq.js";import"./index.module-DU9Iw6Jv.js";import"./search-D9638hbn.js";import"./createLucideIcon-BWTJZ1Gi.js";/* empty css                    */import"./Input-DAk9LMsz.js";import"./useSetFieldFocused-vKjyMNl9.js";import"./useValueChanged-BL5XN7TM.js";import"./toggle-context-C7lvr0hD.js";/* empty css                     */import"./ToggleGroup-ClOyvxJs.js";import"./useControlled-Bl_Tf52L.js";import"./CompositeRoot-CJoHBDMS.js";import"./CompositeList-DU8ACQN4.js";import"./useCompositeListItem-Bqh3KXw2.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-D0JKX7xW.js";import"./ToolbarRootContext-YKn-vOBb.js";import"./Toggle-Cv4IOYWK.js";import"./CompositeItem-DGwaDaKQ.js";import"./useCompositeItem-CNwSSrIx.js";const{expect:n,userEvent:p,within:m}=__STORYBOOK_MODULE_TEST__;function b({caption:t,required:e}){const a=u.useId();return r.jsx(l,{caption:t,htmlFor:a,required:e,children:r.jsx(v,{id:a,required:e,placeholder:"Spring ingredients"})})}function y({caption:t}){const e=u.useId();return r.jsx(l,{caption:t,htmlFor:e,children:r.jsx(g,{id:e,placeholder:"Search nutrients"})})}function w({caption:t}){const[e,a]=u.useState(["chart","table"]);return r.jsx(l,{caption:t,children:r.jsxs(x,{"aria-label":"Visible sections",multiple:!0,size:"small",emphasis:"tertiary",value:e,onValueChange:o=>{o.length&&a(o)},children:[r.jsx(h,{value:"chart",children:"Chart"}),r.jsx(h,{value:"table",children:"Table"})]})})}const _t={title:"Design System Package/FilterField",component:l,tags:["autodocs"],args:{caption:"Search",children:null},argTypes:{children:{control:!1}},parameters:{docs:{description:{component:"Groups one or more related filter controls under a visible caption. The caption names the group. Each control keeps its own accessible name and keyboard behavior."}}},render:({caption:t})=>r.jsx(y,{caption:t})},i={args:{caption:"Batch name",required:!0},render:({caption:t,required:e})=>r.jsx(b,{caption:t,required:e}),play:async({canvasElement:t,args:e})=>{const a=m(t),o=a.getByRole("textbox",{name:e.caption});await p.click(a.getByText(e.caption,{selector:"label"})),await n(o).toHaveFocus(),await n(o).toBeRequired(),await n(a.getByText("*")).toHaveAttribute("aria-hidden","true")}},s={play:async({canvasElement:t})=>{const e=m(t),a=e.getByRole("textbox",{name:"Search"});await p.click(e.getByText("Search",{selector:"label"})),await n(a).toHaveFocus()}},c={args:{caption:"Report sections"},render:({caption:t})=>r.jsx(w,{caption:t}),play:async({canvasElement:t})=>{const e=m(t),a=m(e.getByRole("group",{name:"Report sections"})),o=a.getByRole("button",{name:"Chart"}),d=a.getByRole("button",{name:"Table"});await p.click(o),await n(o).toHaveAttribute("aria-pressed","false"),await p.keyboard("{ArrowRight}{Space}"),await n(d).toHaveFocus(),await n(d).toHaveAttribute("aria-pressed","true")}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
