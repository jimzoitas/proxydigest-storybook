import{j as r,r as d}from"./iframe-D8S5MNdX.js";import{F as m}from"./filter-field-BHBflajf.js";import{S as h}from"./search-field-n9EWZ9pw.js";import{T as g}from"./toggle-group-BKKCgzir.js";import{T as u}from"./toggle-BjiAkSHT.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-BVSQiJMg.js";import"./tooltip-TRN6Zr5A.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-gV9zAD1Y.js";import"./ReactStore-khkqT1_0.js";import"./index-Dlpd8YPf.js";import"./index-C_FVbYJJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts--gFok32Y.js";import"./useIsoLayoutEffect-RMdjXVwl.js";import"./useRenderElement-COzqWbNh.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Cufv4lSD.js";import"./with-selector-COhsLUIH.js";import"./FloatingRootStore-DhPh9M3j.js";import"./useOpenChangeComplete-BzubxjV0.js";import"./useAnimationFrame-BnvT0hf7.js";import"./useOnMount-CT5XZGJl.js";import"./useTimeout-DlcYvJKd.js";import"./useTransitionStatus-C27r3pOF.js";import"./store-ZeiAhOKC.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CiANEltO.js";import"./useBaseUiId-ClZODKae.js";import"./safePolygon-DTFqDnNE.js";import"./useFocus-Dy4LHD6z.js";import"./usePopupHandleStore-DgSMiFui.js";import"./FloatingPortalLite-Bqq6kgSr.js";import"./usePositioner-BRiQex0C.js";import"./DirectionContext-Cqj0TBgg.js";import"./useRender-X-hlYvqE.js";import"./index.module-D0q-LssH.js";import"./search-5-ECjMmF.js";import"./createLucideIcon-oeGwHsPO.js";import"./input-CRTl1Zg8.js";/* empty css                    */import"./Input-DtsmlS6t.js";import"./useSetFieldFocused-B97VHa9N.js";import"./useValueChanged-BEnagsRd.js";/* empty css                     */import"./ToggleGroup-B7Kei7YG.js";import"./useControlled-DhXX2jOB.js";import"./CompositeRoot-d8mOe3wJ.js";import"./CompositeList-Bj2ds5jv.js";import"./useCompositeListItem-CeoZbpVz.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-7e9uAYrm.js";import"./ToolbarRootContext-C_FxD68v.js";import"./Toggle-B5hQAK_c.js";import"./CompositeItem-Dhd1J9kX.js";import"./useCompositeItem-CP6JJ-qY.js";const{expect:s,userEvent:p,within:c}=__STORYBOOK_MODULE_TEST__;function b({caption:t}){const e=d.useId();return r.jsx(m,{caption:t,htmlFor:e,children:r.jsx(h,{id:e,placeholder:"Search nutrients"})})}function v({caption:t}){const[e,o]=d.useState(["chart","table"]);return r.jsx(m,{caption:t,children:r.jsxs(g,{"aria-label":"Visible sections",multiple:!0,size:"small",emphasis:"tertiary",value:e,onValueChange:a=>{a.length&&o(a)},children:[r.jsx(u,{value:"chart",children:"Chart"}),r.jsx(u,{value:"table",children:"Table"})]})})}const kt={title:"Design System Package/FilterField",component:m,tags:["autodocs"],args:{caption:"Search",children:null},argTypes:{children:{control:!1}},parameters:{docs:{description:{component:"Groups one or more related filter controls under a visible caption. The caption names the group. Each control keeps its own accessible name and keyboard behavior."}}},render:({caption:t})=>r.jsx(b,{caption:t})},i={play:async({canvasElement:t})=>{const e=c(t),o=e.getByRole("textbox",{name:"Search"});await p.click(e.getByText("Search",{selector:"label"})),await s(o).toHaveFocus()}},n={args:{caption:"Report sections"},render:({caption:t})=>r.jsx(v,{caption:t}),play:async({canvasElement:t})=>{const e=c(t),o=c(e.getByRole("group",{name:"Report sections"})),a=o.getByRole("button",{name:"Chart"}),l=o.getByRole("button",{name:"Table"});await p.click(a),await s(a).toHaveAttribute("aria-pressed","false"),await p.keyboard("{ArrowRight}{Space}"),await s(l).toHaveFocus(),await s(l).toHaveAttribute("aria-pressed","true")}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
