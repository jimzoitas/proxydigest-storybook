import{j as r,r as u}from"./iframe-DHcDB0YW.js";import{F as l}from"./filter-field-VS7Texfs.js";import{S as g}from"./search-field-CvmQhHNJ.js";import{I as v}from"./input-Cw9Qmick.js";import{T as x}from"./toggle-group-Ctk_vJsL.js";import{T as h}from"./toggle-CIC6INH5.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-aPIfvNeT.js";import"./tooltip-KKTsH3Mt.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-B_4WuIfs.js";import"./ReactStore-Dguh_e7i.js";import"./index-B1RUuqpb.js";import"./index-B82iKqUg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CyKaMdPu.js";import"./useIsoLayoutEffect-BXm1TZes.js";import"./useRenderElement-DOmKKNlb.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D9xBgxJh.js";import"./with-selector-BcMimMEQ.js";import"./FloatingRootStore-BjwuT0jR.js";import"./useOpenChangeComplete-CTUAqlry.js";import"./useAnimationFrame-C13GG-rO.js";import"./useOnMount-q0Dh6xEj.js";import"./useTimeout-2Sep51aK.js";import"./useTransitionStatus-MXwWujfm.js";import"./store-_iBGVssZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DHE9X3Xf.js";import"./useBaseUiId-CYJ716ff.js";import"./safePolygon-CP21T9_l.js";import"./useFocus-B2wLFbtG.js";import"./usePopupHandleStore-CK9vS8iT.js";import"./FloatingPortalLite-Ia80SNuw.js";import"./usePositioner-Dr3xMYiN.js";import"./DirectionContext-BsA0zXUG.js";import"./useRender-BJlFxVMz.js";import"./index.module-8ggDEnM-.js";import"./search-D5UeFvHS.js";import"./createLucideIcon-BasMycqt.js";/* empty css                    */import"./Input-skhbCtUJ.js";import"./useSetFieldFocused-Fs8pf88D.js";import"./useValueChanged-B_pZsCdI.js";import"./toggle-context-BTtBHjHr.js";/* empty css                     */import"./ToggleGroup-CFk_9TST.js";import"./useControlled-6eABcNym.js";import"./CompositeRoot-CwzbecpY.js";import"./CompositeList-vPDhSii-.js";import"./useCompositeListItem-D15fZ_PL.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-DWp3Zw9Y.js";import"./ToolbarRootContext-Dv4ELNbK.js";import"./Toggle-CBiWqyzV.js";import"./CompositeItem-r_QCvr6Q.js";import"./useCompositeItem-BgaZyrOg.js";const{expect:n,userEvent:p,within:m}=__STORYBOOK_MODULE_TEST__;function b({caption:t,required:e}){const a=u.useId();return r.jsx(l,{caption:t,htmlFor:a,required:e,children:r.jsx(v,{id:a,required:e,placeholder:"Spring ingredients"})})}function y({caption:t}){const e=u.useId();return r.jsx(l,{caption:t,htmlFor:e,children:r.jsx(g,{id:e,placeholder:"Search nutrients"})})}function w({caption:t}){const[e,a]=u.useState(["chart","table"]);return r.jsx(l,{caption:t,children:r.jsxs(x,{"aria-label":"Visible sections",multiple:!0,size:"small",emphasis:"tertiary",value:e,onValueChange:o=>{o.length&&a(o)},children:[r.jsx(h,{value:"chart",children:"Chart"}),r.jsx(h,{value:"table",children:"Table"})]})})}const _t={title:"Design System Package/FilterField",component:l,tags:["autodocs"],args:{caption:"Search",children:null},argTypes:{children:{control:!1}},parameters:{docs:{description:{component:"Groups one or more related filter controls under a visible caption. The caption names the group. Each control keeps its own accessible name and keyboard behavior."}}},render:({caption:t})=>r.jsx(y,{caption:t})},i={args:{caption:"Batch name",required:!0},render:({caption:t,required:e})=>r.jsx(b,{caption:t,required:e}),play:async({canvasElement:t,args:e})=>{const a=m(t),o=a.getByRole("textbox",{name:e.caption});await p.click(a.getByText(e.caption,{selector:"label"})),await n(o).toHaveFocus(),await n(o).toBeRequired(),await n(a.getByText("*")).toHaveAttribute("aria-hidden","true")}},s={play:async({canvasElement:t})=>{const e=m(t),a=e.getByRole("textbox",{name:"Search"});await p.click(e.getByText("Search",{selector:"label"})),await n(a).toHaveFocus()}},c={args:{caption:"Report sections"},render:({caption:t})=>r.jsx(w,{caption:t}),play:async({canvasElement:t})=>{const e=m(t),a=m(e.getByRole("group",{name:"Report sections"})),o=a.getByRole("button",{name:"Chart"}),d=a.getByRole("button",{name:"Table"});await p.click(o),await n(o).toHaveAttribute("aria-pressed","false"),await p.keyboard("{ArrowRight}{Space}"),await n(d).toHaveFocus(),await n(d).toHaveAttribute("aria-pressed","true")}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
