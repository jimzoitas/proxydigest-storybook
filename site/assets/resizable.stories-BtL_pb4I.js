import{j as e,r as o}from"./iframe-eRYvOw86.js";import{R as x,a as n,b as g}from"./resizable-C1uSzXwz.js";import{I as b}from"./input-C6k-8O0F.js";import{a as v,b as f}from"./filter-chip-R7H-dvwc.js";import{T as w}from"./text-DNljDMgW.js";import{B as j}from"./button-T9hElIo5.js";import{P as z}from"./panel-left-open-8cPFIVgC.js";import{P as C}from"./panel-left-close-C4m7BZj0.js";import"./preload-helper-PPVm8Dsz.js";import"./react-resizable-panels.browser-BsPTBWn1.js";import"./use-mobile-viewport-0FGf5Olv.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-DHMkBRtp.js";import"./createLucideIcon-Bs1u60wE.js";/* empty css                    */import"./Input-DhIDLepN.js";import"./useIsoLayoutEffect-BQZ1XA5L.js";import"./useRenderElement-vnBGb2Z-.js";import"./useTimeout-DsJP0p7K.js";import"./useOnMount-ZHsuRraI.js";import"./useSetFieldFocused-DOp7jiMv.js";import"./useBaseUiId-BjyiwiDb.js";import"./reason-parts-BVRH_-Gm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DX_JfOQS.js";/* empty css                     */import"./toggle-Da1Ge-H6.js";import"./toggle-context-CLeSBaw5.js";import"./Toggle-CoGitE3a.js";import"./useControlled-BsRZdy4-.js";import"./useButton-CamXUw3F.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./CompositeItem-BT4Mmlew.js";import"./useCompositeItem-CUif57Fl.js";import"./useCompositeListItem-DGNYRdpi.js";import"./RadioGroup-VON7mQ05.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useOpenChangeComplete-CuCfZQ_w.js";import"./index-pX3PtzFR.js";import"./index-Cut7TVVc.js";import"./useAnimationFrame-HZjBZgyl.js";import"./CompositeRoot-CRSxsRZs.js";import"./CompositeList-3c8T0GBJ.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-nbmJR6IC.js";import"./FieldItemContext-lhpZAta2.js";import"./useAriaLabelledBy-DegSdZJX.js";import"./serializeValue-B8e3iXO-.js";import"./indicator-D6bFQZT-.js";import"./tooltip-BABhjeze.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-FewZ-dIl.js";import"./ReactStore-B28Qn3cC.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./index-CgTEqoyK.js";import"./with-selector-BQugqNFU.js";import"./FloatingRootStore-B-zDFNG9.js";import"./useTransitionStatus-R4AAsuWI.js";import"./store-DPNfrg8V.js";import"./useValueAsRef-LVfBWa3I.js";import"./safePolygon-DhmV_mLk.js";import"./useFocus-d4S-Bua9.js";import"./usePopupHandleStore-CTial31r.js";import"./FloatingPortalLite-VD2AYGWU.js";import"./usePositioner-B7_Ax7nQ.js";import"./useRender-CsxgYUPR.js";import"./loader-circle-DUK9XLgS.js";import"./sparkle-8ipeq0B7.js";import"./plus-BPTtNweN.js";import"./sparkles-CNM3cXaf.js";import"./Button-CmmZCCVx.js";const{expect:i,userEvent:u,within:h}=__STORYBOOK_MODULE_TEST__,Je={title:"Design System Package/Resizable",args:{direction:"horizontal",withHandle:!0},argTypes:{direction:{control:"inline-radio",options:["horizontal","vertical"]},withHandle:{control:"boolean"}},render:({direction:r,withHandle:a})=>e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(x,{direction:r,children:[e.jsx(n,{defaultSize:40,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Recipe"})}),e.jsx(g,{withHandle:a,"aria-label":"Resize panels"}),e.jsx(n,{defaultSize:60,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Assistant"})})]},r)})},c={};function R(){const[r,a]=o.useState("message"),t=o.useId();return e.jsx("div",{className:"pf-resizable-story-frame pf-resizable-story-compact",children:e.jsxs(x,{mobilePanelId:t+r,direction:"horizontal",narrowControls:e.jsxs(v,{value:r,onValueChange:a,"aria-label":"Show a pane",children:[e.jsx(f,{value:"message",children:"Chat"}),e.jsx(f,{value:"editor",children:"Workspace"})]}),children:[e.jsx(n,{defaultSize:60,id:t+"editor",children:e.jsx("div",{className:"pf-resizable-story-pane",children:e.jsx(b,{"aria-label":"Recipe draft",placeholder:"Recipe draft"})})}),e.jsx(g,{withHandle:!0,"aria-label":"Resize editor"}),e.jsx(n,{defaultSize:40,id:t+"message",children:e.jsx("div",{className:"pf-resizable-story-pane",children:e.jsx(b,{"aria-label":"Draft message",placeholder:"Draft message"})})})]})})}const d={parameters:{controls:{disable:!0},docs:{description:{story:"Pass mobilePanelId and narrowControls to switch panels when the group is narrow even on a wide screen. The host chooses the active panel. Both inputs stay mounted. Without narrowControls, mobilePanelId still follows the viewport."}}},render:()=>e.jsx(R,{})};function S(){const r=o.useRef(null),a=o.useId(),[t,l]=o.useState(!1),[p,s]=o.useState("");return e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(x,{direction:"horizontal",stackWhenNarrow:"dense",children:[e.jsx(n,{id:a,ref:r,defaultSize:25,minSize:18,maxSize:50,collapsible:!0,hidden:t,inert:t,onCollapse:()=>l(!0),onExpand:()=>l(!1),children:e.jsxs("aside",{className:"pf-resizable-story-column","aria-label":"Inputs",children:[e.jsx(w,{render:e.jsx("h2",{}),variant:"section-title",children:"Inputs"}),e.jsx(b,{value:p,onChange:y=>s(y.target.value),"aria-label":"Search inputs",placeholder:"Search inputs"})]})}),e.jsx(g,{withHandle:!0,hidden:t,"aria-label":"Resize inputs"}),e.jsx(n,{defaultSize:75,minSize:50,children:e.jsxs("section",{className:"pf-resizable-story-column","aria-label":"Concepts",children:[e.jsx(w,{render:e.jsx("h1",{}),variant:"title",children:"Concepts"}),e.jsxs(j,{size:"small",emphasis:"ghost","aria-expanded":!t,"aria-controls":a,onClick:()=>t?r.current?.expand():r.current?.collapse(),children:[t?e.jsx(z,{}):e.jsx(C,{}),t?"Show inputs":"Hide inputs"]})]})})]})})}const m={parameters:{controls:{disable:!0},docs:{description:{story:"Inputs sits beside the entire Concepts page, including its heading. A full-width search field fits a narrow rail. The Input Summary Card responsive collection example shows the same search alongside status tabs in a wider pane. The sidebar starts at one quarter of the available space. Drag the divider or use its arrow keys. Keep the toggle in the main panel so it can restore the sidebar at its last width. Collapsing keeps the draft mounted and removes the hidden controls from keyboard navigation. Dense layouts stack when space is limited."}}},render:()=>e.jsx(S,{}),play:async({canvasElement:r})=>{const a=h(r),t=h(a.getByRole("complementary",{name:"Inputs"})),l=h(a.getByRole("region",{name:"Concepts"}));await i(t.getByRole("heading",{name:"Inputs"})).toBeVisible(),await i(l.getByRole("heading",{name:"Concepts"})).toBeVisible();const p=t.getByRole("textbox",{name:"Search inputs"});p.focus(),await u.keyboard("Oat"),await i(p).toHaveValue("Oat");const s=a.getByRole("button",{name:"Hide inputs"});s.focus(),await u.keyboard("{Enter}"),await i(s).toHaveAttribute("aria-expanded","false"),await i(a.queryByRole("textbox")).toBeNull(),s.focus(),await u.keyboard("{Enter}"),await i(s).toHaveAttribute("aria-expanded","true"),await i(a.getByRole("textbox")).toHaveValue("Oat")}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}};const Xe=["Playground","SwitchInDock","CollapsibleSidebar"];export{m as CollapsibleSidebar,c as Playground,d as SwitchInDock,Xe as __namedExportsOrder,Je as default};
