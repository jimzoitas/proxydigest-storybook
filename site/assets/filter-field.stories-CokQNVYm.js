import{j as r,r as d}from"./iframe-s0aXOyGa.js";import{F as m}from"./filter-field-Deijcxk2.js";import{S as h}from"./search-field-DnUROGpG.js";import{T as g}from"./toggle-group-C-t9zjPf.js";import{T as u}from"./toggle-3y4YKuzL.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-DZNTqqhw.js";import"./tooltip-c7ZaqMeW.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CyqX8u2a.js";import"./ReactStore-COIWVoUF.js";import"./index-DXvvVb4M.js";import"./index-7AsDh9KP.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-7M7vSnFK.js";import"./useIsoLayoutEffect-D8bKmNwY.js";import"./useRenderElement-eKtv2XOk.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DS9ywOk1.js";import"./with-selector-CJtrlWbp.js";import"./FloatingRootStore-C9HqdBWg.js";import"./useOpenChangeComplete-_KfR50d9.js";import"./useAnimationFrame-2YZ3o4py.js";import"./useOnMount-FUZjrhRB.js";import"./useTimeout-CMWV3kfb.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cq59CUAE.js";import"./store-1DBvrw29.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-xkGhhc4t.js";import"./useBaseUiId-cydhWesF.js";import"./safePolygon-_EdP64VE.js";import"./useFocus-eKrrJ1xd.js";import"./usePopupHandleStore-CSbYezSx.js";import"./FloatingPortalLite-CC0-bAS1.js";import"./usePositioner-yIYLBoX3.js";import"./DirectionContext-Cds2vXuv.js";import"./useRender-BGf7BM8w.js";import"./index.module-D1fft6Qe.js";import"./search-BB8v-Z4B.js";import"./createLucideIcon-CNdy6lwZ.js";import"./input-V8dkOD1Q.js";/* empty css                    */import"./Input-LVN9zhZR.js";import"./useSetFieldFocused-cp78KfDI.js";import"./useValueChanged-C0C-CI90.js";/* empty css                     */import"./ToggleGroup-D9nPic-P.js";import"./useControlled-Cq0C4lvv.js";import"./CompositeRoot-Cat3ugpq.js";import"./CompositeList-MNlTAJnD.js";import"./useCompositeListItem-CRbieUFt.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-X21k1q-e.js";import"./ToolbarRootContext-D92puhkf.js";import"./Toggle-BgTWgwe_.js";import"./CompositeItem-9KpzOc0a.js";import"./useCompositeItem-C0D9ga51.js";const{expect:s,userEvent:p,within:c}=__STORYBOOK_MODULE_TEST__;function b({caption:t}){const e=d.useId();return r.jsx(m,{caption:t,htmlFor:e,children:r.jsx(h,{id:e,placeholder:"Search nutrients"})})}function v({caption:t}){const[e,o]=d.useState(["chart","table"]);return r.jsx(m,{caption:t,children:r.jsxs(g,{"aria-label":"Visible sections",multiple:!0,size:"small",emphasis:"tertiary",value:e,onValueChange:a=>{a.length&&o(a)},children:[r.jsx(u,{value:"chart",children:"Chart"}),r.jsx(u,{value:"table",children:"Table"})]})})}const Ht={title:"Design System Package/FilterField",component:m,tags:["autodocs"],args:{caption:"Search",children:null},argTypes:{children:{control:!1}},parameters:{docs:{description:{component:"Groups one or more related filter controls under a visible caption. The caption names the group. Each control keeps its own accessible name and keyboard behavior."}}},render:({caption:t})=>r.jsx(b,{caption:t})},i={play:async({canvasElement:t})=>{const e=c(t),o=e.getByRole("textbox",{name:"Search"});await p.click(e.getByText("Search",{selector:"label"})),await s(o).toHaveFocus()}},n={args:{caption:"Report sections"},render:({caption:t})=>r.jsx(v,{caption:t}),play:async({canvasElement:t})=>{const e=c(t),o=c(e.getByRole("group",{name:"Report sections"})),a=o.getByRole("button",{name:"Chart"}),l=o.getByRole("button",{name:"Table"});await p.click(a),await s(a).toHaveAttribute("aria-pressed","false"),await p.keyboard("{ArrowRight}{Space}"),await s(l).toHaveFocus(),await s(l).toHaveAttribute("aria-pressed","true")}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
