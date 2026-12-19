import{j as r,r as u}from"./iframe-BLEXnZ4p.js";import{F as l}from"./filter-field-DCFAoINb.js";import{S as g}from"./search-field-B_xvmDiz.js";import{I as v}from"./input-DCAqRuGe.js";import{T as x}from"./toggle-group-CAur7Az8.js";import{T as h}from"./toggle-BZLyH7Mj.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-DhwsktVw.js";import"./tooltip-BT5yplqi.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DLZDZJPS.js";import"./ReactStore-VluJMXxH.js";import"./index-Cxzh7Uxy.js";import"./index-BoNUMCKl.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CTB8kWYV.js";import"./useIsoLayoutEffect-Cs5u0Wjd.js";import"./useRenderElement-D2Vb2fDE.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CQmItOW6.js";import"./with-selector-BEZpxDv5.js";import"./FloatingRootStore-BWWfJmBg.js";import"./useOpenChangeComplete-CN9kEMpc.js";import"./useAnimationFrame-9eLdIaUA.js";import"./useOnMount-DP-AgE6d.js";import"./useTimeout-C6jTxYxE.js";import"./useTransitionStatus-KbsvHnLf.js";import"./store-DAfHVHAT.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DIxLXpZL.js";import"./useBaseUiId-8-qrmCK3.js";import"./safePolygon-eCJA8h72.js";import"./useFocus-Dmm1AGoT.js";import"./usePopupHandleStore-910Mejwa.js";import"./FloatingPortalLite-sJA_DRNN.js";import"./usePositioner-CqVOMerc.js";import"./DirectionContext-DHbJEhKG.js";import"./useRender-BkQ3DGo7.js";import"./index.module-COcp5nGd.js";import"./search-DQgjt-RO.js";import"./createLucideIcon-BcDaq1cy.js";/* empty css                    */import"./Input-CcBTCIn5.js";import"./useSetFieldFocused-Bup9c6iG.js";import"./useValueChanged-D6ezTF-O.js";import"./toggle-context-DsDfLS-Y.js";/* empty css                     */import"./ToggleGroup-CEWTZw2F.js";import"./useControlled-xuQ9tzpT.js";import"./CompositeRoot-CToO_Qq6.js";import"./CompositeList-BWqmD0eQ.js";import"./useCompositeListItem-BUn3hdZj.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-BqyVzk3K.js";import"./ToolbarRootContext-D-piLdxR.js";import"./Toggle-994R0LXY.js";import"./CompositeItem-IFdYRKRg.js";import"./useCompositeItem-B6Gx4t8c.js";const{expect:n,userEvent:p,within:m}=__STORYBOOK_MODULE_TEST__;function b({caption:t,required:e}){const a=u.useId();return r.jsx(l,{caption:t,htmlFor:a,required:e,children:r.jsx(v,{id:a,required:e,placeholder:"Spring ingredients"})})}function y({caption:t}){const e=u.useId();return r.jsx(l,{caption:t,htmlFor:e,children:r.jsx(g,{id:e,placeholder:"Search nutrients"})})}function w({caption:t}){const[e,a]=u.useState(["chart","table"]);return r.jsx(l,{caption:t,children:r.jsxs(x,{"aria-label":"Visible sections",multiple:!0,size:"small",emphasis:"tertiary",value:e,onValueChange:o=>{o.length&&a(o)},children:[r.jsx(h,{value:"chart",children:"Chart"}),r.jsx(h,{value:"table",children:"Table"})]})})}const _t={title:"Design System Package/FilterField",component:l,tags:["autodocs"],args:{caption:"Search",children:null},argTypes:{children:{control:!1}},parameters:{docs:{description:{component:"Groups one or more related filter controls under a visible caption. The caption names the group. Each control keeps its own accessible name and keyboard behavior."}}},render:({caption:t})=>r.jsx(y,{caption:t})},i={args:{caption:"Batch name",required:!0},render:({caption:t,required:e})=>r.jsx(b,{caption:t,required:e}),play:async({canvasElement:t,args:e})=>{const a=m(t),o=a.getByRole("textbox",{name:e.caption});await p.click(a.getByText(e.caption,{selector:"label"})),await n(o).toHaveFocus(),await n(o).toBeRequired(),await n(a.getByText("*")).toHaveAttribute("aria-hidden","true")}},s={play:async({canvasElement:t})=>{const e=m(t),a=e.getByRole("textbox",{name:"Search"});await p.click(e.getByText("Search",{selector:"label"})),await n(a).toHaveFocus()}},c={args:{caption:"Report sections"},render:({caption:t})=>r.jsx(w,{caption:t}),play:async({canvasElement:t})=>{const e=m(t),a=m(e.getByRole("group",{name:"Report sections"})),o=a.getByRole("button",{name:"Chart"}),d=a.getByRole("button",{name:"Table"});await p.click(o),await n(o).toHaveAttribute("aria-pressed","false"),await p.keyboard("{ArrowRight}{Space}"),await n(d).toHaveFocus(),await n(d).toHaveAttribute("aria-pressed","true")}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
