import{j as r,r as d}from"./iframe-CePv-lBW.js";import{F as m}from"./filter-field-CzCTEjMO.js";import{S as h}from"./search-field-DcPIKTFo.js";import{T as g}from"./toggle-group-7gQE_pFo.js";import{T as u}from"./toggle-CYy3uuh_.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-CTOA1-7S.js";import"./tooltip-BcKrDLnG.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BeFLOjhj.js";import"./ReactStore-_IAzJR7R.js";import"./index-CRbCcA_c.js";import"./index-Cek0URo6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bw5MM_FC.js";import"./useIsoLayoutEffect-CUC3MhZW.js";import"./useRenderElement-CMBnKgDV.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Do5DmRqN.js";import"./with-selector-DLFMtdh2.js";import"./FloatingRootStore-BWfvgMIL.js";import"./useOpenChangeComplete-DXzu0P9L.js";import"./useAnimationFrame-CN-Wwo8Y.js";import"./useOnMount-CWOdLxsK.js";import"./useTimeout-DPofB2XJ.js";import"./useTransitionStatus-4LO6T39z.js";import"./store-Bp7sAq7b.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-MDqLawUC.js";import"./useBaseUiId-CADWuBAL.js";import"./safePolygon-BJMij-EF.js";import"./useFocus-BP7niCQN.js";import"./usePopupHandleStore-XoHhHvAM.js";import"./FloatingPortalLite-BIF49pNo.js";import"./usePositioner-BLHsC2T-.js";import"./DirectionContext-iQf1EVj6.js";import"./useRender-iarS9i92.js";import"./index.module-nmrj3G_X.js";import"./search-DNXxOdBY.js";import"./createLucideIcon-DiXqwjyw.js";import"./input-MHea74j_.js";/* empty css                    */import"./Input-BGmfcndh.js";import"./useSetFieldFocused-BzEkQ8LV.js";import"./useValueChanged-H0fOaYiV.js";import"./toggle-context-Cno4sxCo.js";/* empty css                     */import"./ToggleGroup-CcVtR8Oc.js";import"./useControlled-DOntP4aX.js";import"./CompositeRoot-DdvJWxVQ.js";import"./CompositeList-D0xMZE7u.js";import"./useCompositeListItem-B_g9J-wp.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-D8Q-0Sn6.js";import"./ToolbarRootContext-DGtrrClq.js";import"./Toggle-zebdMtRV.js";import"./CompositeItem-DOMphVE4.js";import"./useCompositeItem-RqZGW3jx.js";const{expect:s,userEvent:p,within:c}=__STORYBOOK_MODULE_TEST__;function b({caption:t}){const e=d.useId();return r.jsx(m,{caption:t,htmlFor:e,children:r.jsx(h,{id:e,placeholder:"Search nutrients"})})}function v({caption:t}){const[e,o]=d.useState(["chart","table"]);return r.jsx(m,{caption:t,children:r.jsxs(g,{"aria-label":"Visible sections",multiple:!0,size:"small",emphasis:"tertiary",value:e,onValueChange:a=>{a.length&&o(a)},children:[r.jsx(u,{value:"chart",children:"Chart"}),r.jsx(u,{value:"table",children:"Table"})]})})}const Ht={title:"Design System Package/FilterField",component:m,tags:["autodocs"],args:{caption:"Search",children:null},argTypes:{children:{control:!1}},parameters:{docs:{description:{component:"Groups one or more related filter controls under a visible caption. The caption names the group. Each control keeps its own accessible name and keyboard behavior."}}},render:({caption:t})=>r.jsx(b,{caption:t})},i={play:async({canvasElement:t})=>{const e=c(t),o=e.getByRole("textbox",{name:"Search"});await p.click(e.getByText("Search",{selector:"label"})),await s(o).toHaveFocus()}},n={args:{caption:"Report sections"},render:({caption:t})=>r.jsx(v,{caption:t}),play:async({canvasElement:t})=>{const e=c(t),o=c(e.getByRole("group",{name:"Report sections"})),a=o.getByRole("button",{name:"Chart"}),l=o.getByRole("button",{name:"Table"});await p.click(a),await s(a).toHaveAttribute("aria-pressed","false"),await p.keyboard("{ArrowRight}{Space}"),await s(l).toHaveFocus(),await s(l).toHaveAttribute("aria-pressed","true")}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
