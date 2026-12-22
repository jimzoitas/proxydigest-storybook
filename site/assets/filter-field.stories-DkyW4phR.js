import{j as r,r as u}from"./iframe-BuBpzDvS.js";import{F as l}from"./filter-field-BfBk8VLu.js";import{S as g}from"./search-field-Cbj7vju_.js";import{I as v}from"./input-ZtduHhS7.js";import{T as x}from"./toggle-group-CbIrv5Q5.js";import{T as h}from"./toggle-jBSH3Fep.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-CM1n8Ccr.js";import"./tooltip-B4OoRL7m.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BSI4x0Q3.js";import"./ReactStore-N_lIcZ-s.js";import"./index-D0K21GVz.js";import"./index-CTfe6G0m.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D_7mQDEo.js";import"./useIsoLayoutEffect-DXPn9dMp.js";import"./useRenderElement-C2WvAVnQ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Chd-2thY.js";import"./with-selector-BR3WmcgA.js";import"./FloatingRootStore-C9FBYVkv.js";import"./useOpenChangeComplete-FDHkp7QX.js";import"./useAnimationFrame-LQxPm92K.js";import"./useOnMount-DKZVvW9H.js";import"./useTimeout-AcloYaQt.js";import"./useTransitionStatus-KCRSJOyL.js";import"./store-DVP3lozj.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-D_JVqE7y.js";import"./useBaseUiId-Dimhuu4E.js";import"./safePolygon-n2u5Js8_.js";import"./useFocus-CFEu7HIJ.js";import"./usePopupHandleStore-C4Kdi5-w.js";import"./FloatingPortalLite-DPinHuTs.js";import"./usePositioner-CM3p_3WY.js";import"./DirectionContext-DU6JF2QK.js";import"./useRender-Q6eYJPtB.js";import"./index.module-PAfGhnsG.js";import"./search-CBzZVZIc.js";import"./createLucideIcon-BZ7_jfIq.js";/* empty css                    */import"./Input-ON56_uu5.js";import"./useSetFieldFocused-Bz4tzsm3.js";import"./useValueChanged-BbuOe7Cs.js";import"./toggle-context-BdvyVL8N.js";/* empty css                     */import"./ToggleGroup-BBit6ygi.js";import"./useControlled-C2tl1n--.js";import"./CompositeRoot-BYOqNGKs.js";import"./CompositeList-DinW2GWJ.js";import"./useCompositeListItem-CR6hG0ea.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-u-_sfZP0.js";import"./ToolbarRootContext-DPERS-JZ.js";import"./Toggle-BgRz2b98.js";import"./CompositeItem-bwOAJCO-.js";import"./useCompositeItem-BiHkAUAp.js";const{expect:n,userEvent:p,within:m}=__STORYBOOK_MODULE_TEST__;function b({caption:t,required:e}){const a=u.useId();return r.jsx(l,{caption:t,htmlFor:a,required:e,children:r.jsx(v,{id:a,required:e,placeholder:"Spring ingredients"})})}function y({caption:t}){const e=u.useId();return r.jsx(l,{caption:t,htmlFor:e,children:r.jsx(g,{id:e,placeholder:"Search nutrients"})})}function w({caption:t}){const[e,a]=u.useState(["chart","table"]);return r.jsx(l,{caption:t,children:r.jsxs(x,{"aria-label":"Visible sections",multiple:!0,size:"small",emphasis:"tertiary",value:e,onValueChange:o=>{o.length&&a(o)},children:[r.jsx(h,{value:"chart",children:"Chart"}),r.jsx(h,{value:"table",children:"Table"})]})})}const _t={title:"Design System Package/FilterField",component:l,tags:["autodocs"],args:{caption:"Search",children:null},argTypes:{children:{control:!1}},parameters:{docs:{description:{component:"Groups one or more related filter controls under a visible caption. The caption names the group. Each control keeps its own accessible name and keyboard behavior."}}},render:({caption:t})=>r.jsx(y,{caption:t})},i={args:{caption:"Batch name",required:!0},render:({caption:t,required:e})=>r.jsx(b,{caption:t,required:e}),play:async({canvasElement:t,args:e})=>{const a=m(t),o=a.getByRole("textbox",{name:e.caption});await p.click(a.getByText(e.caption,{selector:"label"})),await n(o).toHaveFocus(),await n(o).toBeRequired(),await n(a.getByText("*")).toHaveAttribute("aria-hidden","true")}},s={play:async({canvasElement:t})=>{const e=m(t),a=e.getByRole("textbox",{name:"Search"});await p.click(e.getByText("Search",{selector:"label"})),await n(a).toHaveFocus()}},c={args:{caption:"Report sections"},render:({caption:t})=>r.jsx(w,{caption:t}),play:async({canvasElement:t})=>{const e=m(t),a=m(e.getByRole("group",{name:"Report sections"})),o=a.getByRole("button",{name:"Chart"}),d=a.getByRole("button",{name:"Table"});await p.click(o),await n(o).toHaveAttribute("aria-pressed","false"),await p.keyboard("{ArrowRight}{Space}"),await n(d).toHaveFocus(),await n(d).toHaveAttribute("aria-pressed","true")}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
