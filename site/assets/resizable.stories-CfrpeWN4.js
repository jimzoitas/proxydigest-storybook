import{j as e,r as o}from"./iframe-rrSocka_.js";import{R as g,a as n,b as x}from"./resizable-Bzl61nbu.js";import{I as b}from"./input-a0QZnj7T.js";import{a as v,b as f}from"./filter-chip-NAW_KQe1.js";import{T as w}from"./text-XlirqvKZ.js";import{B as j}from"./button-Ds6BQuGF.js";import{P as z}from"./panel-left-open-CWSh-utG.js";import{P as R}from"./panel-left-close-Ck_rnU4k.js";import"./preload-helper-PPVm8Dsz.js";import"./react-resizable-panels.browser-Cb3_vSE3.js";import"./use-mobile-viewport-CeO6Ecpu.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-DTpnEDPN.js";import"./createLucideIcon-BRKMT2FJ.js";/* empty css                    */import"./Input-DGZz8qMD.js";import"./useIsoLayoutEffect-CE65v6or.js";import"./useRenderElement-BFObgOOW.js";import"./useTimeout-DENFLKEO.js";import"./useOnMount-BZTwmXZB.js";import"./useSetFieldFocused-D7X_dLKR.js";import"./useBaseUiId-DeD9fSln.js";import"./reason-parts-CICH0yrE.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BCidX2_9.js";/* empty css                     */import"./toggle-mYUnSHj5.js";import"./toggle-context-7S-Bvll6.js";import"./Toggle-BQf6ac3v.js";import"./useControlled-DkTOp9NO.js";import"./useButton-DwAMj3wM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./CompositeItem-XmINrPCy.js";import"./useCompositeItem-ByF3_yOv.js";import"./useCompositeListItem-CjlC6HBt.js";import"./RadioGroup-D5ZVXapM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useOpenChangeComplete-hWzgIg0q.js";import"./index-DIg7h-xP.js";import"./index-C3GEyLXd.js";import"./useAnimationFrame-CN0VQa6R.js";import"./CompositeRoot-DZu25Dmq.js";import"./CompositeList-CzwxS2T2.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-uCzQZ_cT.js";import"./FieldItemContext-D0JEJEY4.js";import"./useAriaLabelledBy-BaT7xnqH.js";import"./serializeValue-B8e3iXO-.js";import"./indicator-DhG2Ap7G.js";import"./tooltip-BOuFNSLh.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CFi8OVn8.js";import"./ReactStore-Bh0GOZ_3.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./index-C_bCtbBT.js";import"./with-selector-gC4nVrun.js";import"./FloatingRootStore-BJuPvnf1.js";import"./useTransitionStatus-DdDUYgeE.js";import"./store-BNNKjPVJ.js";import"./useValueAsRef-DiRETjf5.js";import"./safePolygon-71G7SXed.js";import"./useFocus-J-86Ycvi.js";import"./usePopupHandleStore-Dt8T1uC-.js";import"./FloatingPortalLite-AbTqXInH.js";import"./usePositioner-CxiHcXbI.js";import"./useRender-1-w79iKS.js";import"./Button-MT1bCCMa.js";import"./loader-circle-CfA4bhB0.js";const{expect:i,userEvent:u,within:h}=__STORYBOOK_MODULE_TEST__,Qe={title:"Design System Package/Resizable",args:{direction:"horizontal",withHandle:!0},argTypes:{direction:{control:"inline-radio",options:["horizontal","vertical"]},withHandle:{control:"boolean"}},render:({direction:s,withHandle:a})=>e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(g,{direction:s,children:[e.jsx(n,{defaultSize:40,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Recipe"})}),e.jsx(x,{withHandle:a,"aria-label":"Resize panels"}),e.jsx(n,{defaultSize:60,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Assistant"})})]},s)})},c={};function C(){const[s,a]=o.useState("message"),t=o.useId();return e.jsx("div",{className:"pf-resizable-story-frame pf-resizable-story-compact",children:e.jsxs(g,{mobilePanelId:t+s,direction:"horizontal",narrowControls:e.jsxs(v,{value:s,onValueChange:a,"aria-label":"Show a pane",children:[e.jsx(f,{value:"message",children:"Chat"}),e.jsx(f,{value:"editor",children:"Workspace"})]}),children:[e.jsx(n,{defaultSize:60,id:t+"editor",children:e.jsx("div",{className:"pf-resizable-story-pane",children:e.jsx(b,{"aria-label":"Recipe draft",placeholder:"Recipe draft"})})}),e.jsx(x,{withHandle:!0,"aria-label":"Resize editor"}),e.jsx(n,{defaultSize:40,id:t+"message",children:e.jsx("div",{className:"pf-resizable-story-pane",children:e.jsx(b,{"aria-label":"Draft message",placeholder:"Draft message"})})})]})})}const d={parameters:{controls:{disable:!0},docs:{description:{story:"Pass mobilePanelId and narrowControls to switch panels when the group is narrow even on a wide screen. The host chooses the active panel. Both inputs stay mounted. Without narrowControls, mobilePanelId still follows the viewport."}}},render:()=>e.jsx(C,{})};function S(){const s=o.useRef(null),a=o.useId(),[t,l]=o.useState(!1),[p,r]=o.useState("");return e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(g,{direction:"horizontal",stackWhenNarrow:"dense",children:[e.jsx(n,{id:a,ref:s,defaultSize:25,minSize:18,maxSize:50,collapsible:!0,hidden:t,inert:t,onCollapse:()=>l(!0),onExpand:()=>l(!1),children:e.jsxs("aside",{className:"pf-resizable-story-column","aria-label":"Inputs",children:[e.jsx(w,{render:e.jsx("h2",{}),variant:"section-title",children:"Inputs"}),e.jsx(b,{value:p,onChange:y=>r(y.target.value),"aria-label":"Search inputs",placeholder:"Search inputs"})]})}),e.jsx(x,{withHandle:!0,hidden:t,"aria-label":"Resize inputs"}),e.jsx(n,{defaultSize:75,minSize:50,children:e.jsxs("section",{className:"pf-resizable-story-column","aria-label":"Concepts",children:[e.jsx(w,{render:e.jsx("h1",{}),variant:"title",children:"Concepts"}),e.jsxs(j,{size:"small",emphasis:"ghost","aria-expanded":!t,"aria-controls":a,onClick:()=>t?s.current?.expand():s.current?.collapse(),children:[t?e.jsx(z,{}):e.jsx(R,{}),t?"Show inputs":"Hide inputs"]})]})})]})})}const m={parameters:{controls:{disable:!0},docs:{description:{story:"Inputs sits beside the entire Concepts page, including its heading. Its search field spans the column below the Inputs heading. The sidebar starts at one quarter of the available space. Drag the divider or use its arrow keys. Keep the toggle in the main panel so it can restore the sidebar at its last width. Collapsing keeps the draft mounted and removes the hidden controls from keyboard navigation. Dense layouts stack when space is limited."}}},render:()=>e.jsx(S,{}),play:async({canvasElement:s})=>{const a=h(s),t=h(a.getByRole("complementary",{name:"Inputs"})),l=h(a.getByRole("region",{name:"Concepts"}));await i(t.getByRole("heading",{name:"Inputs"})).toBeVisible(),await i(l.getByRole("heading",{name:"Concepts"})).toBeVisible();const p=t.getByRole("textbox",{name:"Search inputs"});p.focus(),await u.keyboard("Oat"),await i(p).toHaveValue("Oat");const r=a.getByRole("button",{name:"Hide inputs"});r.focus(),await u.keyboard("{Enter}"),await i(r).toHaveAttribute("aria-expanded","false"),await i(a.queryByRole("textbox")).toBeNull(),r.focus(),await u.keyboard("{Enter}"),await i(r).toHaveAttribute("aria-expanded","true"),await i(a.getByRole("textbox")).toHaveValue("Oat")}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
