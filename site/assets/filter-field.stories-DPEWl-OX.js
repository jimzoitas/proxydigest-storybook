import{j as r,r as d}from"./iframe-8giiUca0.js";import{F as m}from"./filter-field-CID3xKGB.js";import{S as h}from"./search-field-bVr0axsO.js";import{T as g}from"./toggle-group-D5Paxfi5.js";import{T as u}from"./toggle-CfGUgLsu.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-DhFBcPd4.js";import"./tooltip-BALOlr7L.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-Dsee6Lul.js";import"./ReactStore-D_jgBNT6.js";import"./index-BfjHTeGT.js";import"./index-DYdBnIKW.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DwrMxe_0.js";import"./useIsoLayoutEffect-CNHB_QkI.js";import"./useRenderElement-D871uJlz.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-g1UMCjhE.js";import"./with-selector-DyKZ7KoU.js";import"./FloatingRootStore-C_THYSha.js";import"./useOpenChangeComplete-Sb7yyW82.js";import"./useAnimationFrame-BN2mE4s4.js";import"./useOnMount-f8jPDTbI.js";import"./useTimeout-CiOKA0Ow.js";import"./useTransitionStatus-D-9MVNkT.js";import"./store-CQQCkQ3M.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Bh5pCAVJ.js";import"./useBaseUiId-DEDWg-gg.js";import"./safePolygon-BMko0zK9.js";import"./useFocus-DFQsOQV6.js";import"./usePopupHandleStore-DN6nhIYI.js";import"./FloatingPortalLite-CClgXSJp.js";import"./usePositioner-DeEWtE75.js";import"./DirectionContext-CTx26Nb_.js";import"./useRender-7qcEVVOd.js";import"./index.module-XSVAeBSf.js";import"./search-BgVQWeJW.js";import"./createLucideIcon-DLX_PaVS.js";import"./input-DVQoUWaf.js";/* empty css                    */import"./Input-DJ08VEr1.js";import"./useSetFieldFocused-BBk-Elnk.js";import"./useValueChanged-B_kPolvw.js";/* empty css                     */import"./ToggleGroup-nZgiPKj9.js";import"./useControlled-CtGa3i2K.js";import"./CompositeRoot-oD-XcoZp.js";import"./CompositeList-C2hBMqaR.js";import"./useCompositeListItem-DPiI0iq-.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-Dltlc5pp.js";import"./ToolbarRootContext-DN3yprNd.js";import"./Toggle-CQ1zWp-c.js";import"./CompositeItem-B_8F5kQJ.js";import"./useCompositeItem-H6AzSSrN.js";const{expect:s,userEvent:p,within:c}=__STORYBOOK_MODULE_TEST__;function b({caption:t}){const e=d.useId();return r.jsx(m,{caption:t,htmlFor:e,children:r.jsx(h,{id:e,placeholder:"Search nutrients"})})}function v({caption:t}){const[e,o]=d.useState(["chart","table"]);return r.jsx(m,{caption:t,children:r.jsxs(g,{"aria-label":"Visible sections",multiple:!0,size:"small",emphasis:"tertiary",value:e,onValueChange:a=>{a.length&&o(a)},children:[r.jsx(u,{value:"chart",children:"Chart"}),r.jsx(u,{value:"table",children:"Table"})]})})}const kt={title:"Design System Package/FilterField",component:m,tags:["autodocs"],args:{caption:"Search",children:null},argTypes:{children:{control:!1}},parameters:{docs:{description:{component:"Groups one or more related filter controls under a visible caption. The caption names the group. Each control keeps its own accessible name and keyboard behavior."}}},render:({caption:t})=>r.jsx(b,{caption:t})},i={play:async({canvasElement:t})=>{const e=c(t),o=e.getByRole("textbox",{name:"Search"});await p.click(e.getByText("Search",{selector:"label"})),await s(o).toHaveFocus()}},n={args:{caption:"Report sections"},render:({caption:t})=>r.jsx(v,{caption:t}),play:async({canvasElement:t})=>{const e=c(t),o=c(e.getByRole("group",{name:"Report sections"})),a=o.getByRole("button",{name:"Chart"}),l=o.getByRole("button",{name:"Table"});await p.click(a),await s(a).toHaveAttribute("aria-pressed","false"),await p.keyboard("{ArrowRight}{Space}"),await s(l).toHaveFocus(),await s(l).toHaveAttribute("aria-pressed","true")}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
