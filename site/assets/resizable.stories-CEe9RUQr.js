import{j as e,r as l}from"./iframe-QA_uH5ti.js";import{R as b,a as d,b as g}from"./resizable-CrJRv08o.js";import{T as h}from"./text-Bv80NlY2.js";import{I as y}from"./input-NhKpET84.js";import{B as f}from"./button-DftKAmu7.js";import{P as v}from"./panel-left-open-DLa-R5iG.js";import{P as w}from"./panel-left-close-A-6EhQOQ.js";import"./preload-helper-PPVm8Dsz.js";import"./react-resizable-panels.browser-B32ArBz6.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-C-d5QZ7T.js";import"./createLucideIcon-C3HJnK86.js";import"./useRender-B9h78jZw.js";import"./useRenderElement-KWb7kbHj.js";/* empty css                    */import"./Input-CqzUEMsO.js";import"./useIsoLayoutEffect-B6jtr4uM.js";import"./useTimeout-DIFyUuCx.js";import"./useOnMount-Dfaujq5s.js";import"./useSetFieldFocused-CY8OZwrU.js";import"./useBaseUiId-DnBRXq-4.js";import"./reason-parts-CXwUG9Zh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-OZqZjjIl.js";import"./indicator-C3XXVhw_.js";import"./Button-BM318uSE.js";import"./useButton-DULcxPk2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./loader-circle-DdaUUCN2.js";const{expect:s,userEvent:m,within:u}=__STORYBOOK_MODULE_TEST__,$={title:"Design System Package/Resizable",args:{direction:"horizontal",withHandle:!0},argTypes:{direction:{control:"inline-radio",options:["horizontal","vertical"]},withHandle:{control:"boolean"}},render:({direction:n,withHandle:t})=>e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(b,{direction:n,children:[e.jsx(d,{defaultSize:40,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Recipe"})}),e.jsx(g,{withHandle:t,"aria-label":"Resize panels"}),e.jsx(d,{defaultSize:60,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Assistant"})})]},n)})},p={};function R(){const n=l.useRef(null),t=l.useId(),[a,o]=l.useState(!1),[r,i]=l.useState("");return e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(b,{direction:"horizontal",stackWhenNarrow:"dense",children:[e.jsx(d,{id:t,ref:n,defaultSize:25,minSize:18,maxSize:50,collapsible:!0,hidden:a,inert:a,onCollapse:()=>o(!0),onExpand:()=>o(!1),children:e.jsxs("aside",{className:"pf-resizable-story-column","aria-label":"Inputs",children:[e.jsx(h,{render:e.jsx("h2",{}),variant:"section-title",children:"Inputs"}),e.jsx(y,{value:r,onChange:x=>i(x.target.value),"aria-label":"Search inputs",placeholder:"Search inputs"})]})}),e.jsx(g,{withHandle:!0,hidden:a,"aria-label":"Resize inputs"}),e.jsx(d,{defaultSize:75,minSize:50,children:e.jsxs("section",{className:"pf-resizable-story-column","aria-label":"Concepts",children:[e.jsx(h,{render:e.jsx("h1",{}),variant:"title",children:"Concepts"}),e.jsxs(f,{size:"small",emphasis:"ghost","aria-expanded":!a,"aria-controls":t,onClick:()=>a?n.current?.expand():n.current?.collapse(),children:[a?e.jsx(v,{}):e.jsx(w,{}),a?"Show inputs":"Hide inputs"]})]})})]})})}const c={parameters:{controls:{disable:!0},docs:{description:{story:"Inputs sits beside the entire Concepts page, including its heading. Its search field spans the column below the Inputs heading. The sidebar starts at one quarter of the available space. Drag the divider or use its arrow keys. Keep the toggle in the main panel so it can restore the sidebar at its last width. Collapsing keeps the draft mounted and removes the hidden controls from keyboard navigation. Dense layouts stack when space is limited."}}},render:()=>e.jsx(R,{}),play:async({canvasElement:n})=>{const t=u(n),a=u(t.getByRole("complementary",{name:"Inputs"})),o=u(t.getByRole("region",{name:"Concepts"}));await s(a.getByRole("heading",{name:"Inputs"})).toBeVisible(),await s(o.getByRole("heading",{name:"Concepts"})).toBeVisible();const r=a.getByRole("textbox",{name:"Search inputs"});r.focus(),await m.keyboard("Oat"),await s(r).toHaveValue("Oat");const i=t.getByRole("button",{name:"Hide inputs"});i.focus(),await m.keyboard("{Enter}"),await s(i).toHaveAttribute("aria-expanded","false"),await s(t.queryByRole("textbox")).toBeNull(),i.focus(),await m.keyboard("{Enter}"),await s(i).toHaveAttribute("aria-expanded","true"),await s(t.getByRole("textbox")).toHaveValue("Oat")}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: "Inputs sits beside the entire Concepts page, including its heading. Its search field spans the column below the Inputs heading. The sidebar starts at one quarter of the available space. Drag the divider or use its arrow keys. Keep the toggle in the main panel so it can restore the sidebar at its last width. Collapsing keeps the draft mounted and removes the hidden controls from keyboard navigation. Dense layouts stack when space is limited."
      }
    }
  },
  render: () => <CollapsibleInputs />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const sidebar = within(canvas.getByRole("complementary", {
      name: "Inputs"
    }));
    const main = within(canvas.getByRole("region", {
      name: "Concepts"
    }));
    await expect(sidebar.getByRole("heading", {
      name: "Inputs"
    })).toBeVisible();
    await expect(main.getByRole("heading", {
      name: "Concepts"
    })).toBeVisible();
    const field = sidebar.getByRole("textbox", {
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
}`,...c.parameters?.docs?.source}}};const ee=["Playground","CollapsibleSidebar"];export{c as CollapsibleSidebar,p as Playground,ee as __namedExportsOrder,$ as default};
