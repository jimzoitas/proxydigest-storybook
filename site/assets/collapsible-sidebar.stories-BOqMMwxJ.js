import{j as o,r as s}from"./iframe-Drn7hyHy.js";/* empty css                      */import{B as x}from"./button-BE1htXVo.js";import{C as v}from"./collapsible-sidebar-CWFhdi60.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-C2We7RL-.js";import"./useRender-B4gyvpTx.js";import"./useRenderElement-Bg0k3Fo8.js";import"./Indicator-DvZQM9Al.js";import"./cn-a2cGjBH1.js";import"./Button-BMkS5wRI.js";import"./useButton-DlXV7hyX.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BxfORxBT.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BqnJySvv.js";import"./createLucideIcon-pBB3pTSO.js";import"./numeric-defaults-DiayYBSE.js";import"./search-field-DHbmXcHa.js";import"./input-kfxkzFFg.js";import"./field-presentation-DML2JP5t.js";/* empty css                    */import"./index.module-nM6QKovS.js";import"./useTranslation-CVussIuC.js";import"./search-DfTYP7Vp.js";import"./ProxyLoader-DzpQjrLC.js";import"./Typography-DmXI_RdD.js";import"./tooltip-C0uSpsvI.js";/* empty css                 */import"./overlay-anchored-H0lza-n9.js";import"./TooltipProvider-DbK2Wj7L.js";import"./ReactStore-C9CS-M-B.js";import"./index-B5tH0gcg.js";import"./index-DnZfYlZZ.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C2xs1faM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DWSxy1h6.js";import"./with-selector--Ab7C_OP.js";import"./FloatingRootStore-DL_sGpmT.js";import"./useOpenChangeComplete-DX24TP8j.js";import"./useAnimationFrame-DjvwBZtr.js";import"./useOnMount-B0erdX5F.js";import"./useTimeout-DllDLusv.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-eNBFq3yi.js";import"./store-NsX_HItp.js";import"./useValueAsRef-BeL2Wele.js";import"./useBaseUiId-BsoioPR9.js";import"./safePolygon-Lsx_vXUk.js";import"./useFocus-DRRW8BMv.js";import"./usePopupHandleStore-DAlqlCQl.js";import"./FloatingPortalLite-Buc1yqO5.js";import"./usePositioner-BOXwaOPz.js";import"./DirectionContext-C0qGcAYo.js";import"./as-child-button-D4T9mz-I.js";import"./overlay-events-CYr_3mVn.js";/* empty css                            */import"./PopoverPopup-CMe7pn-k.js";import"./useTriggerFocusGuards-DZwVFKja.js";import"./useOpenInteractionType-CkuY8Etk.js";import"./useValueChanged-CGqJW5GD.js";import"./inertValue-B_C88sW4.js";import"./useTriggerSwitchTransition-CZGW-74V.js";import"./useAnchoredPopupScrollLock-CjYZDKiP.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D5cudOx9.js";import"./PreviewCardPopup-D09lg3E6.js";import"./use-group-length-BOh_F-CN.js";import"./x-DrQDScSi.js";import"./message-square-CGT_0vJY.js";const{expect:r,fn:h,userEvent:i,waitFor:B,within:E}=__STORYBOOK_MODULE_TEST__;function k(e){const[n,t]=s.useState(e.open),[u,b]=s.useState(e.searchValue??""),[y,f]=s.useState(!1),[C,S]=s.useState(""),g=s.useRef(null);s.useEffect(()=>t(e.open),[e.open]),s.useEffect(()=>b(e.searchValue??""),[e.searchValue]);const w=["Oat drink review","Cocoa formulation",...y?["Citrus beverage"]:[]].filter(a=>a.toLowerCase().includes(u.toLowerCase()));return o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(x,{ref:g,onClick:()=>t(!0),children:"Open collection sidebar"}),o.jsxs("div",{className:"pf-story-collapsible-sidebar-frame",children:[o.jsx(v,{...e,open:n,className:"pf-story-collapsible-sidebar-sidebar",searchValue:u,onSearchChange:a=>{b(a),e.onSearchChange?.(a)},isEmpty:e.isEmpty||w.length===0,hasMore:e.hasMore&&!y,onLoadMore:()=>{f(!0),e.onLoadMore?.()},onClose:()=>{t(!1),e.onClose?.(),g.current?.focus()},children:w.map(a=>o.jsx(x,{variant:"ghost",className:"pf-story-collapsible-sidebar-nav-item",onClick:()=>S(a),children:a},a))}),o.jsxs("main",{className:"pf-story-collapsible-sidebar-split-content",children:[o.jsx("h2",{className:"pf-story-heading-weight",children:"Page content"}),o.jsx("p",{children:"The sidebar keeps its existing push behavior."}),o.jsx("output",{"aria-label":"Selected item",children:C||"No item selected"})]})]}),o.jsx("output",{"aria-label":"Sidebar visibility",children:n?"Open":"Closed"})]})}const Ge={title:"Patterns/Collection Sidebar",component:v,tags:["autodocs"],args:{open:!0,title:"Recent work",searchValue:"",searchPlaceholder:"Search recent work",isLoading:!1,isEmpty:!1,sectionLabel:"Recent items",hasMore:!0,onClose:h(),onSearchChange:h(),onLoadMore:h()},argTypes:{open:{control:"boolean"},title:{control:"text"},searchValue:{control:"text"},searchPlaceholder:{control:"text"},isLoading:{control:"boolean"},isEmpty:{control:"boolean"},emptyStateMessage:{control:"text"},sectionLabel:{control:"text"},hasMore:{control:"boolean"},loadMoreLabel:{control:"text"},openWidthClass:{control:"text"},children:{control:!1},emptyStateIcon:{control:!1},className:{control:!1},headerClassName:{control:"text"}},parameters:{docs:{description:{component:"The existing controlled CollapsibleSidebar with header, optional search, loading/empty states, content and load-more action. open controls width while retaining mounted content; closed content is inert and hidden from assistive technology. onClose requests closure; the host controls state and focus return (demonstrated here). Search uses the existing SearchInput debounce rather than a new instant behavior. onLoadMore requests more data; the host owns paging and requests. title, sectionLabel, emptyStateMessage and labels are configurable; openWidthClass defaults to w-80. Header and EmptyState are also exported subparts. The fixture supplies local list items and bounds height via className, preserving the actual push composition and selection across closing."}}},render:e=>o.jsx(k,{...e})},c={},l={args:{isLoading:!0}},p={args:{isEmpty:!0,emptyStateMessage:"No recent work found"}},m={args:{open:!1}},d={play:async({canvasElement:e,args:n})=>{const t=E(e);await i.click(t.getByRole("button",{name:"Oat drink review"})),t.getByRole("button",{name:"Close"}).focus(),await i.keyboard("{Enter}"),await r(n.onClose).toHaveBeenCalled(),await r(t.getByLabelText("Sidebar visibility")).toHaveTextContent("Closed"),await r(t.queryByRole("button",{name:"Oat drink review"})).not.toBeInTheDocument(),await r(e.querySelector("[inert][aria-hidden='true']")).not.toBeNull(),await r(t.getByRole("button",{name:"Open collection sidebar"})).toHaveFocus(),await i.keyboard("{Enter}"),await r(t.getByLabelText("Selected item")).toHaveTextContent("Oat drink review"),await i.type(t.getByPlaceholderText("Search recent work"),"Cocoa"),await B(()=>r(t.queryByRole("button",{name:"Oat drink review"})).not.toBeInTheDocument(),{timeout:2500}),await r(t.getByRole("button",{name:"Cocoa formulation"})).toBeVisible()}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    isLoading: true
  }
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    isEmpty: true,
    emptyStateMessage: "No recent work found"
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    open: false
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Oat drink review"
    }));
    const close = canvas.getByRole("button", {
      name: "Close"
    });
    close.focus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClose).toHaveBeenCalled();
    await expect(canvas.getByLabelText("Sidebar visibility")).toHaveTextContent("Closed");
    await expect(canvas.queryByRole("button", {
      name: "Oat drink review"
    })).not.toBeInTheDocument();
    await expect(canvasElement.querySelector("[inert][aria-hidden='true']")).not.toBeNull();
    await expect(canvas.getByRole("button", {
      name: "Open collection sidebar"
    })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByLabelText("Selected item")).toHaveTextContent("Oat drink review");
    await userEvent.type(canvas.getByPlaceholderText("Search recent work"), "Cocoa");
    await waitFor(() => expect(canvas.queryByRole("button", {
      name: "Oat drink review"
    })).not.toBeInTheDocument(), {
      timeout: 2500
    });
    await expect(canvas.getByRole("button", {
      name: "Cocoa formulation"
    })).toBeVisible();
  }
}`,...d.parameters?.docs?.source}}};const Je=["Playground","Loading","Empty","Closed","KeyboardAndSearch"];export{m as Closed,p as Empty,d as KeyboardAndSearch,l as Loading,c as Playground,Je as __namedExportsOrder,Ge as default};
