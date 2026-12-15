import{j as e,r as l}from"./iframe-DqNC_tlw.js";import{R as b,a as d,b as g}from"./resizable-B62uXFHC.js";import{T as h}from"./text-CTZIflig.js";import{I as y}from"./input-C0SQJzDM.js";import{B as f}from"./button-C6CBDX5g.js";import{P as v}from"./panel-left-open-6PIrPuS9.js";import{P as w}from"./panel-left-close-BKByMXp8.js";import"./preload-helper-PPVm8Dsz.js";import"./react-resizable-panels.browser-DYlzlkOY.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-xFJPKc7W.js";import"./createLucideIcon-BppfebZd.js";import"./tooltip-DM-iV0qF.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-r27Ql19-.js";import"./ReactStore-DJ-3Le2q.js";import"./index-B4zIzd6z.js";import"./index-DkcQbpoe.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CM5T-c6A.js";import"./useIsoLayoutEffect-EzCssmyF.js";import"./useRenderElement-CcpAQ9aQ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-WZ7S1QoX.js";import"./with-selector-B7qxnJ4r.js";import"./FloatingRootStore-BzQ5T8qA.js";import"./useOpenChangeComplete-c0epT2Oe.js";import"./useAnimationFrame-BIUgbLzP.js";import"./useOnMount-BqYqLAen.js";import"./useTimeout-B-OZUzqg.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BUYQvmnA.js";import"./store-Bk1Fh4_-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DOFESRJM.js";import"./useBaseUiId-CuZkhRxE.js";import"./safePolygon-Bh8GRAow.js";import"./useFocus-C1UI0sns.js";import"./usePopupHandleStore-Da_7loOc.js";import"./FloatingPortalLite-2ch51lbf.js";import"./usePositioner-DMfT9GMf.js";import"./DirectionContext-isFc8ise.js";import"./useRender-DraDHNg4.js";/* empty css                    */import"./Input-DBK1MpPj.js";import"./useSetFieldFocused-Ch-eCGNR.js";import"./useValueChanged-CuUG9eYr.js";import"./indicator-C5r7ykGP.js";import"./Button-BFJ4AWzm.js";import"./useButton-BWIwkOKy.js";import"./loader-circle-BeNSxssc.js";const{expect:n,userEvent:m,within:u}=__STORYBOOK_MODULE_TEST__,Se={title:"Design System Package/Resizable",args:{direction:"horizontal",withHandle:!0},argTypes:{direction:{control:"inline-radio",options:["horizontal","vertical"]},withHandle:{control:"boolean"}},render:({direction:i,withHandle:t})=>e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(b,{direction:i,children:[e.jsx(d,{defaultSize:40,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Recipe"})}),e.jsx(g,{withHandle:t,"aria-label":"Resize panels"}),e.jsx(d,{defaultSize:60,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Assistant"})})]},i)})},p={};function R(){const i=l.useRef(null),t=l.useId(),[a,o]=l.useState(!1),[r,s]=l.useState("");return e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(b,{direction:"horizontal",stackWhenNarrow:"dense",children:[e.jsx(d,{id:t,ref:i,defaultSize:25,minSize:18,maxSize:50,collapsible:!0,hidden:a,inert:a,onCollapse:()=>o(!0),onExpand:()=>o(!1),children:e.jsxs("aside",{className:"pf-resizable-story-column","aria-label":"Inputs",children:[e.jsx(h,{render:e.jsx("h2",{}),variant:"section-title",children:"Inputs"}),e.jsx(y,{value:r,onChange:x=>s(x.target.value),"aria-label":"Search inputs",placeholder:"Search inputs"})]})}),e.jsx(g,{withHandle:!0,hidden:a,"aria-label":"Resize inputs"}),e.jsx(d,{defaultSize:75,minSize:50,children:e.jsxs("section",{className:"pf-resizable-story-column","aria-label":"Concepts",children:[e.jsx(h,{render:e.jsx("h1",{}),variant:"title",children:"Concepts"}),e.jsxs(f,{size:"small",emphasis:"ghost","aria-expanded":!a,"aria-controls":t,onClick:()=>a?i.current?.expand():i.current?.collapse(),children:[a?e.jsx(v,{}):e.jsx(w,{}),a?"Show inputs":"Hide inputs"]})]})})]})})}const c={parameters:{controls:{disable:!0},docs:{description:{story:"Inputs sits beside the entire Concepts page, including its heading. Its search field spans the column below the Inputs heading. The sidebar starts at one quarter of the available space. Drag the divider or use its arrow keys. Keep the toggle in the main panel so it can restore the sidebar at its last width. Collapsing keeps the draft mounted and removes the hidden controls from keyboard navigation. Dense layouts stack when space is limited."}}},render:()=>e.jsx(R,{}),play:async({canvasElement:i})=>{const t=u(i),a=u(t.getByRole("complementary",{name:"Inputs"})),o=u(t.getByRole("region",{name:"Concepts"}));await n(a.getByRole("heading",{name:"Inputs"})).toBeVisible(),await n(o.getByRole("heading",{name:"Concepts"})).toBeVisible();const r=a.getByRole("textbox",{name:"Search inputs"});r.focus(),await m.keyboard("Oat"),await n(r).toHaveValue("Oat");const s=t.getByRole("button",{name:"Hide inputs"});s.focus(),await m.keyboard("{Enter}"),await n(s).toHaveAttribute("aria-expanded","false"),await n(t.queryByRole("textbox")).toBeNull(),s.focus(),await m.keyboard("{Enter}"),await n(s).toHaveAttribute("aria-expanded","true"),await n(t.getByRole("textbox")).toHaveValue("Oat")}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
