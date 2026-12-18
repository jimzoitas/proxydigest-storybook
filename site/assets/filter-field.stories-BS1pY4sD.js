import{j as r,r as u}from"./iframe-BpFKmz7z.js";import{F as l}from"./filter-field-C3C3Gs-z.js";import{S as g}from"./search-field-BzvfKOhK.js";import{I as v}from"./input-BNnyxHud.js";import{T as x}from"./toggle-group-DoszkQk6.js";import{T as h}from"./toggle-4nyhIlSB.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-JS-kW3S5.js";import"./tooltip-cU3klvUa.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BxkHMMTL.js";import"./ReactStore-CA8wQtHp.js";import"./index-BjaLWxHi.js";import"./index-B71ZDfNh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BymtMScj.js";import"./useIsoLayoutEffect-wePfY-jZ.js";import"./useRenderElement-BMpKdsTn.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DloStiAj.js";import"./with-selector-DasNG362.js";import"./FloatingRootStore-DSNKSLWH.js";import"./useOpenChangeComplete-ecK3Hvtz.js";import"./useAnimationFrame-CvOhL4WE.js";import"./useOnMount-Mi5DRSMw.js";import"./useTimeout-Ck53_DJh.js";import"./useTransitionStatus-BbSL-QeV.js";import"./store-D2ezIuTN.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DYOmnyV6.js";import"./useBaseUiId-CBfEQRG-.js";import"./safePolygon-CBbHuj_k.js";import"./useFocus-Dq9-Qws7.js";import"./usePopupHandleStore-DIryhsKI.js";import"./FloatingPortalLite-ChGnuEs4.js";import"./usePositioner-B7i3hDJU.js";import"./DirectionContext-DSKI1vgP.js";import"./useRender-Bjrjcuyc.js";import"./index.module-ByhAcKCE.js";import"./search-Bm2KxJZv.js";import"./createLucideIcon-BDbBdcHb.js";/* empty css                    */import"./Input-5I4eeKn2.js";import"./useSetFieldFocused-aPyELQ3q.js";import"./useValueChanged-xSxq7zk2.js";import"./toggle-context-DYOgW5_N.js";/* empty css                     */import"./ToggleGroup-C1jSSqZg.js";import"./useControlled-CCrBeDcV.js";import"./CompositeRoot-yg3xGbQS.js";import"./CompositeList-gARvITnx.js";import"./useCompositeListItem-Dj5Bg2Uo.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-WPJiEmu4.js";import"./ToolbarRootContext-Dx5gX3Uu.js";import"./Toggle-ChffsPHT.js";import"./CompositeItem-BW0ORl64.js";import"./useCompositeItem-B5muK9i_.js";const{expect:n,userEvent:p,within:m}=__STORYBOOK_MODULE_TEST__;function b({caption:t,required:e}){const a=u.useId();return r.jsx(l,{caption:t,htmlFor:a,required:e,children:r.jsx(v,{id:a,required:e,placeholder:"Spring ingredients"})})}function y({caption:t}){const e=u.useId();return r.jsx(l,{caption:t,htmlFor:e,children:r.jsx(g,{id:e,placeholder:"Search nutrients"})})}function w({caption:t}){const[e,a]=u.useState(["chart","table"]);return r.jsx(l,{caption:t,children:r.jsxs(x,{"aria-label":"Visible sections",multiple:!0,size:"small",emphasis:"tertiary",value:e,onValueChange:o=>{o.length&&a(o)},children:[r.jsx(h,{value:"chart",children:"Chart"}),r.jsx(h,{value:"table",children:"Table"})]})})}const _t={title:"Design System Package/FilterField",component:l,tags:["autodocs"],args:{caption:"Search",children:null},argTypes:{children:{control:!1}},parameters:{docs:{description:{component:"Groups one or more related filter controls under a visible caption. The caption names the group. Each control keeps its own accessible name and keyboard behavior."}}},render:({caption:t})=>r.jsx(y,{caption:t})},i={args:{caption:"Batch name",required:!0},render:({caption:t,required:e})=>r.jsx(b,{caption:t,required:e}),play:async({canvasElement:t,args:e})=>{const a=m(t),o=a.getByRole("textbox",{name:e.caption});await p.click(a.getByText(e.caption,{selector:"label"})),await n(o).toHaveFocus(),await n(o).toBeRequired(),await n(a.getByText("*")).toHaveAttribute("aria-hidden","true")}},s={play:async({canvasElement:t})=>{const e=m(t),a=e.getByRole("textbox",{name:"Search"});await p.click(e.getByText("Search",{selector:"label"})),await n(a).toHaveFocus()}},c={args:{caption:"Report sections"},render:({caption:t})=>r.jsx(w,{caption:t}),play:async({canvasElement:t})=>{const e=m(t),a=m(e.getByRole("group",{name:"Report sections"})),o=a.getByRole("button",{name:"Chart"}),d=a.getByRole("button",{name:"Table"});await p.click(o),await n(o).toHaveAttribute("aria-pressed","false"),await p.keyboard("{ArrowRight}{Space}"),await n(d).toHaveFocus(),await n(d).toHaveAttribute("aria-pressed","true")}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
