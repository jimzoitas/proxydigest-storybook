import{j as r,r as u}from"./iframe-BoFvwZ_z.js";import{F as l}from"./filter-field-DI52QxVr.js";import{S as g}from"./search-field-C9A4VpfE.js";import{I as v}from"./input--2S665nw.js";import{T as x}from"./toggle-group-CdfY1dAA.js";import{T as h}from"./toggle-DfsmkCR9.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-BLCLC883.js";import"./tooltip-CLPXte0x.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-27rC1S3r.js";import"./ReactStore-DKArfAZy.js";import"./index-qocHUfK2.js";import"./index-C2Vl5HY8.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BrnBRUwd.js";import"./useIsoLayoutEffect-D9PLWPfG.js";import"./useRenderElement-BlTF8QMs.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CgJka2z7.js";import"./with-selector-DjCCC1Jc.js";import"./FloatingRootStore-BGnDm86T.js";import"./useOpenChangeComplete-JHrhsJtC.js";import"./useAnimationFrame-S666-2mt.js";import"./useOnMount-Yhc9111a.js";import"./useTimeout-CgmL7EOZ.js";import"./useTransitionStatus-p027k2SE.js";import"./store-BSZ0lvNb.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CX3BV7-N.js";import"./useBaseUiId-Ban0aTrJ.js";import"./safePolygon-CGEchP5e.js";import"./useFocus-B28qOwEh.js";import"./usePopupHandleStore-DGOw_r75.js";import"./FloatingPortalLite-DyhN4Td3.js";import"./usePositioner-Cd59otKf.js";import"./DirectionContext-BF8gwR1H.js";import"./useRender-DTv5buBI.js";import"./index.module-CtmJGFqt.js";import"./search-IpEnPoKQ.js";import"./createLucideIcon-w4K3RC7v.js";/* empty css                    */import"./Input-D1s83s1c.js";import"./useSetFieldFocused-BcB8nATV.js";import"./useValueChanged-DA2Ri49U.js";import"./toggle-context-BCrc_AJ6.js";/* empty css                     */import"./ToggleGroup-Chp7_aDb.js";import"./useControlled-BMcCD8Hy.js";import"./CompositeRoot-yU8xrg5o.js";import"./CompositeList-DQPfbZ5x.js";import"./useCompositeListItem-DgMAAj7P.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-BIpOFsOv.js";import"./ToolbarRootContext-BLLYRHFw.js";import"./Toggle-C8rlnwiG.js";import"./CompositeItem-BlZIo6q3.js";import"./useCompositeItem-D55K-nBe.js";const{expect:n,userEvent:p,within:m}=__STORYBOOK_MODULE_TEST__;function b({caption:t,required:e}){const a=u.useId();return r.jsx(l,{caption:t,htmlFor:a,required:e,children:r.jsx(v,{id:a,required:e,placeholder:"Spring ingredients"})})}function y({caption:t}){const e=u.useId();return r.jsx(l,{caption:t,htmlFor:e,children:r.jsx(g,{id:e,placeholder:"Search nutrients"})})}function w({caption:t}){const[e,a]=u.useState(["chart","table"]);return r.jsx(l,{caption:t,children:r.jsxs(x,{"aria-label":"Visible sections",multiple:!0,size:"small",emphasis:"tertiary",value:e,onValueChange:o=>{o.length&&a(o)},children:[r.jsx(h,{value:"chart",children:"Chart"}),r.jsx(h,{value:"table",children:"Table"})]})})}const _t={title:"Design System Package/FilterField",component:l,tags:["autodocs"],args:{caption:"Search",children:null},argTypes:{children:{control:!1}},parameters:{docs:{description:{component:"Groups one or more related filter controls under a visible caption. The caption names the group. Each control keeps its own accessible name and keyboard behavior."}}},render:({caption:t})=>r.jsx(y,{caption:t})},i={args:{caption:"Batch name",required:!0},render:({caption:t,required:e})=>r.jsx(b,{caption:t,required:e}),play:async({canvasElement:t,args:e})=>{const a=m(t),o=a.getByRole("textbox",{name:e.caption});await p.click(a.getByText(e.caption,{selector:"label"})),await n(o).toHaveFocus(),await n(o).toBeRequired(),await n(a.getByText("*")).toHaveAttribute("aria-hidden","true")}},s={play:async({canvasElement:t})=>{const e=m(t),a=e.getByRole("textbox",{name:"Search"});await p.click(e.getByText("Search",{selector:"label"})),await n(a).toHaveFocus()}},c={args:{caption:"Report sections"},render:({caption:t})=>r.jsx(w,{caption:t}),play:async({canvasElement:t})=>{const e=m(t),a=m(e.getByRole("group",{name:"Report sections"})),o=a.getByRole("button",{name:"Chart"}),d=a.getByRole("button",{name:"Table"});await p.click(o),await n(o).toHaveAttribute("aria-pressed","false"),await p.keyboard("{ArrowRight}{Space}"),await n(d).toHaveFocus(),await n(d).toHaveAttribute("aria-pressed","true")}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
