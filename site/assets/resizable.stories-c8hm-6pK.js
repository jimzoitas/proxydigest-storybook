import{j as e,r as o}from"./iframe-jv1RVk8K.js";import{R as g,a as n,b as x}from"./resizable-CUqTKe2Z.js";import{I as b}from"./input-HvKCEPGZ.js";import{a as v,b as f}from"./filter-chip-B4VzZFv1.js";import{T as w}from"./text-Cm8KC0fe.js";import{B as j}from"./button-YGXBOtpO.js";import{P as z}from"./panel-left-open-CpWNsyWK.js";import{P as R}from"./panel-left-close-BVpCuWqs.js";import"./preload-helper-PPVm8Dsz.js";import"./react-resizable-panels.browser-B2jfpvtr.js";import"./use-mobile-viewport-DJVPFIqE.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-Dg7wdRHy.js";import"./createLucideIcon-SHkVSDFP.js";/* empty css                    */import"./Input-ByVQwMnX.js";import"./useIsoLayoutEffect-Cazu_NCG.js";import"./useRenderElement-DVMNZezY.js";import"./useTimeout-Bymt7yvz.js";import"./useOnMount-DjQ6ytR7.js";import"./useSetFieldFocused-Dcdg1QqN.js";import"./useBaseUiId-CqqwLf6j.js";import"./reason-parts-gfPtZQHB.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B7EjYNKX.js";/* empty css                     */import"./toggle-C-OirUtP.js";import"./toggle-context-Csymecku.js";import"./Toggle-Df-t-THc.js";import"./useControlled-C8426euX.js";import"./useButton-BTNRpA-9.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./CompositeItem-QiPM2Vu9.js";import"./useCompositeItem-BraL4gyK.js";import"./useCompositeListItem-BEaXB2um.js";import"./RadioGroup-DAZxecL2.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useOpenChangeComplete-CFXWJB2c.js";import"./index-DG1BBOdK.js";import"./index-Cnpv8x0v.js";import"./useAnimationFrame-B5nNrgfE.js";import"./CompositeRoot-eTL7F2So.js";import"./CompositeList-RZDLmW8H.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-CJ8f5_-p.js";import"./FieldItemContext-sxRPT6Xd.js";import"./useAriaLabelledBy-CVRM1ubL.js";import"./serializeValue-B8e3iXO-.js";import"./indicator-D7khsgRy.js";import"./tooltip-5U1JUXwA.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BhbiXCNk.js";import"./ReactStore-ByQkorxl.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./index-KgqoZp0S.js";import"./with-selector-C76Ia1_3.js";import"./FloatingRootStore-C5CzSI4B.js";import"./useTransitionStatus-D1cWgm0N.js";import"./store-BLT_I0fS.js";import"./useValueAsRef-CviKAiOV.js";import"./safePolygon-DJ2vt9Sh.js";import"./useFocus-xMVWv-4d.js";import"./usePopupHandleStore-lVGm9yZ5.js";import"./FloatingPortalLite-BZ_Go5Fm.js";import"./usePositioner-CeAlwALz.js";import"./useRender-C0cG7R_9.js";import"./Button-DsHkbG0m.js";import"./loader-circle-TNogmc9r.js";const{expect:i,userEvent:u,within:h}=__STORYBOOK_MODULE_TEST__,Qe={title:"Design System Package/Resizable",args:{direction:"horizontal",withHandle:!0},argTypes:{direction:{control:"inline-radio",options:["horizontal","vertical"]},withHandle:{control:"boolean"}},render:({direction:s,withHandle:a})=>e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(g,{direction:s,children:[e.jsx(n,{defaultSize:40,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Recipe"})}),e.jsx(x,{withHandle:a,"aria-label":"Resize panels"}),e.jsx(n,{defaultSize:60,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Assistant"})})]},s)})},c={};function C(){const[s,a]=o.useState("message"),t=o.useId();return e.jsx("div",{className:"pf-resizable-story-frame pf-resizable-story-compact",children:e.jsxs(g,{mobilePanelId:t+s,direction:"horizontal",narrowControls:e.jsxs(v,{value:s,onValueChange:a,"aria-label":"Show a pane",children:[e.jsx(f,{value:"message",children:"Chat"}),e.jsx(f,{value:"editor",children:"Workspace"})]}),children:[e.jsx(n,{defaultSize:60,id:t+"editor",children:e.jsx("div",{className:"pf-resizable-story-pane",children:e.jsx(b,{"aria-label":"Recipe draft",placeholder:"Recipe draft"})})}),e.jsx(x,{withHandle:!0,"aria-label":"Resize editor"}),e.jsx(n,{defaultSize:40,id:t+"message",children:e.jsx("div",{className:"pf-resizable-story-pane",children:e.jsx(b,{"aria-label":"Draft message",placeholder:"Draft message"})})})]})})}const d={parameters:{controls:{disable:!0},docs:{description:{story:"Pass mobilePanelId and narrowControls to switch panels when the group is narrow even on a wide screen. The host chooses the active panel. Both inputs stay mounted. Without narrowControls, mobilePanelId still follows the viewport."}}},render:()=>e.jsx(C,{})};function S(){const s=o.useRef(null),a=o.useId(),[t,l]=o.useState(!1),[p,r]=o.useState("");return e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(g,{direction:"horizontal",stackWhenNarrow:"dense",children:[e.jsx(n,{id:a,ref:s,defaultSize:25,minSize:18,maxSize:50,collapsible:!0,hidden:t,inert:t,onCollapse:()=>l(!0),onExpand:()=>l(!1),children:e.jsxs("aside",{className:"pf-resizable-story-column","aria-label":"Inputs",children:[e.jsx(w,{render:e.jsx("h2",{}),variant:"section-title",children:"Inputs"}),e.jsx(b,{value:p,onChange:y=>r(y.target.value),"aria-label":"Search inputs",placeholder:"Search inputs"})]})}),e.jsx(x,{withHandle:!0,hidden:t,"aria-label":"Resize inputs"}),e.jsx(n,{defaultSize:75,minSize:50,children:e.jsxs("section",{className:"pf-resizable-story-column","aria-label":"Concepts",children:[e.jsx(w,{render:e.jsx("h1",{}),variant:"title",children:"Concepts"}),e.jsxs(j,{size:"small",emphasis:"ghost","aria-expanded":!t,"aria-controls":a,onClick:()=>t?s.current?.expand():s.current?.collapse(),children:[t?e.jsx(z,{}):e.jsx(R,{}),t?"Show inputs":"Hide inputs"]})]})})]})})}const m={parameters:{controls:{disable:!0},docs:{description:{story:"Inputs sits beside the entire Concepts page, including its heading. Its search field spans the column below the Inputs heading. The sidebar starts at one quarter of the available space. Drag the divider or use its arrow keys. Keep the toggle in the main panel so it can restore the sidebar at its last width. Collapsing keeps the draft mounted and removes the hidden controls from keyboard navigation. Dense layouts stack when space is limited."}}},render:()=>e.jsx(S,{}),play:async({canvasElement:s})=>{const a=h(s),t=h(a.getByRole("complementary",{name:"Inputs"})),l=h(a.getByRole("region",{name:"Concepts"}));await i(t.getByRole("heading",{name:"Inputs"})).toBeVisible(),await i(l.getByRole("heading",{name:"Concepts"})).toBeVisible();const p=t.getByRole("textbox",{name:"Search inputs"});p.focus(),await u.keyboard("Oat"),await i(p).toHaveValue("Oat");const r=a.getByRole("button",{name:"Hide inputs"});r.focus(),await u.keyboard("{Enter}"),await i(r).toHaveAttribute("aria-expanded","false"),await i(a.queryByRole("textbox")).toBeNull(),r.focus(),await u.keyboard("{Enter}"),await i(r).toHaveAttribute("aria-expanded","true"),await i(a.getByRole("textbox")).toHaveValue("Oat")}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
