import{j as e,r as o}from"./iframe-8tNZV8IJ.js";import{R as g,a as n,b as x}from"./resizable-v-zKr-a-.js";import{I as b}from"./input-k18j9RhQ.js";import{a as v,b as f}from"./filter-chip-eqHu4qTL.js";import{T as w}from"./text-CXW6gkAe.js";import{B as j}from"./button-DaCi0a2h.js";import{P as z}from"./panel-left-open-0_s4xeYa.js";import{P as R}from"./panel-left-close-2TLb_-iG.js";import"./preload-helper-PPVm8Dsz.js";import"./react-resizable-panels.browser-DODazxFq.js";import"./use-mobile-viewport-BXcekNPm.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-DLq3yVvK.js";import"./createLucideIcon-1Q_U0Jfj.js";/* empty css                    */import"./Input-oVe9Ajtm.js";import"./useIsoLayoutEffect-jgCkyva-.js";import"./useRenderElement-GtHj1aqf.js";import"./useTimeout-B4N2b5wq.js";import"./useOnMount-B6MmVUgy.js";import"./useSetFieldFocused-BGLc2Rec.js";import"./useBaseUiId-D3pNkOp5.js";import"./reason-parts-Cov85E2v.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-uttbOMba.js";/* empty css                     */import"./toggle-DyPYvlZx.js";import"./toggle-context-Co_Tp8rW.js";import"./Toggle-DjUAoWVy.js";import"./useControlled--Xpa4s09.js";import"./useButton-DnIU5dO5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./CompositeItem-BdwPspjr.js";import"./useCompositeItem-BlIZX4jf.js";import"./useCompositeListItem-Do23ei9r.js";import"./RadioGroup-BWaoQkJm.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useOpenChangeComplete-BQbYMbwR.js";import"./index-BF185eGC.js";import"./index-Uahv2QxO.js";import"./useAnimationFrame-Bmkl5miu.js";import"./CompositeRoot-CjFK1Bgq.js";import"./CompositeList-Bttj1zuf.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-Dwvp0TYC.js";import"./FieldItemContext-Cn3c3TpX.js";import"./useAriaLabelledBy-Co-wNgyH.js";import"./serializeValue-B8e3iXO-.js";import"./indicator-DuHTUw6w.js";import"./tooltip-Druj-IEC.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DRdS6M30.js";import"./ReactStore-BwT4M5AB.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./index-DrI51PYI.js";import"./with-selector-CmbLLg-f.js";import"./FloatingRootStore-DPh5OKxh.js";import"./useTransitionStatus-Bo_ZJ5Th.js";import"./store-BBC9MQ9Z.js";import"./useValueAsRef-ouEAwrOB.js";import"./safePolygon-Vtnds-sq.js";import"./useFocus-DVmavEY1.js";import"./usePopupHandleStore-BhwDj0Kx.js";import"./FloatingPortalLite-ColoJukl.js";import"./usePositioner-dEnW9z9o.js";import"./useRender-C6wwvMOj.js";import"./Button-BjJUZJw9.js";import"./loader-circle-DwPUxxCi.js";const{expect:i,userEvent:u,within:h}=__STORYBOOK_MODULE_TEST__,Qe={title:"Design System Package/Resizable",args:{direction:"horizontal",withHandle:!0},argTypes:{direction:{control:"inline-radio",options:["horizontal","vertical"]},withHandle:{control:"boolean"}},render:({direction:s,withHandle:a})=>e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(g,{direction:s,children:[e.jsx(n,{defaultSize:40,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Recipe"})}),e.jsx(x,{withHandle:a,"aria-label":"Resize panels"}),e.jsx(n,{defaultSize:60,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Assistant"})})]},s)})},c={};function C(){const[s,a]=o.useState("message"),t=o.useId();return e.jsx("div",{className:"pf-resizable-story-frame pf-resizable-story-compact",children:e.jsxs(g,{mobilePanelId:t+s,direction:"horizontal",narrowControls:e.jsxs(v,{value:s,onValueChange:a,"aria-label":"Show a pane",children:[e.jsx(f,{value:"message",children:"Chat"}),e.jsx(f,{value:"editor",children:"Workspace"})]}),children:[e.jsx(n,{defaultSize:60,id:t+"editor",children:e.jsx("div",{className:"pf-resizable-story-pane",children:e.jsx(b,{"aria-label":"Recipe draft",placeholder:"Recipe draft"})})}),e.jsx(x,{withHandle:!0,"aria-label":"Resize editor"}),e.jsx(n,{defaultSize:40,id:t+"message",children:e.jsx("div",{className:"pf-resizable-story-pane",children:e.jsx(b,{"aria-label":"Draft message",placeholder:"Draft message"})})})]})})}const d={parameters:{controls:{disable:!0},docs:{description:{story:"Pass mobilePanelId and narrowControls to switch panels when the group is narrow even on a wide screen. The host chooses the active panel. Both inputs stay mounted. Without narrowControls, mobilePanelId still follows the viewport."}}},render:()=>e.jsx(C,{})};function S(){const s=o.useRef(null),a=o.useId(),[t,l]=o.useState(!1),[p,r]=o.useState("");return e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(g,{direction:"horizontal",stackWhenNarrow:"dense",children:[e.jsx(n,{id:a,ref:s,defaultSize:25,minSize:18,maxSize:50,collapsible:!0,hidden:t,inert:t,onCollapse:()=>l(!0),onExpand:()=>l(!1),children:e.jsxs("aside",{className:"pf-resizable-story-column","aria-label":"Inputs",children:[e.jsx(w,{render:e.jsx("h2",{}),variant:"section-title",children:"Inputs"}),e.jsx(b,{value:p,onChange:y=>r(y.target.value),"aria-label":"Search inputs",placeholder:"Search inputs"})]})}),e.jsx(x,{withHandle:!0,hidden:t,"aria-label":"Resize inputs"}),e.jsx(n,{defaultSize:75,minSize:50,children:e.jsxs("section",{className:"pf-resizable-story-column","aria-label":"Concepts",children:[e.jsx(w,{render:e.jsx("h1",{}),variant:"title",children:"Concepts"}),e.jsxs(j,{size:"small",emphasis:"ghost","aria-expanded":!t,"aria-controls":a,onClick:()=>t?s.current?.expand():s.current?.collapse(),children:[t?e.jsx(z,{}):e.jsx(R,{}),t?"Show inputs":"Hide inputs"]})]})})]})})}const m={parameters:{controls:{disable:!0},docs:{description:{story:"Inputs sits beside the entire Concepts page, including its heading. Its search field spans the column below the Inputs heading. The sidebar starts at one quarter of the available space. Drag the divider or use its arrow keys. Keep the toggle in the main panel so it can restore the sidebar at its last width. Collapsing keeps the draft mounted and removes the hidden controls from keyboard navigation. Dense layouts stack when space is limited."}}},render:()=>e.jsx(S,{}),play:async({canvasElement:s})=>{const a=h(s),t=h(a.getByRole("complementary",{name:"Inputs"})),l=h(a.getByRole("region",{name:"Concepts"}));await i(t.getByRole("heading",{name:"Inputs"})).toBeVisible(),await i(l.getByRole("heading",{name:"Concepts"})).toBeVisible();const p=t.getByRole("textbox",{name:"Search inputs"});p.focus(),await u.keyboard("Oat"),await i(p).toHaveValue("Oat");const r=a.getByRole("button",{name:"Hide inputs"});r.focus(),await u.keyboard("{Enter}"),await i(r).toHaveAttribute("aria-expanded","false"),await i(a.queryByRole("textbox")).toBeNull(),r.focus(),await u.keyboard("{Enter}"),await i(r).toHaveAttribute("aria-expanded","true"),await i(a.getByRole("textbox")).toHaveValue("Oat")}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: "Pass mobilePanelId and narrowControls to switch panels when the group is narrow even on a wide screen. The host chooses the active panel. Both inputs stay mounted. Without narrowControls, mobilePanelId still follows the viewport."
      }
    }
  },
  render: () => <CompactPanels />
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}};const Ue=["Playground","SwitchInDock","CollapsibleSidebar"];export{m as CollapsibleSidebar,c as Playground,d as SwitchInDock,Ue as __namedExportsOrder,Qe as default};
