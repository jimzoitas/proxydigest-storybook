import{j as r,r as d}from"./iframe-BsAl6Sa_.js";import{F as m}from"./filter-field-D9iHzDP0.js";import{S as h}from"./search-field-JNy506xb.js";import{T as g}from"./toggle-group-D_hv-hdT.js";import{T as u}from"./toggle-BM7COzAE.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-JBIr8NdP.js";import"./tooltip-DHaC8Fir.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DRcbEASK.js";import"./ReactStore-DQDyePqS.js";import"./index-CzcO0qz7.js";import"./index-B9TONg8Z.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DqKsdC5t.js";import"./useIsoLayoutEffect-M-4Wpauv.js";import"./useRenderElement-gHkvd7fG.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BgeSxt39.js";import"./with-selector-DlUVWgFH.js";import"./FloatingRootStore-CKZRaLpI.js";import"./useOpenChangeComplete-DtN4XdSP.js";import"./useAnimationFrame-gSJXAqu9.js";import"./useOnMount-DYUkjYsl.js";import"./useTimeout-C1qVtmOK.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-gHQJ3Dxh.js";import"./store-SMXkMIgy.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DSRaxZ7I.js";import"./useBaseUiId-0TWKCUhR.js";import"./safePolygon-Dr-WknvY.js";import"./useFocus-CZJe61-q.js";import"./usePopupHandleStore-BVmake-6.js";import"./FloatingPortalLite-D4-AKKtC.js";import"./usePositioner-C5c3j8Uw.js";import"./DirectionContext-DV8-hmN6.js";import"./useRender-LQO7Jkv8.js";import"./index.module-B7IxpmgF.js";import"./search-C9T-S8DA.js";import"./createLucideIcon-EFLhlGgX.js";import"./input-DwOQru7j.js";/* empty css                    */import"./Input-CN2GkIu1.js";import"./useSetFieldFocused-Dp_0VIDL.js";import"./useValueChanged-2gSlFyzD.js";/* empty css                     */import"./ToggleGroup-8ARjxWUW.js";import"./useControlled-rr0lp921.js";import"./CompositeRoot-Bo9Uj5Z1.js";import"./CompositeList-D8hnLZk9.js";import"./useCompositeListItem-BZXHJN1L.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-x1zgUIn0.js";import"./ToolbarRootContext-meGvh2jV.js";import"./Toggle-D3x9D7Wk.js";import"./CompositeItem-dWTGbagm.js";import"./useCompositeItem-DZw9fRZB.js";const{expect:s,userEvent:p,within:c}=__STORYBOOK_MODULE_TEST__;function b({caption:t}){const e=d.useId();return r.jsx(m,{caption:t,htmlFor:e,children:r.jsx(h,{id:e,placeholder:"Search nutrients"})})}function v({caption:t}){const[e,o]=d.useState(["chart","table"]);return r.jsx(m,{caption:t,children:r.jsxs(g,{"aria-label":"Visible sections",multiple:!0,size:"small",emphasis:"tertiary",value:e,onValueChange:a=>{a.length&&o(a)},children:[r.jsx(u,{value:"chart",children:"Chart"}),r.jsx(u,{value:"table",children:"Table"})]})})}const Ht={title:"Design System Package/FilterField",component:m,tags:["autodocs"],args:{caption:"Search",children:null},argTypes:{children:{control:!1}},parameters:{docs:{description:{component:"Groups one or more related filter controls under a visible caption. The caption names the group. Each control keeps its own accessible name and keyboard behavior."}}},render:({caption:t})=>r.jsx(b,{caption:t})},i={play:async({canvasElement:t})=>{const e=c(t),o=e.getByRole("textbox",{name:"Search"});await p.click(e.getByText("Search",{selector:"label"})),await s(o).toHaveFocus()}},n={args:{caption:"Report sections"},render:({caption:t})=>r.jsx(v,{caption:t}),play:async({canvasElement:t})=>{const e=c(t),o=c(e.getByRole("group",{name:"Report sections"})),a=o.getByRole("button",{name:"Chart"}),l=o.getByRole("button",{name:"Table"});await p.click(a),await s(a).toHaveAttribute("aria-pressed","false"),await p.keyboard("{ArrowRight}{Space}"),await s(l).toHaveFocus(),await s(l).toHaveAttribute("aria-pressed","true")}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};const _t=["Search","RelatedControls"];export{n as RelatedControls,i as Search,_t as __namedExportsOrder,Ht as default};
