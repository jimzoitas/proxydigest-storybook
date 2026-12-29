import{j as e,r as o}from"./iframe-CNVk05ev.js";import{R as x,a as n,b as g}from"./resizable-D4ei3hOH.js";import{I as b}from"./input-D71lpYlo.js";import{a as v,b as f}from"./filter-chip-AYPfDeuE.js";import{T as w}from"./text-DNeB6Tt-.js";import{B as j}from"./button-B_NdX71Q.js";import{P as z}from"./panel-left-open-CqE9KhD8.js";import{P as C}from"./panel-left-close-BvMfmdVo.js";import"./preload-helper-PPVm8Dsz.js";import"./react-resizable-panels.browser-BmK1zZWL.js";import"./use-mobile-viewport-CpNoj3tE.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-CofCEyV8.js";import"./createLucideIcon-CymEKIZ2.js";/* empty css                    */import"./Input-a0HN718j.js";import"./useIsoLayoutEffect-DncXQ2c0.js";import"./useRenderElement-C3oiV3Lt.js";import"./useTimeout-BcjLjXEA.js";import"./useOnMount-08PxQn4d.js";import"./useSetFieldFocused-DL1uBIzz.js";import"./useBaseUiId-BdZS57dr.js";import"./reason-parts-DCvkCt1e.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-vg2kxIjn.js";/* empty css                     */import"./toggle-CKL5DaVY.js";import"./toggle-context-CqkUvPQB.js";import"./Toggle-NARhyxvG.js";import"./useControlled-CXT6rpPu.js";import"./useButton-RLglVp_8.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./CompositeItem-oXH6fDLo.js";import"./useCompositeItem-l820t1Um.js";import"./useCompositeListItem-QmL-aKgT.js";import"./RadioGroup-BUOIZrCM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useOpenChangeComplete-Dxh-pxEK.js";import"./index-asGjuM_1.js";import"./index-BrbJGfxj.js";import"./useAnimationFrame-DYt4eGUt.js";import"./CompositeRoot-CxjltH2d.js";import"./CompositeList-D5PPpe1G.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-Chvrk3Jq.js";import"./FieldItemContext-Bl2RUpFa.js";import"./useAriaLabelledBy-D1pMjA_O.js";import"./serializeValue-B8e3iXO-.js";import"./indicator-D44-1H8L.js";import"./tooltip-BN3vYoUp.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-D88fnPqN.js";import"./ReactStore-JaBLiq9S.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./index-CFjLpPjq.js";import"./with-selector-DUF-7SYK.js";import"./FloatingRootStore-DvfUgXI-.js";import"./useTransitionStatus-B-Br6Ix3.js";import"./store-DcJn2wu0.js";import"./useValueAsRef-DCQrAozy.js";import"./safePolygon-C1UqxPfU.js";import"./useFocus-DiHNwWBW.js";import"./usePopupHandleStore-BXMap63F.js";import"./FloatingPortalLite-DQ7YOJqW.js";import"./usePositioner-BowM8dF1.js";import"./useRender-xI2v_R8i.js";import"./loader-circle-BFAtghjj.js";import"./sparkle-bcJYWExz.js";import"./plus-CKokHwo8.js";import"./sparkles-CNhjcDoN.js";import"./Button-CPlIArzV.js";const{expect:i,userEvent:u,within:h}=__STORYBOOK_MODULE_TEST__,Je={title:"Design System Package/Resizable",args:{direction:"horizontal",withHandle:!0},argTypes:{direction:{control:"inline-radio",options:["horizontal","vertical"]},withHandle:{control:"boolean"}},render:({direction:r,withHandle:a})=>e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(x,{direction:r,children:[e.jsx(n,{defaultSize:40,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Recipe"})}),e.jsx(g,{withHandle:a,"aria-label":"Resize panels"}),e.jsx(n,{defaultSize:60,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Assistant"})})]},r)})},c={};function R(){const[r,a]=o.useState("message"),t=o.useId();return e.jsx("div",{className:"pf-resizable-story-frame pf-resizable-story-compact",children:e.jsxs(x,{mobilePanelId:t+r,direction:"horizontal",narrowControls:e.jsxs(v,{value:r,onValueChange:a,"aria-label":"Show a pane",children:[e.jsx(f,{value:"message",children:"Chat"}),e.jsx(f,{value:"editor",children:"Workspace"})]}),children:[e.jsx(n,{defaultSize:60,id:t+"editor",children:e.jsx("div",{className:"pf-resizable-story-pane",children:e.jsx(b,{"aria-label":"Recipe draft",placeholder:"Recipe draft"})})}),e.jsx(g,{withHandle:!0,"aria-label":"Resize editor"}),e.jsx(n,{defaultSize:40,id:t+"message",children:e.jsx("div",{className:"pf-resizable-story-pane",children:e.jsx(b,{"aria-label":"Draft message",placeholder:"Draft message"})})})]})})}const d={parameters:{controls:{disable:!0},docs:{description:{story:"Pass mobilePanelId and narrowControls to switch panels when the group is narrow even on a wide screen. The host chooses the active panel. Both inputs stay mounted. Without narrowControls, mobilePanelId still follows the viewport."}}},render:()=>e.jsx(R,{})};function S(){const r=o.useRef(null),a=o.useId(),[t,l]=o.useState(!1),[p,s]=o.useState("");return e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(x,{direction:"horizontal",stackWhenNarrow:"dense",children:[e.jsx(n,{id:a,ref:r,defaultSize:25,minSize:18,maxSize:50,collapsible:!0,hidden:t,inert:t,onCollapse:()=>l(!0),onExpand:()=>l(!1),children:e.jsxs("aside",{className:"pf-resizable-story-column","aria-label":"Inputs",children:[e.jsx(w,{render:e.jsx("h2",{}),variant:"section-title",children:"Inputs"}),e.jsx(b,{value:p,onChange:y=>s(y.target.value),"aria-label":"Search inputs",placeholder:"Search inputs"})]})}),e.jsx(g,{withHandle:!0,hidden:t,"aria-label":"Resize inputs"}),e.jsx(n,{defaultSize:75,minSize:50,children:e.jsxs("section",{className:"pf-resizable-story-column","aria-label":"Concepts",children:[e.jsx(w,{render:e.jsx("h1",{}),variant:"title",children:"Concepts"}),e.jsxs(j,{size:"small",emphasis:"ghost","aria-expanded":!t,"aria-controls":a,onClick:()=>t?r.current?.expand():r.current?.collapse(),children:[t?e.jsx(z,{}):e.jsx(C,{}),t?"Show inputs":"Hide inputs"]})]})})]})})}const m={parameters:{controls:{disable:!0},docs:{description:{story:"Inputs sits beside the entire Concepts page, including its heading. A full-width search field fits a narrow rail. The Input Summary Card responsive collection example shows the same search alongside status tabs in a wider pane. The sidebar starts at one quarter of the available space. Drag the divider or use its arrow keys. Keep the toggle in the main panel so it can restore the sidebar at its last width. Collapsing keeps the draft mounted and removes the hidden controls from keyboard navigation. Dense layouts stack when space is limited."}}},render:()=>e.jsx(S,{}),play:async({canvasElement:r})=>{const a=h(r),t=h(a.getByRole("complementary",{name:"Inputs"})),l=h(a.getByRole("region",{name:"Concepts"}));await i(t.getByRole("heading",{name:"Inputs"})).toBeVisible(),await i(l.getByRole("heading",{name:"Concepts"})).toBeVisible();const p=t.getByRole("textbox",{name:"Search inputs"});p.focus(),await u.keyboard("Oat"),await i(p).toHaveValue("Oat");const s=a.getByRole("button",{name:"Hide inputs"});s.focus(),await u.keyboard("{Enter}"),await i(s).toHaveAttribute("aria-expanded","false"),await i(a.queryByRole("textbox")).toBeNull(),s.focus(),await u.keyboard("{Enter}"),await i(s).toHaveAttribute("aria-expanded","true"),await i(a.getByRole("textbox")).toHaveValue("Oat")}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
