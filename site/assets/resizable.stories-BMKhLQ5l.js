import{j as e,r as o}from"./iframe-CdrNzxbz.js";import{R as x,a as n,b as g}from"./resizable-CbSgBKnB.js";import{I as b}from"./input-BO3Xvh5y.js";import{a as v,b as f}from"./filter-chip-DN6locTd.js";import{T as w}from"./text-bqLhd7sH.js";import{B as j}from"./button-HpLt84l5.js";import{P as z}from"./panel-left-open-CE7H1MS-.js";import{P as C}from"./panel-left-close-BxzckOwL.js";import"./preload-helper-PPVm8Dsz.js";import"./react-resizable-panels.browser-DyjmSprK.js";import"./use-mobile-viewport-DSOoZ92w.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-PSeQ5y_q.js";import"./createLucideIcon-DHIYYEhu.js";/* empty css                    */import"./Input-Cg_sj_LU.js";import"./useIsoLayoutEffect-sX-TpW2v.js";import"./useRenderElement-DO47HeAi.js";import"./useTimeout-Biw_-IYa.js";import"./useOnMount-BBvqt76J.js";import"./useSetFieldFocused-i_DukiX9.js";import"./useBaseUiId-BE5F3B6b.js";import"./reason-parts-CnUTA2QZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CoVnlUf6.js";/* empty css                     */import"./toggle-BRvdUKPt.js";import"./toggle-context-BKW04Z8E.js";import"./Toggle-QGa0bDEe.js";import"./useControlled-CwyI6AtU.js";import"./useButton-DTBWTUlJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./CompositeItem-C1T5Hjn5.js";import"./useCompositeItem-SSCnh8l-.js";import"./useCompositeListItem-TRsFRZOW.js";import"./RadioGroup-CJ3vWVy3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useOpenChangeComplete-C2GINt8o.js";import"./index-CPO8H2r3.js";import"./index-CFPugEna.js";import"./useAnimationFrame-BobLCPCK.js";import"./CompositeRoot-BVcioojK.js";import"./CompositeList-CkKTs3GC.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-BTWO0dPR.js";import"./FieldItemContext-BHAMoB7r.js";import"./useAriaLabelledBy-BEX7PDGE.js";import"./serializeValue-B8e3iXO-.js";import"./indicator-fZ7KLxPY.js";import"./tooltip-D_RLEo-p.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-fcQ3xOzU.js";import"./ReactStore-DB0BKsbq.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./index-DA7PeRlh.js";import"./with-selector-BV7pvjIQ.js";import"./FloatingRootStore-DwR2RkPr.js";import"./useTransitionStatus-Cko40ta9.js";import"./store-8B0uVQex.js";import"./useValueAsRef-CuYQlG44.js";import"./safePolygon-Cli8lP8G.js";import"./useFocus-DmiwuYRK.js";import"./usePopupHandleStore-DJ8ehgLk.js";import"./FloatingPortalLite-CnU-FfGp.js";import"./usePositioner-5L5ONOOG.js";import"./useRender-CuOTp6z7.js";import"./Button-hopFgkWB.js";import"./loader-circle-BfBfwljS.js";const{expect:r,userEvent:u,within:h}=__STORYBOOK_MODULE_TEST__,Qe={title:"Design System Package/Resizable",args:{direction:"horizontal",withHandle:!0},argTypes:{direction:{control:"inline-radio",options:["horizontal","vertical"]},withHandle:{control:"boolean"}},render:({direction:s,withHandle:a})=>e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(x,{direction:s,children:[e.jsx(n,{defaultSize:40,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Recipe"})}),e.jsx(g,{withHandle:a,"aria-label":"Resize panels"}),e.jsx(n,{defaultSize:60,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Assistant"})})]},s)})},c={};function R(){const[s,a]=o.useState("message"),t=o.useId();return e.jsx("div",{className:"pf-resizable-story-frame pf-resizable-story-compact",children:e.jsxs(x,{mobilePanelId:t+s,direction:"horizontal",narrowControls:e.jsxs(v,{value:s,onValueChange:a,"aria-label":"Show a pane",children:[e.jsx(f,{value:"message",children:"Chat"}),e.jsx(f,{value:"editor",children:"Workspace"})]}),children:[e.jsx(n,{defaultSize:60,id:t+"editor",children:e.jsx("div",{className:"pf-resizable-story-pane",children:e.jsx(b,{"aria-label":"Recipe draft",placeholder:"Recipe draft"})})}),e.jsx(g,{withHandle:!0,"aria-label":"Resize editor"}),e.jsx(n,{defaultSize:40,id:t+"message",children:e.jsx("div",{className:"pf-resizable-story-pane",children:e.jsx(b,{"aria-label":"Draft message",placeholder:"Draft message"})})})]})})}const d={parameters:{controls:{disable:!0},docs:{description:{story:"Pass mobilePanelId and narrowControls to switch panels when the group is narrow even on a wide screen. The host chooses the active panel. Both inputs stay mounted. Without narrowControls, mobilePanelId still follows the viewport."}}},render:()=>e.jsx(R,{})};function S(){const s=o.useRef(null),a=o.useId(),[t,l]=o.useState(!1),[p,i]=o.useState("");return e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(x,{direction:"horizontal",stackWhenNarrow:"dense",children:[e.jsx(n,{id:a,ref:s,defaultSize:25,minSize:18,maxSize:50,collapsible:!0,hidden:t,inert:t,onCollapse:()=>l(!0),onExpand:()=>l(!1),children:e.jsxs("aside",{className:"pf-resizable-story-column","aria-label":"Inputs",children:[e.jsx(w,{render:e.jsx("h2",{}),variant:"section-title",children:"Inputs"}),e.jsx(b,{value:p,onChange:y=>i(y.target.value),"aria-label":"Search inputs",placeholder:"Search inputs"})]})}),e.jsx(g,{withHandle:!0,hidden:t,"aria-label":"Resize inputs"}),e.jsx(n,{defaultSize:75,minSize:50,children:e.jsxs("section",{className:"pf-resizable-story-column","aria-label":"Concepts",children:[e.jsx(w,{render:e.jsx("h1",{}),variant:"title",children:"Concepts"}),e.jsxs(j,{size:"small",emphasis:"ghost","aria-expanded":!t,"aria-controls":a,onClick:()=>t?s.current?.expand():s.current?.collapse(),children:[t?e.jsx(z,{}):e.jsx(C,{}),t?"Show inputs":"Hide inputs"]})]})})]})})}const m={parameters:{controls:{disable:!0},docs:{description:{story:"Inputs sits beside the entire Concepts page, including its heading. A full-width search field fits a narrow rail. The Input Summary Card responsive collection example shows the same search alongside status tabs in a wider pane. The sidebar starts at one quarter of the available space. Drag the divider or use its arrow keys. Keep the toggle in the main panel so it can restore the sidebar at its last width. Collapsing keeps the draft mounted and removes the hidden controls from keyboard navigation. Dense layouts stack when space is limited."}}},render:()=>e.jsx(S,{}),play:async({canvasElement:s})=>{const a=h(s),t=h(a.getByRole("complementary",{name:"Inputs"})),l=h(a.getByRole("region",{name:"Concepts"}));await r(t.getByRole("heading",{name:"Inputs"})).toBeVisible(),await r(l.getByRole("heading",{name:"Concepts"})).toBeVisible();const p=t.getByRole("textbox",{name:"Search inputs"});p.focus(),await u.keyboard("Oat"),await r(p).toHaveValue("Oat");const i=a.getByRole("button",{name:"Hide inputs"});i.focus(),await u.keyboard("{Enter}"),await r(i).toHaveAttribute("aria-expanded","false"),await r(a.queryByRole("textbox")).toBeNull(),i.focus(),await u.keyboard("{Enter}"),await r(i).toHaveAttribute("aria-expanded","true"),await r(a.getByRole("textbox")).toHaveValue("Oat")}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
        story: "Inputs sits beside the entire Concepts page, including its heading. A full-width search field fits a narrow rail. The Input Summary Card responsive collection example shows the same search alongside status tabs in a wider pane. The sidebar starts at one quarter of the available space. Drag the divider or use its arrow keys. Keep the toggle in the main panel so it can restore the sidebar at its last width. Collapsing keeps the draft mounted and removes the hidden controls from keyboard navigation. Dense layouts stack when space is limited."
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
