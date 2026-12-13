import{j as a,r as d}from"./iframe-DSBlVsdd.js";import{F as l}from"./filter-field-2C4_kfLF.js";import{S as h}from"./search-field-CKzsyYYm.js";import{T as g}from"./toggle-group-Bye7PJ4h.js";import{T as u}from"./toggle-BrqjN7W2.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-CuV0N1CP.js";import"./useRender-C8VoL5ca.js";import"./useRenderElement-DaemTGC-.js";import"./index.module-ChKbLb3J.js";import"./search-G1O3sK6a.js";import"./createLucideIcon-3LlaHaDx.js";import"./input--OamBYOM.js";/* empty css                    */import"./Input-pNaYToeG.js";import"./useIsoLayoutEffect-N2O5Q6ma.js";import"./useTimeout-EDNHkg4E.js";import"./useOnMount-DjVxe8j-.js";import"./useSetFieldFocused-j6pDf1xK.js";import"./useBaseUiId-BKOXeksE.js";import"./reason-parts-PRaFrkBu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C1bOaABk.js";/* empty css                     */import"./ToggleGroup-DVChZOk4.js";import"./useControlled-B0h35ySc.js";import"./CompositeRoot-DaNbFSE4.js";import"./CompositeList-CVEkbdgU.js";import"./useCompositeListItem-CQZeX4UR.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./useButton-bywwXgLg.js";import"./DirectionContext-FvMcCCQW.js";import"./ToolbarRootContext-BFnezDBT.js";import"./Toggle-CJns3l2Y.js";import"./CompositeItem-BA28XnXt.js";import"./useCompositeItem-Chp16kmx.js";const{expect:s,userEvent:c,within:p}=__STORYBOOK_MODULE_TEST__;function b({caption:t}){const e=d.useId();return a.jsx(l,{caption:t,htmlFor:e,children:a.jsx(h,{id:e,placeholder:"Search nutrients"})})}function v({caption:t}){const[e,r]=d.useState(["chart","table"]);return a.jsx(l,{caption:t,children:a.jsxs(g,{"aria-label":"Visible sections",multiple:!0,size:"small",emphasis:"tertiary",value:e,onValueChange:o=>{o.length&&r(o)},children:[a.jsx(u,{value:"chart",children:"Chart"}),a.jsx(u,{value:"table",children:"Table"})]})})}const it={title:"Design System Package/FilterField",component:l,tags:["autodocs"],args:{caption:"Search",children:null},argTypes:{children:{control:!1}},parameters:{docs:{description:{component:"Groups one or more related filter controls under a visible caption. The caption names the group. Each control keeps its own accessible name and keyboard behavior."}}},render:({caption:t})=>a.jsx(b,{caption:t})},n={play:async({canvasElement:t})=>{const e=p(t),r=e.getByRole("textbox",{name:"Search"});await c.click(e.getByText("Search",{selector:"label"})),await s(r).toHaveFocus()}},i={args:{caption:"Report sections"},render:({caption:t})=>a.jsx(v,{caption:t}),play:async({canvasElement:t})=>{const e=p(t),r=p(e.getByRole("group",{name:"Report sections"})),o=r.getByRole("button",{name:"Chart"}),m=r.getByRole("button",{name:"Table"});await c.click(o),await s(o).toHaveAttribute("aria-pressed","false"),await c.keyboard("{ArrowRight}{Space}"),await s(m).toHaveFocus(),await s(m).toHaveAttribute("aria-pressed","true")}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};const st=["Search","RelatedControls"];export{i as RelatedControls,n as Search,st as __namedExportsOrder,it as default};
