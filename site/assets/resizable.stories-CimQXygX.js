import{j as e,r as o}from"./iframe-jve9Pu0q.js";import{R as c,a as p,b as u}from"./resizable-Bz6qjzxJ.js";import{I as b}from"./input-ChoYCjIN.js";import{B as f}from"./button-DoTg5vTN.js";import{P as y}from"./panel-left-open-Cs6bS79E.js";import{P as g}from"./panel-left-close-CKAH0X53.js";import"./preload-helper-PPVm8Dsz.js";import"./react-resizable-panels.browser-CTNMXJm3.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-rabnz4-q.js";import"./createLucideIcon-Cj2Mynct.js";/* empty css                    */import"./Input-DrFG4Bf8.js";import"./useIsoLayoutEffect-BC9DXgka.js";import"./useRenderElement-BHqAHJjv.js";import"./useTimeout-Dhkz-kFp.js";import"./useOnMount-BoXfpqZb.js";import"./useSetFieldFocused-CTAWoeSY.js";import"./useBaseUiId-BJYiMLHG.js";import"./reason-parts-Do_YNQBx.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Dc5u8lvz.js";import"./indicator-Ch3tWUO7.js";import"./Button-C_TQobuz.js";import"./useButton-CwYGBINW.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./loader-circle-ZXwGFQQ3.js";const{expect:n,userEvent:d,within:v}=__STORYBOOK_MODULE_TEST__,J={title:"Design System Package/Resizable",args:{direction:"horizontal",withHandle:!0},argTypes:{direction:{control:"inline-radio",options:["horizontal","vertical"]},withHandle:{control:"boolean"}},render:({direction:s,withHandle:t})=>e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(c,{direction:s,children:[e.jsx(p,{defaultSize:40,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Recipe"})}),e.jsx(u,{withHandle:t,"aria-label":"Resize panels"}),e.jsx(p,{defaultSize:60,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Assistant"})})]},s)})},i={};function w(){const s=o.useRef(null),t=o.useId(),[a,r]=o.useState(!1),[m,h]=o.useState("");return e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(c,{direction:"horizontal",stackWhenNarrow:"dense",children:[e.jsx(p,{id:t,ref:s,defaultSize:25,minSize:18,maxSize:50,collapsible:!0,hidden:a,inert:a,onCollapse:()=>r(!0),onExpand:()=>r(!1),children:e.jsx("div",{className:"pf-resizable-story-pane",children:e.jsx(b,{value:m,onChange:x=>h(x.target.value),"aria-label":"Search inputs",placeholder:"Search inputs"})})}),e.jsx(u,{withHandle:!0,hidden:a,"aria-label":"Resize inputs"}),e.jsx(p,{defaultSize:75,minSize:50,children:e.jsx("div",{className:"pf-resizable-story-pane",children:e.jsxs(f,{size:"small",emphasis:"ghost","aria-expanded":!a,"aria-controls":t,onClick:()=>a?s.current?.expand():s.current?.collapse(),children:[a?e.jsx(y,{}):e.jsx(g,{}),a?"Show inputs":"Hide inputs"]})})})]})})}const l={parameters:{controls:{disable:!0},docs:{description:{story:"The Inputs panel starts at one quarter of the available space. Drag the divider or use its arrow keys. Keep the toggle in the main panel so it can restore the sidebar at its last width. Collapsing keeps the draft mounted and removes the hidden controls from keyboard navigation. Dense layouts stack when space is limited."}}},render:()=>e.jsx(w,{}),play:async({canvasElement:s})=>{const t=v(s),a=t.getByRole("textbox",{name:"Search inputs"});a.focus(),await d.keyboard("Oat"),await n(a).toHaveValue("Oat");const r=t.getByRole("button",{name:"Hide inputs"});r.focus(),await d.keyboard("{Enter}"),await n(r).toHaveAttribute("aria-expanded","false"),await n(t.queryByRole("textbox")).toBeNull(),r.focus(),await d.keyboard("{Enter}"),await n(r).toHaveAttribute("aria-expanded","true"),await n(t.getByRole("textbox")).toHaveValue("Oat")}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: "The Inputs panel starts at one quarter of the available space. Drag the divider or use its arrow keys. Keep the toggle in the main panel so it can restore the sidebar at its last width. Collapsing keeps the draft mounted and removes the hidden controls from keyboard navigation. Dense layouts stack when space is limited."
      }
    }
  },
  render: () => <CollapsibleInputs />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole("textbox", {
      name: "Search inputs"
    });
    field.focus();
    await userEvent.keyboard("Oat");
    await expect(field).toHaveValue("Oat");
    const toggle = canvas.getByRole("button", {
      name: "Hide inputs"
    });
    toggle.focus();
    await userEvent.keyboard("{Enter}");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(canvas.queryByRole("textbox")).toBeNull();
    toggle.focus();
    await userEvent.keyboard("{Enter}");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByRole("textbox")).toHaveValue("Oat");
  }
}`,...l.parameters?.docs?.source}}};const X=["Playground","CollapsibleSidebar"];export{l as CollapsibleSidebar,i as Playground,X as __namedExportsOrder,J as default};
