import{j as a,r as d}from"./iframe-DjqVkIGm.js";import{F as l}from"./filter-field-xZ0n6Xrl.js";import{S as h}from"./search-field-DcH-bjKw.js";import{T as g}from"./toggle-group-DHZKpb9r.js";import{T as u}from"./toggle-BjFXpxO2.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-B1oF154B.js";import"./useRender-BscGWCka.js";import"./useRenderElement-U_wjagRk.js";import"./index.module-BewFxUQu.js";import"./search-DeZT55qD.js";import"./createLucideIcon-DKsQdsZT.js";import"./input-2Ix9hJnS.js";/* empty css                    */import"./Input-Dl46ZESX.js";import"./useIsoLayoutEffect-DeabOPtx.js";import"./useTimeout-B4wAF9xm.js";import"./useOnMount-DHidAWzD.js";import"./useSetFieldFocused-CIw19ChY.js";import"./useBaseUiId-B3pu0KQR.js";import"./reason-parts-CRI5ejSJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BQEGzuuh.js";/* empty css                     */import"./ToggleGroup-CTNxr4T3.js";import"./useControlled-B1JMmoOq.js";import"./CompositeRoot-Cas7tgk0.js";import"./CompositeList-Brk_7cdS.js";import"./useCompositeListItem-DeBelgjw.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./useButton-4NjYlnvQ.js";import"./DirectionContext-wrkiSe6i.js";import"./ToolbarRootContext-BBV73ltW.js";import"./Toggle-CHO6PMee.js";import"./CompositeItem-Da5TEp6k.js";import"./useCompositeItem-BuByll4J.js";const{expect:s,userEvent:c,within:p}=__STORYBOOK_MODULE_TEST__;function b({caption:t}){const e=d.useId();return a.jsx(l,{caption:t,htmlFor:e,children:a.jsx(h,{id:e,placeholder:"Search nutrients"})})}function v({caption:t}){const[e,r]=d.useState(["chart","table"]);return a.jsx(l,{caption:t,children:a.jsxs(g,{"aria-label":"Visible sections",multiple:!0,size:"small",emphasis:"tertiary",value:e,onValueChange:o=>{o.length&&r(o)},children:[a.jsx(u,{value:"chart",children:"Chart"}),a.jsx(u,{value:"table",children:"Table"})]})})}const it={title:"Design System Package/FilterField",component:l,tags:["autodocs"],args:{caption:"Search",children:null},argTypes:{children:{control:!1}},parameters:{docs:{description:{component:"Groups one or more related filter controls under a visible caption. The caption names the group. Each control keeps its own accessible name and keyboard behavior."}}},render:({caption:t})=>a.jsx(b,{caption:t})},n={play:async({canvasElement:t})=>{const e=p(t),r=e.getByRole("textbox",{name:"Search"});await c.click(e.getByText("Search",{selector:"label"})),await s(r).toHaveFocus()}},i={args:{caption:"Report sections"},render:({caption:t})=>a.jsx(v,{caption:t}),play:async({canvasElement:t})=>{const e=p(t),r=p(e.getByRole("group",{name:"Report sections"})),o=r.getByRole("button",{name:"Chart"}),m=r.getByRole("button",{name:"Table"});await c.click(o),await s(o).toHaveAttribute("aria-pressed","false"),await c.keyboard("{ArrowRight}{Space}"),await s(m).toHaveFocus(),await s(m).toHaveAttribute("aria-pressed","true")}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
