import{j as e,r as o}from"./iframe-D-7bNzFQ.js";import{R as g,a as n,b as x}from"./resizable-DcOOpMvH.js";import{I as b}from"./input-BvVermln.js";import{a as v,b as f}from"./filter-chip-B5MIqoim.js";import{T as w}from"./text-DzIlQcRs.js";import{B as j}from"./button-CaZ28yUb.js";import{P as z}from"./panel-left-open-CPBQy12k.js";import{P as R}from"./panel-left-close-DlTf9KYf.js";import"./preload-helper-PPVm8Dsz.js";import"./react-resizable-panels.browser-BkOCkPhn.js";import"./use-mobile-viewport-CMrMUL6-.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./grip-vertical-Bt6ZmTjy.js";import"./createLucideIcon-DlZ9xp8i.js";/* empty css                    */import"./Input-C0WlD6gr.js";import"./useIsoLayoutEffect-B-YYriIZ.js";import"./useRenderElement-DZvVul5M.js";import"./useTimeout-AFqO6kWS.js";import"./useOnMount-CX_fv4g4.js";import"./useSetFieldFocused-CnC3aJjz.js";import"./useBaseUiId-wX45ayG6.js";import"./reason-parts-CEISLJPp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Du7fnKRv.js";/* empty css                     */import"./toggle-Bb6vGdml.js";import"./toggle-context-ByEcFyCt.js";import"./Toggle-Buf6x06g.js";import"./useControlled-Ch_Vi2IA.js";import"./useButton-CynFp1VN.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./CompositeItem-CfgIA3nW.js";import"./useCompositeItem-Camz-SRa.js";import"./useCompositeListItem-DLzv6xEB.js";import"./RadioGroup-C5B2WR3-.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useOpenChangeComplete-B-hid6yJ.js";import"./index-Q_wDmxOh.js";import"./index-BTfDaife.js";import"./useAnimationFrame-i1sXnJGl.js";import"./CompositeRoot-CCbs02Wr.js";import"./CompositeList-D_IcZqc_.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-DFGte4C7.js";import"./FieldItemContext-DqYRm84p.js";import"./useAriaLabelledBy-Db_2M7rz.js";import"./serializeValue-B8e3iXO-.js";import"./indicator-Di6VtI1f.js";import"./tooltip--8O6cDeK.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DLRnNgFH.js";import"./ReactStore-Bk2TYOsI.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./index-DC3BF6aX.js";import"./with-selector-BiZI3JDW.js";import"./FloatingRootStore-CNGz27Ui.js";import"./useTransitionStatus-DQ4zB358.js";import"./store-hl5H9Bky.js";import"./useValueAsRef-C1TJ-IiA.js";import"./safePolygon-Dlgv2jT5.js";import"./useFocus-Bz8EPw-T.js";import"./usePopupHandleStore-eGZD_b0j.js";import"./FloatingPortalLite-B2JLTiCe.js";import"./usePositioner-BWW0UJjz.js";import"./useRender-84WCNqX4.js";import"./Button-riEBxgSm.js";import"./loader-circle-DEQQn7Lk.js";const{expect:i,userEvent:u,within:h}=__STORYBOOK_MODULE_TEST__,Qe={title:"Design System Package/Resizable",args:{direction:"horizontal",withHandle:!0},argTypes:{direction:{control:"inline-radio",options:["horizontal","vertical"]},withHandle:{control:"boolean"}},render:({direction:s,withHandle:a})=>e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(g,{direction:s,children:[e.jsx(n,{defaultSize:40,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Recipe"})}),e.jsx(x,{withHandle:a,"aria-label":"Resize panels"}),e.jsx(n,{defaultSize:60,minSize:20,children:e.jsx("div",{className:"pf-resizable-story-pane",children:"Assistant"})})]},s)})},c={};function C(){const[s,a]=o.useState("message"),t=o.useId();return e.jsx("div",{className:"pf-resizable-story-frame pf-resizable-story-compact",children:e.jsxs(g,{mobilePanelId:t+s,direction:"horizontal",narrowControls:e.jsxs(v,{value:s,onValueChange:a,"aria-label":"Show a pane",children:[e.jsx(f,{value:"message",children:"Chat"}),e.jsx(f,{value:"editor",children:"Workspace"})]}),children:[e.jsx(n,{defaultSize:60,id:t+"editor",children:e.jsx("div",{className:"pf-resizable-story-pane",children:e.jsx(b,{"aria-label":"Recipe draft",placeholder:"Recipe draft"})})}),e.jsx(x,{withHandle:!0,"aria-label":"Resize editor"}),e.jsx(n,{defaultSize:40,id:t+"message",children:e.jsx("div",{className:"pf-resizable-story-pane",children:e.jsx(b,{"aria-label":"Draft message",placeholder:"Draft message"})})})]})})}const d={parameters:{controls:{disable:!0},docs:{description:{story:"Pass mobilePanelId and narrowControls to switch panels when the group is narrow even on a wide screen. The host chooses the active panel. Both inputs stay mounted. Without narrowControls, mobilePanelId still follows the viewport."}}},render:()=>e.jsx(C,{})};function S(){const s=o.useRef(null),a=o.useId(),[t,l]=o.useState(!1),[p,r]=o.useState("");return e.jsx("div",{className:"pf-resizable-story-frame",children:e.jsxs(g,{direction:"horizontal",stackWhenNarrow:"dense",children:[e.jsx(n,{id:a,ref:s,defaultSize:25,minSize:18,maxSize:50,collapsible:!0,hidden:t,inert:t,onCollapse:()=>l(!0),onExpand:()=>l(!1),children:e.jsxs("aside",{className:"pf-resizable-story-column","aria-label":"Inputs",children:[e.jsx(w,{render:e.jsx("h2",{}),variant:"section-title",children:"Inputs"}),e.jsx(b,{value:p,onChange:y=>r(y.target.value),"aria-label":"Search inputs",placeholder:"Search inputs"})]})}),e.jsx(x,{withHandle:!0,hidden:t,"aria-label":"Resize inputs"}),e.jsx(n,{defaultSize:75,minSize:50,children:e.jsxs("section",{className:"pf-resizable-story-column","aria-label":"Concepts",children:[e.jsx(w,{render:e.jsx("h1",{}),variant:"title",children:"Concepts"}),e.jsxs(j,{size:"small",emphasis:"ghost","aria-expanded":!t,"aria-controls":a,onClick:()=>t?s.current?.expand():s.current?.collapse(),children:[t?e.jsx(z,{}):e.jsx(R,{}),t?"Show inputs":"Hide inputs"]})]})})]})})}const m={parameters:{controls:{disable:!0},docs:{description:{story:"Inputs sits beside the entire Concepts page, including its heading. Its search field spans the column below the Inputs heading. The sidebar starts at one quarter of the available space. Drag the divider or use its arrow keys. Keep the toggle in the main panel so it can restore the sidebar at its last width. Collapsing keeps the draft mounted and removes the hidden controls from keyboard navigation. Dense layouts stack when space is limited."}}},render:()=>e.jsx(S,{}),play:async({canvasElement:s})=>{const a=h(s),t=h(a.getByRole("complementary",{name:"Inputs"})),l=h(a.getByRole("region",{name:"Concepts"}));await i(t.getByRole("heading",{name:"Inputs"})).toBeVisible(),await i(l.getByRole("heading",{name:"Concepts"})).toBeVisible();const p=t.getByRole("textbox",{name:"Search inputs"});p.focus(),await u.keyboard("Oat"),await i(p).toHaveValue("Oat");const r=a.getByRole("button",{name:"Hide inputs"});r.focus(),await u.keyboard("{Enter}"),await i(r).toHaveAttribute("aria-expanded","false"),await i(a.queryByRole("textbox")).toBeNull(),r.focus(),await u.keyboard("{Enter}"),await i(r).toHaveAttribute("aria-expanded","true"),await i(a.getByRole("textbox")).toHaveValue("Oat")}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
