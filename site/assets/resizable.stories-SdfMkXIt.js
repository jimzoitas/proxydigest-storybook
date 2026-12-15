import{j as e,r as l}from"./iframe-s0aXOyGa.js";import{R as b,a as d,b as g}from"./resizable-Rgmrj8g3.js";import{T as h}from"./text-DZNTqqhw.js";import{I as y}from"./input-V8dkOD1Q.js";import{B as f}from"./button-4TMQ47uu.js";import{P as v}from"./panel-left-open-DNIzndj2.js";import{P as w}from"./panel-left-close-CKcj0Qf3.js";import"./preload-helper-PPVm8Dsz.js";import"./react-resizable-panels.browser-Bppi4tdH.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-BjNlfWo1.js";import"./createLucideIcon-CNdy6lwZ.js";import"./tooltip-c7ZaqMeW.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CyqX8u2a.js";import"./ReactStore-COIWVoUF.js";import"./index-DXvvVb4M.js";import"./index-7AsDh9KP.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-7M7vSnFK.js";import"./useIsoLayoutEffect-D8bKmNwY.js";import"./useRenderElement-eKtv2XOk.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DS9ywOk1.js";import"./with-selector-CJtrlWbp.js";import"./FloatingRootStore-C9HqdBWg.js";import"./useOpenChangeComplete-_KfR50d9.js";import"./useAnimationFrame-2YZ3o4py.js";import"./useOnMount-FUZjrhRB.js";import"./useTimeout-CMWV3kfb.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cq59CUAE.js";import"./store-1DBvrw29.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-xkGhhc4t.js";import"./useBaseUiId-cydhWesF.js";import"./safePolygon-_EdP64VE.js";import"./useFocus-eKrrJ1xd.js";import"./usePopupHandleStore-CSbYezSx.js";import"./FloatingPortalLite-CC0-bAS1.js";import"./usePositioner-yIYLBoX3.js";import"./DirectionContext-Cds2vXuv.js";import"./useRender-BGf7BM8w.js";/* empty css                    */import"./Input-LVN9zhZR.js";import"./useSetFieldFocused-cp78KfDI.js";import"./useValueChanged-C0C-CI90.js";import"./indicator-By3dR3mb.js";import"./Button-Kd4zyDI8.js";import"./useButton-X21k1q-e.js";import"./loader-circle-BI5IhxT2.js";const{expect:n,userEvent:m,within:u}=__STORYBOOK_MODULE_TEST__,Se={title:"Design System Package/Resizable",args:{direction:"horizontal",withHandle:!0},argTypes:{direction:{control:"inline-radio",options:["horizontal","vertical"]},withHandle:{control:"boolean"}},render:({direction:i,withHandle:t})=>e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(b,{direction:i,children:[e.jsx(d,{defaultSize:40,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Recipe"})}),e.jsx(g,{withHandle:t,"aria-label":"Resize panels"}),e.jsx(d,{defaultSize:60,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Assistant"})})]},i)})},p={};function R(){const i=l.useRef(null),t=l.useId(),[a,o]=l.useState(!1),[r,s]=l.useState("");return e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(b,{direction:"horizontal",stackWhenNarrow:"dense",children:[e.jsx(d,{id:t,ref:i,defaultSize:25,minSize:18,maxSize:50,collapsible:!0,hidden:a,inert:a,onCollapse:()=>o(!0),onExpand:()=>o(!1),children:e.jsxs("aside",{className:"pf-resizable-story-column","aria-label":"Inputs",children:[e.jsx(h,{render:e.jsx("h2",{}),variant:"section-title",children:"Inputs"}),e.jsx(y,{value:r,onChange:x=>s(x.target.value),"aria-label":"Search inputs",placeholder:"Search inputs"})]})}),e.jsx(g,{withHandle:!0,hidden:a,"aria-label":"Resize inputs"}),e.jsx(d,{defaultSize:75,minSize:50,children:e.jsxs("section",{className:"pf-resizable-story-column","aria-label":"Concepts",children:[e.jsx(h,{render:e.jsx("h1",{}),variant:"title",children:"Concepts"}),e.jsxs(f,{size:"small",emphasis:"ghost","aria-expanded":!a,"aria-controls":t,onClick:()=>a?i.current?.expand():i.current?.collapse(),children:[a?e.jsx(v,{}):e.jsx(w,{}),a?"Show inputs":"Hide inputs"]})]})})]})})}const c={parameters:{controls:{disable:!0},docs:{description:{story:"Inputs sits beside the entire Concepts page, including its heading. Its search field spans the column below the Inputs heading. The sidebar starts at one quarter of the available space. Drag the divider or use its arrow keys. Keep the toggle in the main panel so it can restore the sidebar at its last width. Collapsing keeps the draft mounted and removes the hidden controls from keyboard navigation. Dense layouts stack when space is limited."}}},render:()=>e.jsx(R,{}),play:async({canvasElement:i})=>{const t=u(i),a=u(t.getByRole("complementary",{name:"Inputs"})),o=u(t.getByRole("region",{name:"Concepts"}));await n(a.getByRole("heading",{name:"Inputs"})).toBeVisible(),await n(o.getByRole("heading",{name:"Concepts"})).toBeVisible();const r=a.getByRole("textbox",{name:"Search inputs"});r.focus(),await m.keyboard("Oat"),await n(r).toHaveValue("Oat");const s=t.getByRole("button",{name:"Hide inputs"});s.focus(),await m.keyboard("{Enter}"),await n(s).toHaveAttribute("aria-expanded","false"),await n(t.queryByRole("textbox")).toBeNull(),s.focus(),await m.keyboard("{Enter}"),await n(s).toHaveAttribute("aria-expanded","true"),await n(t.getByRole("textbox")).toHaveValue("Oat")}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}};const Ce=["Playground","CollapsibleSidebar"];export{c as CollapsibleSidebar,p as Playground,Ce as __namedExportsOrder,Se as default};
