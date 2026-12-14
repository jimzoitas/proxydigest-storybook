import{j as a,r as d}from"./iframe-i6MhiFmr.js";import{F as l}from"./filter-field-FLO2emuA.js";import{S as h}from"./search-field-UZGhv-TW.js";import{T as g}from"./toggle-group-CHP99ETr.js";import{T as u}from"./toggle-DGzuzOm-.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-5nCAQwHW.js";import"./useRender-CryY0McL.js";import"./useRenderElement-DEUxJ01l.js";import"./index.module-BoZIzYjn.js";import"./search-H9DJvZSx.js";import"./createLucideIcon-B0jLMITO.js";import"./input-DVP1iuD4.js";/* empty css                    */import"./Input-CT_D6bN8.js";import"./useIsoLayoutEffect-qt-2j0HM.js";import"./useTimeout-COJ1QIy3.js";import"./useOnMount-B3WsoRBk.js";import"./useSetFieldFocused-C_pAfgA5.js";import"./useBaseUiId-CQxdFwWv.js";import"./reason-parts-SzwBIZPd.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C9B2t9SU.js";/* empty css                     */import"./ToggleGroup-DmfvxcEp.js";import"./useControlled-DS_YlGlY.js";import"./CompositeRoot-Cf2xoPZ3.js";import"./CompositeList-DetBHp-D.js";import"./useCompositeListItem-D3F5zxWy.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./useButton-I8cm330z.js";import"./DirectionContext-DA4HGf3-.js";import"./ToolbarRootContext-Citmf9SN.js";import"./Toggle-DXZjZgjE.js";import"./CompositeItem-B-idoFjj.js";import"./useCompositeItem-C63ECogV.js";const{expect:s,userEvent:c,within:p}=__STORYBOOK_MODULE_TEST__;function b({caption:t}){const e=d.useId();return a.jsx(l,{caption:t,htmlFor:e,children:a.jsx(h,{id:e,placeholder:"Search nutrients"})})}function v({caption:t}){const[e,r]=d.useState(["chart","table"]);return a.jsx(l,{caption:t,children:a.jsxs(g,{"aria-label":"Visible sections",multiple:!0,size:"small",emphasis:"tertiary",value:e,onValueChange:o=>{o.length&&r(o)},children:[a.jsx(u,{value:"chart",children:"Chart"}),a.jsx(u,{value:"table",children:"Table"})]})})}const it={title:"Design System Package/FilterField",component:l,tags:["autodocs"],args:{caption:"Search",children:null},argTypes:{children:{control:!1}},parameters:{docs:{description:{component:"Groups one or more related filter controls under a visible caption. The caption names the group. Each control keeps its own accessible name and keyboard behavior."}}},render:({caption:t})=>a.jsx(b,{caption:t})},n={play:async({canvasElement:t})=>{const e=p(t),r=e.getByRole("textbox",{name:"Search"});await c.click(e.getByText("Search",{selector:"label"})),await s(r).toHaveFocus()}},i={args:{caption:"Report sections"},render:({caption:t})=>a.jsx(v,{caption:t}),play:async({canvasElement:t})=>{const e=p(t),r=p(e.getByRole("group",{name:"Report sections"})),o=r.getByRole("button",{name:"Chart"}),m=r.getByRole("button",{name:"Table"});await c.click(o),await s(o).toHaveAttribute("aria-pressed","false"),await c.keyboard("{ArrowRight}{Space}"),await s(m).toHaveFocus(),await s(m).toHaveAttribute("aria-pressed","true")}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
