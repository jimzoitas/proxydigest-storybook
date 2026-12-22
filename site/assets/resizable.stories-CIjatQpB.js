import{j as e,r as o}from"./iframe-6aJQYJQo.js";import{R as x,a as n,b as g}from"./resizable-C9RagInz.js";import{I as b}from"./input-BDJRQqx-.js";import{a as v,b as f}from"./filter-chip-B11FjNJ6.js";import{T as w}from"./text-BW9qojpI.js";import{B as j}from"./button-DIdpN5fO.js";import{P as z}from"./panel-left-open-DRCQUvsL.js";import{P as C}from"./panel-left-close-CQ3T_yd3.js";import"./preload-helper-PPVm8Dsz.js";import"./react-resizable-panels.browser-BuANrMpG.js";import"./use-mobile-viewport-dx3MJPFX.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-dEuXFAeI.js";import"./createLucideIcon-CQ1q-0TN.js";/* empty css                    */import"./Input-DKyjsUJH.js";import"./useIsoLayoutEffect-C6PZb8P5.js";import"./useRenderElement-D7et4dL4.js";import"./useTimeout-B5lX-Yg8.js";import"./useOnMount-DDC98N_5.js";import"./useSetFieldFocused-CMJhTheE.js";import"./useBaseUiId-DPksKcA3.js";import"./reason-parts-BhGAxPkM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DHlkswCE.js";/* empty css                     */import"./toggle-ioPJPSid.js";import"./toggle-context-ByvR1Mcd.js";import"./Toggle-DE4iVPJz.js";import"./useControlled-C0eeEUcc.js";import"./useButton-Bmx4PVjf.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./CompositeItem-JLSpRYKE.js";import"./useCompositeItem-BbCT3fjZ.js";import"./useCompositeListItem-BiOEV5D9.js";import"./RadioGroup-CIGq8QrT.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useOpenChangeComplete-CdjPkcCj.js";import"./index-BA9BZhRu.js";import"./index-C-S8KWs4.js";import"./useAnimationFrame-irYD2pR_.js";import"./CompositeRoot-zASVdTpS.js";import"./CompositeList-BlohWO_d.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-Dc_f6m_M.js";import"./FieldItemContext-CtHkDmiS.js";import"./useAriaLabelledBy-DHi5RhjS.js";import"./serializeValue-B8e3iXO-.js";import"./indicator-DU8-EcZ9.js";import"./tooltip-DKI7ZNxy.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-B1V-ZB4z.js";import"./ReactStore-B2UhPhl0.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./index-DZENkl8T.js";import"./with-selector-BBzbTPyh.js";import"./FloatingRootStore-si7KNqLd.js";import"./useTransitionStatus-jtUCUGUd.js";import"./store-Cx75Au8_.js";import"./useValueAsRef-DDHfkRFG.js";import"./safePolygon-DQXZAMnf.js";import"./useFocus-BCGfL4dg.js";import"./usePopupHandleStore-BOLiAcdV.js";import"./FloatingPortalLite-BBW5V3zU.js";import"./usePositioner-BjDsCLNo.js";import"./useRender-DliBtbqm.js";import"./loader-circle-NgcDMdpu.js";import"./sparkle-D8dY90IB.js";import"./plus-4yIFRcFb.js";import"./sparkles-BVASqPKL.js";import"./Button-B2yQw94D.js";const{expect:i,userEvent:u,within:h}=__STORYBOOK_MODULE_TEST__,Je={title:"Design System Package/Resizable",args:{direction:"horizontal",withHandle:!0},argTypes:{direction:{control:"inline-radio",options:["horizontal","vertical"]},withHandle:{control:"boolean"}},render:({direction:r,withHandle:a})=>e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(x,{direction:r,children:[e.jsx(n,{defaultSize:40,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Recipe"})}),e.jsx(g,{withHandle:a,"aria-label":"Resize panels"}),e.jsx(n,{defaultSize:60,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Assistant"})})]},r)})},c={};function R(){const[r,a]=o.useState("message"),t=o.useId();return e.jsx("div",{className:"pf-resizable-story-frame pf-resizable-story-compact",children:e.jsxs(x,{mobilePanelId:t+r,direction:"horizontal",narrowControls:e.jsxs(v,{value:r,onValueChange:a,"aria-label":"Show a pane",children:[e.jsx(f,{value:"message",children:"Chat"}),e.jsx(f,{value:"editor",children:"Workspace"})]}),children:[e.jsx(n,{defaultSize:60,id:t+"editor",children:e.jsx("div",{className:"pf-resizable-story-pane",children:e.jsx(b,{"aria-label":"Recipe draft",placeholder:"Recipe draft"})})}),e.jsx(g,{withHandle:!0,"aria-label":"Resize editor"}),e.jsx(n,{defaultSize:40,id:t+"message",children:e.jsx("div",{className:"pf-resizable-story-pane",children:e.jsx(b,{"aria-label":"Draft message",placeholder:"Draft message"})})})]})})}const d={parameters:{controls:{disable:!0},docs:{description:{story:"Pass mobilePanelId and narrowControls to switch panels when the group is narrow even on a wide screen. The host chooses the active panel. Both inputs stay mounted. Without narrowControls, mobilePanelId still follows the viewport."}}},render:()=>e.jsx(R,{})};function S(){const r=o.useRef(null),a=o.useId(),[t,l]=o.useState(!1),[p,s]=o.useState("");return e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(x,{direction:"horizontal",stackWhenNarrow:"dense",children:[e.jsx(n,{id:a,ref:r,defaultSize:25,minSize:18,maxSize:50,collapsible:!0,hidden:t,inert:t,onCollapse:()=>l(!0),onExpand:()=>l(!1),children:e.jsxs("aside",{className:"pf-resizable-story-column","aria-label":"Inputs",children:[e.jsx(w,{render:e.jsx("h2",{}),variant:"section-title",children:"Inputs"}),e.jsx(b,{value:p,onChange:y=>s(y.target.value),"aria-label":"Search inputs",placeholder:"Search inputs"})]})}),e.jsx(g,{withHandle:!0,hidden:t,"aria-label":"Resize inputs"}),e.jsx(n,{defaultSize:75,minSize:50,children:e.jsxs("section",{className:"pf-resizable-story-column","aria-label":"Concepts",children:[e.jsx(w,{render:e.jsx("h1",{}),variant:"title",children:"Concepts"}),e.jsxs(j,{size:"small",emphasis:"ghost","aria-expanded":!t,"aria-controls":a,onClick:()=>t?r.current?.expand():r.current?.collapse(),children:[t?e.jsx(z,{}):e.jsx(C,{}),t?"Show inputs":"Hide inputs"]})]})})]})})}const m={parameters:{controls:{disable:!0},docs:{description:{story:"Inputs sits beside the entire Concepts page, including its heading. A full-width search field fits a narrow rail. The Input Summary Card responsive collection example shows the same search alongside status tabs in a wider pane. The sidebar starts at one quarter of the available space. Drag the divider or use its arrow keys. Keep the toggle in the main panel so it can restore the sidebar at its last width. Collapsing keeps the draft mounted and removes the hidden controls from keyboard navigation. Dense layouts stack when space is limited."}}},render:()=>e.jsx(S,{}),play:async({canvasElement:r})=>{const a=h(r),t=h(a.getByRole("complementary",{name:"Inputs"})),l=h(a.getByRole("region",{name:"Concepts"}));await i(t.getByRole("heading",{name:"Inputs"})).toBeVisible(),await i(l.getByRole("heading",{name:"Concepts"})).toBeVisible();const p=t.getByRole("textbox",{name:"Search inputs"});p.focus(),await u.keyboard("Oat"),await i(p).toHaveValue("Oat");const s=a.getByRole("button",{name:"Hide inputs"});s.focus(),await u.keyboard("{Enter}"),await i(s).toHaveAttribute("aria-expanded","false"),await i(a.queryByRole("textbox")).toBeNull(),s.focus(),await u.keyboard("{Enter}"),await i(s).toHaveAttribute("aria-expanded","true"),await i(a.getByRole("textbox")).toHaveValue("Oat")}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
