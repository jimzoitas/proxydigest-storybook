import{j as r,r as d}from"./iframe-LvhQ-Ljz.js";import{F as m}from"./filter-field-109sTVRt.js";import{S as h}from"./search-field-1x00XO-X.js";import{T as g}from"./toggle-group-DO70HYbj.js";import{T as u}from"./toggle-CTnhZ6ck.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-BoCousis.js";import"./tooltip-C36Met26.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-D9Y8hDAG.js";import"./ReactStore-BamzmmU8.js";import"./index-BVSZ3BIk.js";import"./index-BmX17Zaj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DjyAcbdF.js";import"./useIsoLayoutEffect-CdD0lDKr.js";import"./useRenderElement-DWUvH-Wq.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-s0iSb3EB.js";import"./with-selector-TaRwhdYY.js";import"./FloatingRootStore-DjIRDxQS.js";import"./useOpenChangeComplete-33QetNxe.js";import"./useAnimationFrame-Dxj_AVRJ.js";import"./useOnMount-Dbjru2o-.js";import"./useTimeout-Csaq6gQA.js";import"./useTransitionStatus-DXd6SBNQ.js";import"./store-Cb8Jm9dM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CkF8og6z.js";import"./useBaseUiId-BjE6VLrH.js";import"./safePolygon-DF_QhJsj.js";import"./useFocus-DfnBcW_L.js";import"./usePopupHandleStore-Bm8BgKB-.js";import"./FloatingPortalLite-CLX1gsVW.js";import"./usePositioner-BnvtDyD_.js";import"./DirectionContext-DLF9lphr.js";import"./useRender-DAlI6t-g.js";import"./index.module-MpcxveNk.js";import"./search-BkotpWbs.js";import"./createLucideIcon-C_HGOirT.js";import"./input-CUc4A2g2.js";/* empty css                    */import"./Input-B0n6ugF_.js";import"./useSetFieldFocused-CRl26_sa.js";import"./useValueChanged-BBBvr8R_.js";/* empty css                     */import"./ToggleGroup-BChFxaqJ.js";import"./useControlled-BkIqgEsf.js";import"./CompositeRoot-D7werb2D.js";import"./CompositeList-Dm_fYSD7.js";import"./useCompositeListItem-wY00cq67.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-CdWcE-8X.js";import"./ToolbarRootContext-ByS932Y6.js";import"./Toggle-DLzDi60x.js";import"./CompositeItem-I-ZfeAY5.js";import"./useCompositeItem-DDJU5xcc.js";const{expect:s,userEvent:p,within:c}=__STORYBOOK_MODULE_TEST__;function b({caption:t}){const e=d.useId();return r.jsx(m,{caption:t,htmlFor:e,children:r.jsx(h,{id:e,placeholder:"Search nutrients"})})}function v({caption:t}){const[e,o]=d.useState(["chart","table"]);return r.jsx(m,{caption:t,children:r.jsxs(g,{"aria-label":"Visible sections",multiple:!0,size:"small",emphasis:"tertiary",value:e,onValueChange:a=>{a.length&&o(a)},children:[r.jsx(u,{value:"chart",children:"Chart"}),r.jsx(u,{value:"table",children:"Table"})]})})}const kt={title:"Design System Package/FilterField",component:m,tags:["autodocs"],args:{caption:"Search",children:null},argTypes:{children:{control:!1}},parameters:{docs:{description:{component:"Groups one or more related filter controls under a visible caption. The caption names the group. Each control keeps its own accessible name and keyboard behavior."}}},render:({caption:t})=>r.jsx(b,{caption:t})},i={play:async({canvasElement:t})=>{const e=c(t),o=e.getByRole("textbox",{name:"Search"});await p.click(e.getByText("Search",{selector:"label"})),await s(o).toHaveFocus()}},n={args:{caption:"Report sections"},render:({caption:t})=>r.jsx(v,{caption:t}),play:async({canvasElement:t})=>{const e=c(t),o=c(e.getByRole("group",{name:"Report sections"})),a=o.getByRole("button",{name:"Chart"}),l=o.getByRole("button",{name:"Table"});await p.click(a),await s(a).toHaveAttribute("aria-pressed","false"),await p.keyboard("{ArrowRight}{Space}"),await s(l).toHaveFocus(),await s(l).toHaveAttribute("aria-pressed","true")}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
