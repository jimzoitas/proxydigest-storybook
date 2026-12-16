import{j as r,r as d}from"./iframe--tQF9L0Q.js";import{F as m}from"./filter-field-DEGlCJSz.js";import{S as h}from"./search-field-CqXBwWMq.js";import{T as g}from"./toggle-group-Di4gZ6Fz.js";import{T as u}from"./toggle-CaGok98M.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-VvUyHNwI.js";import"./tooltip-QxV9ci-c.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CaKY2so7.js";import"./ReactStore-DTLGyVN7.js";import"./index-DtGGPHrH.js";import"./index-DJPCl39Z.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-WXlEnI3Y.js";import"./useIsoLayoutEffect-CECrRE43.js";import"./useRenderElement-DoyzuBCm.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BabQ5pPe.js";import"./with-selector-D8DC32LS.js";import"./FloatingRootStore-B7dpRLTW.js";import"./useOpenChangeComplete-DdfLAuKw.js";import"./useAnimationFrame-DUdnO0Ie.js";import"./useOnMount-cEvhoCqE.js";import"./useTimeout-BVc6vdA_.js";import"./useTransitionStatus-B48Rk3-o.js";import"./store-D2E6d0Z0.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BtZ-J0NF.js";import"./useBaseUiId-k_fz_SQe.js";import"./safePolygon-BEMCFqYs.js";import"./useFocus-8NhVPH34.js";import"./usePopupHandleStore-CPkV9M5j.js";import"./FloatingPortalLite-N2EMdS9x.js";import"./usePositioner-CBe7j8oy.js";import"./DirectionContext-xm8TjQ1k.js";import"./useRender-D4ymGN2Y.js";import"./index.module-CTw6TG1a.js";import"./search-B2OhFs8l.js";import"./createLucideIcon-uVY4LbOK.js";import"./input-b3dfIrLj.js";/* empty css                    */import"./Input-lZy4iBap.js";import"./useSetFieldFocused-dV8nFdqz.js";import"./useValueChanged-DeYQTMtY.js";/* empty css                     */import"./ToggleGroup-C3xSDCdO.js";import"./useControlled-BqbDyJmB.js";import"./CompositeRoot-BjpABzf5.js";import"./CompositeList-YGM_Qnxx.js";import"./useCompositeListItem-BJPWc04z.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-CfoydsCM.js";import"./ToolbarRootContext-BuAIxtHf.js";import"./Toggle-B542dTxs.js";import"./CompositeItem-C8bLfEaX.js";import"./useCompositeItem--e6jVMyA.js";const{expect:s,userEvent:p,within:c}=__STORYBOOK_MODULE_TEST__;function b({caption:t}){const e=d.useId();return r.jsx(m,{caption:t,htmlFor:e,children:r.jsx(h,{id:e,placeholder:"Search nutrients"})})}function v({caption:t}){const[e,o]=d.useState(["chart","table"]);return r.jsx(m,{caption:t,children:r.jsxs(g,{"aria-label":"Visible sections",multiple:!0,size:"small",emphasis:"tertiary",value:e,onValueChange:a=>{a.length&&o(a)},children:[r.jsx(u,{value:"chart",children:"Chart"}),r.jsx(u,{value:"table",children:"Table"})]})})}const kt={title:"Design System Package/FilterField",component:m,tags:["autodocs"],args:{caption:"Search",children:null},argTypes:{children:{control:!1}},parameters:{docs:{description:{component:"Groups one or more related filter controls under a visible caption. The caption names the group. Each control keeps its own accessible name and keyboard behavior."}}},render:({caption:t})=>r.jsx(b,{caption:t})},i={play:async({canvasElement:t})=>{const e=c(t),o=e.getByRole("textbox",{name:"Search"});await p.click(e.getByText("Search",{selector:"label"})),await s(o).toHaveFocus()}},n={args:{caption:"Report sections"},render:({caption:t})=>r.jsx(v,{caption:t}),play:async({canvasElement:t})=>{const e=c(t),o=c(e.getByRole("group",{name:"Report sections"})),a=o.getByRole("button",{name:"Chart"}),l=o.getByRole("button",{name:"Table"});await p.click(a),await s(a).toHaveAttribute("aria-pressed","false"),await p.keyboard("{ArrowRight}{Space}"),await s(l).toHaveFocus(),await s(l).toHaveAttribute("aria-pressed","true")}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};const Ht=["Search","RelatedControls"];export{n as RelatedControls,i as Search,Ht as __namedExportsOrder,kt as default};
