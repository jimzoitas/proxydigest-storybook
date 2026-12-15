import{j as a,r as d}from"./iframe-fGB-zvpx.js";import{F as l}from"./filter-field-zJP0pswN.js";import{S as h}from"./search-field-D6GkpQL7.js";import{T as g}from"./toggle-group-BN_aw2RW.js";import{T as u}from"./toggle-B5ABuQ_f.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-N0cOMO8E.js";import"./useRender-BnkXIJki.js";import"./useRenderElement-CdGnls0R.js";import"./index.module-C3p9nZ_S.js";import"./search-txrR5M7O.js";import"./createLucideIcon-Dw-3MeJl.js";import"./input-DIT10U30.js";/* empty css                    */import"./Input-CdSPX7uY.js";import"./useIsoLayoutEffect-7FqOw3na.js";import"./useTimeout-DiKvOeoz.js";import"./useOnMount-DOGDA9mL.js";import"./useSetFieldFocused-BZ0ddEmx.js";import"./useBaseUiId-DO3Ko0t0.js";import"./reason-parts-CmOINPiW.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BkQpcsRk.js";/* empty css                     */import"./ToggleGroup-mpuBw5at.js";import"./useControlled-BY21fgyj.js";import"./CompositeRoot-Cn89bmEx.js";import"./CompositeList-BXqsdmby.js";import"./useCompositeListItem-AVeLf3fH.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./useButton-BvMrkGKj.js";import"./DirectionContext-AQHfue0C.js";import"./ToolbarRootContext-ZWHe_QFf.js";import"./Toggle-C2Hn41th.js";import"./CompositeItem-BuRPbCHy.js";import"./useCompositeItem-4BfnytCe.js";const{expect:s,userEvent:c,within:p}=__STORYBOOK_MODULE_TEST__;function b({caption:t}){const e=d.useId();return a.jsx(l,{caption:t,htmlFor:e,children:a.jsx(h,{id:e,placeholder:"Search nutrients"})})}function v({caption:t}){const[e,r]=d.useState(["chart","table"]);return a.jsx(l,{caption:t,children:a.jsxs(g,{"aria-label":"Visible sections",multiple:!0,size:"small",emphasis:"tertiary",value:e,onValueChange:o=>{o.length&&r(o)},children:[a.jsx(u,{value:"chart",children:"Chart"}),a.jsx(u,{value:"table",children:"Table"})]})})}const it={title:"Design System Package/FilterField",component:l,tags:["autodocs"],args:{caption:"Search",children:null},argTypes:{children:{control:!1}},parameters:{docs:{description:{component:"Groups one or more related filter controls under a visible caption. The caption names the group. Each control keeps its own accessible name and keyboard behavior."}}},render:({caption:t})=>a.jsx(b,{caption:t})},n={play:async({canvasElement:t})=>{const e=p(t),r=e.getByRole("textbox",{name:"Search"});await c.click(e.getByText("Search",{selector:"label"})),await s(r).toHaveFocus()}},i={args:{caption:"Report sections"},render:({caption:t})=>a.jsx(v,{caption:t}),play:async({canvasElement:t})=>{const e=p(t),r=p(e.getByRole("group",{name:"Report sections"})),o=r.getByRole("button",{name:"Chart"}),m=r.getByRole("button",{name:"Table"});await c.click(o),await s(o).toHaveAttribute("aria-pressed","false"),await c.keyboard("{ArrowRight}{Space}"),await s(m).toHaveFocus(),await s(m).toHaveAttribute("aria-pressed","true")}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
