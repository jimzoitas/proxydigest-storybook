import{j as r,r as d}from"./iframe-BJPhTSVj.js";import{F as m}from"./filter-field-urq_hW4c.js";import{S as h}from"./search-field-z7qFw4tp.js";import{T as g}from"./toggle-group-Yti7mYwH.js";import{T as u}from"./toggle-DRH0T0x3.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-69VwHKaH.js";import"./tooltip-CubI6Q_3.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BVVNTlo_.js";import"./ReactStore-CU6rNl4v.js";import"./index-Cwryxs7i.js";import"./index-Dw4PVXox.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-AyFcZmhC.js";import"./useIsoLayoutEffect-oPjJkccr.js";import"./useRenderElement-C3-wVARa.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BX9w6pgK.js";import"./with-selector-tnsxTcxS.js";import"./FloatingRootStore-CO-ezAg_.js";import"./useOpenChangeComplete-CIZis-_p.js";import"./useAnimationFrame-DSEFFSA4.js";import"./useOnMount-Dxorz7qB.js";import"./useTimeout-BChmvQ44.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-C3AGCTBL.js";import"./store-CrTFbota.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DU5ViY2x.js";import"./useBaseUiId-BDhvD_JV.js";import"./safePolygon-1RJdt3bi.js";import"./useFocus-DKQPRMwK.js";import"./usePopupHandleStore-BjSNhxX6.js";import"./FloatingPortalLite-aCBjGBjr.js";import"./usePositioner-QTRGItTu.js";import"./DirectionContext-ByosEJuG.js";import"./useRender-Cs-Hjgoe.js";import"./index.module-DwgF-EEE.js";import"./search-CLe9Z8cL.js";import"./createLucideIcon-CH0PnAE3.js";import"./input-BS-B1V5r.js";/* empty css                    */import"./Input-ClMtDQba.js";import"./useSetFieldFocused-DwLC1py3.js";import"./useValueChanged-DA8EmtLD.js";/* empty css                     */import"./ToggleGroup-DtgpDv0B.js";import"./useControlled-CYSaRgbl.js";import"./CompositeRoot-CLTl6hDI.js";import"./CompositeList-C_gIorVt.js";import"./useCompositeListItem-B6dsg7A9.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-DXs3YpkN.js";import"./ToolbarRootContext-WOg6MjJL.js";import"./Toggle-BVl6lKH1.js";import"./CompositeItem-D6nMT1ya.js";import"./useCompositeItem-TIXuXTqb.js";const{expect:s,userEvent:p,within:c}=__STORYBOOK_MODULE_TEST__;function b({caption:t}){const e=d.useId();return r.jsx(m,{caption:t,htmlFor:e,children:r.jsx(h,{id:e,placeholder:"Search nutrients"})})}function v({caption:t}){const[e,o]=d.useState(["chart","table"]);return r.jsx(m,{caption:t,children:r.jsxs(g,{"aria-label":"Visible sections",multiple:!0,size:"small",emphasis:"tertiary",value:e,onValueChange:a=>{a.length&&o(a)},children:[r.jsx(u,{value:"chart",children:"Chart"}),r.jsx(u,{value:"table",children:"Table"})]})})}const Ht={title:"Design System Package/FilterField",component:m,tags:["autodocs"],args:{caption:"Search",children:null},argTypes:{children:{control:!1}},parameters:{docs:{description:{component:"Groups one or more related filter controls under a visible caption. The caption names the group. Each control keeps its own accessible name and keyboard behavior."}}},render:({caption:t})=>r.jsx(b,{caption:t})},i={play:async({canvasElement:t})=>{const e=c(t),o=e.getByRole("textbox",{name:"Search"});await p.click(e.getByText("Search",{selector:"label"})),await s(o).toHaveFocus()}},n={args:{caption:"Report sections"},render:({caption:t})=>r.jsx(v,{caption:t}),play:async({canvasElement:t})=>{const e=c(t),o=c(e.getByRole("group",{name:"Report sections"})),a=o.getByRole("button",{name:"Chart"}),l=o.getByRole("button",{name:"Table"});await p.click(a),await s(a).toHaveAttribute("aria-pressed","false"),await p.keyboard("{ArrowRight}{Space}"),await s(l).toHaveFocus(),await s(l).toHaveAttribute("aria-pressed","true")}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
