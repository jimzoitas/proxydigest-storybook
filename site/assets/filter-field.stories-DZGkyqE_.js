import{j as a,r as d}from"./iframe-BqyRI7XT.js";import{F as l}from"./filter-field-CNKQRg8b.js";import{S as h}from"./search-field-Bj9Tu06T.js";import{T as g}from"./toggle-group-cHeYMfS-.js";import{T as u}from"./toggle-EgQoImJQ.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-CS_AQk0t.js";import"./useRender-OJu6zkAC.js";import"./useRenderElement-DmpkSUlN.js";import"./index.module-DZcfzWF9.js";import"./search-BO3fEOm6.js";import"./createLucideIcon-BV7tV6Oc.js";import"./input-pC6jOU1g.js";/* empty css                    */import"./Input-BkcYtxub.js";import"./useIsoLayoutEffect-CNWMITqV.js";import"./useTimeout-B9skhjeI.js";import"./useOnMount-jiYv8M3Q.js";import"./useSetFieldFocused-qnHLW77R.js";import"./useBaseUiId-B89Jw3Eh.js";import"./reason-parts-Bm5TGHuY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BiCkL-d4.js";/* empty css                     */import"./ToggleGroup-BFQTtTDm.js";import"./useControlled-BngKrvud.js";import"./CompositeRoot-Bf8XIa9x.js";import"./CompositeList-ICCldXuP.js";import"./useCompositeListItem-BtjU02ls.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./useButton-4qVxQ8QD.js";import"./DirectionContext-DJ2NxFUL.js";import"./ToolbarRootContext-CJ2dxkwq.js";import"./Toggle-Co9cx2aT.js";import"./CompositeItem-Be6JwmF0.js";import"./useCompositeItem-CRZpB-gE.js";const{expect:s,userEvent:c,within:p}=__STORYBOOK_MODULE_TEST__;function b({caption:t}){const e=d.useId();return a.jsx(l,{caption:t,htmlFor:e,children:a.jsx(h,{id:e,placeholder:"Search nutrients"})})}function v({caption:t}){const[e,r]=d.useState(["chart","table"]);return a.jsx(l,{caption:t,children:a.jsxs(g,{"aria-label":"Visible sections",multiple:!0,size:"small",emphasis:"tertiary",value:e,onValueChange:o=>{o.length&&r(o)},children:[a.jsx(u,{value:"chart",children:"Chart"}),a.jsx(u,{value:"table",children:"Table"})]})})}const it={title:"Design System Package/FilterField",component:l,tags:["autodocs"],args:{caption:"Search",children:null},argTypes:{children:{control:!1}},parameters:{docs:{description:{component:"Groups one or more related filter controls under a visible caption. The caption names the group. Each control keeps its own accessible name and keyboard behavior."}}},render:({caption:t})=>a.jsx(b,{caption:t})},n={play:async({canvasElement:t})=>{const e=p(t),r=e.getByRole("textbox",{name:"Search"});await c.click(e.getByText("Search",{selector:"label"})),await s(r).toHaveFocus()}},i={args:{caption:"Report sections"},render:({caption:t})=>a.jsx(v,{caption:t}),play:async({canvasElement:t})=>{const e=p(t),r=p(e.getByRole("group",{name:"Report sections"})),o=r.getByRole("button",{name:"Chart"}),m=r.getByRole("button",{name:"Table"});await c.click(o),await s(o).toHaveAttribute("aria-pressed","false"),await c.keyboard("{ArrowRight}{Space}"),await s(m).toHaveFocus(),await s(m).toHaveAttribute("aria-pressed","true")}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
