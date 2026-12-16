import{j as r,r as d}from"./iframe-D1XMXMVg.js";import{F as m}from"./filter-field-BtBGlLlB.js";import{S as h}from"./search-field-BJoUu5IJ.js";import{T as g}from"./toggle-group-DemP2nQ4.js";import{T as u}from"./toggle-Bualurq2.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-DZYb6Slg.js";import"./tooltip-C98DpMoP.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BTRaANBh.js";import"./ReactStore-jRRQ5eer.js";import"./index-DAK15BAv.js";import"./index-Dgx1e_AB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D9EROIDD.js";import"./useIsoLayoutEffect-Dl40CZxV.js";import"./useRenderElement-CzH-KrP4.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BIJpsEso.js";import"./with-selector-DnKtfJPV.js";import"./FloatingRootStore-DLqzrfba.js";import"./useOpenChangeComplete-D_avQWjo.js";import"./useAnimationFrame-R6obB7eH.js";import"./useOnMount-C9eVuHz_.js";import"./useTimeout-COq3hpn1.js";import"./useTransitionStatus-BGY2iiZ7.js";import"./store-wdEjx9Hz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CqCOhiDR.js";import"./useBaseUiId-BDcu4irX.js";import"./safePolygon-CBUAyNpU.js";import"./useFocus-WlOstvRH.js";import"./usePopupHandleStore-CpN6HX14.js";import"./FloatingPortalLite-Dusu2bd0.js";import"./usePositioner-Fs68_IoH.js";import"./DirectionContext-DPIK-gxx.js";import"./useRender-Dg6aJJUH.js";import"./index.module-BPvBfDES.js";import"./search-V5NJhcG4.js";import"./createLucideIcon-C-nU_vCi.js";import"./input-BnHKEwDm.js";/* empty css                    */import"./Input-CI8reYkH.js";import"./useSetFieldFocused-BFqP-FIh.js";import"./useValueChanged-DFdzJ76l.js";/* empty css                     */import"./ToggleGroup-BcdWIF4i.js";import"./useControlled-Cto9HiPD.js";import"./CompositeRoot-_yU2huPB.js";import"./CompositeList-Dht8C_Na.js";import"./useCompositeListItem-C4nRMwV4.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-BeMChHjb.js";import"./ToolbarRootContext-HJMCx8YT.js";import"./Toggle-DibmtJRO.js";import"./CompositeItem-4N_L0XIx.js";import"./useCompositeItem-CkvN7hou.js";const{expect:s,userEvent:p,within:c}=__STORYBOOK_MODULE_TEST__;function b({caption:t}){const e=d.useId();return r.jsx(m,{caption:t,htmlFor:e,children:r.jsx(h,{id:e,placeholder:"Search nutrients"})})}function v({caption:t}){const[e,o]=d.useState(["chart","table"]);return r.jsx(m,{caption:t,children:r.jsxs(g,{"aria-label":"Visible sections",multiple:!0,size:"small",emphasis:"tertiary",value:e,onValueChange:a=>{a.length&&o(a)},children:[r.jsx(u,{value:"chart",children:"Chart"}),r.jsx(u,{value:"table",children:"Table"})]})})}const kt={title:"Design System Package/FilterField",component:m,tags:["autodocs"],args:{caption:"Search",children:null},argTypes:{children:{control:!1}},parameters:{docs:{description:{component:"Groups one or more related filter controls under a visible caption. The caption names the group. Each control keeps its own accessible name and keyboard behavior."}}},render:({caption:t})=>r.jsx(b,{caption:t})},i={play:async({canvasElement:t})=>{const e=c(t),o=e.getByRole("textbox",{name:"Search"});await p.click(e.getByText("Search",{selector:"label"})),await s(o).toHaveFocus()}},n={args:{caption:"Report sections"},render:({caption:t})=>r.jsx(v,{caption:t}),play:async({canvasElement:t})=>{const e=c(t),o=c(e.getByRole("group",{name:"Report sections"})),a=o.getByRole("button",{name:"Chart"}),l=o.getByRole("button",{name:"Table"});await p.click(a),await s(a).toHaveAttribute("aria-pressed","false"),await p.keyboard("{ArrowRight}{Space}"),await s(l).toHaveFocus(),await s(l).toHaveAttribute("aria-pressed","true")}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
