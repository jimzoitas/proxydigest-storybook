import{j as o,r as s}from"./iframe-CQoO2a-g.js";/* empty css                      */import{B as x}from"./button-DTyV9FIE.js";import{C as v}from"./collapsible-sidebar-Bandn4ZP.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Bkpn3x2D.js";import"./useRender-CxpDQHYI.js";import"./useRenderElement-CsoAtTM_.js";import"./Indicator-DMp0twI5.js";import"./cn-a2cGjBH1.js";import"./Button-C7w7oeyi.js";import"./useButton-CZw1uYus.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BWcCxQ9H.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Dj68NZt_.js";import"./createLucideIcon-CgBoUIgm.js";import"./numeric-defaults-DiayYBSE.js";import"./search-field-BJdM-Wp6.js";import"./input-BZB2joAS.js";import"./field-presentation-BwTaf9w7.js";/* empty css                    */import"./index.module-iMXndBCg.js";import"./useTranslation-B3VEYkDv.js";import"./search-DRys82k5.js";import"./ProxyLoader-xV3kWZbQ.js";import"./Typography-CoeTFuRo.js";import"./tooltip-CCEvrbt5.js";/* empty css                 */import"./overlay-anchored-y-tmuEQv.js";import"./TooltipProvider-CZrPNQDe.js";import"./ReactStore-B-0vsCiw.js";import"./index-BFN_uSen.js";import"./index-BCh4S4-4.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DHxvwJBG.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BDghPeGi.js";import"./with-selector-dcoJQr9B.js";import"./FloatingRootStore-CTo87VKQ.js";import"./useOpenChangeComplete-5x4t5_eK.js";import"./useAnimationFrame-CCTOiuwZ.js";import"./useOnMount-DQd8bO6r.js";import"./useTimeout-ie30KUPW.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DJSB_R6Z.js";import"./store-BdXfig9w.js";import"./useValueAsRef-CBER0slt.js";import"./useBaseUiId-C5njh3gc.js";import"./safePolygon-BSnABsF5.js";import"./useFocus-CpRMOhNn.js";import"./usePopupHandleStore-DQThhq9O.js";import"./FloatingPortalLite-oYTusYSw.js";import"./usePositioner-Bb9yk3zz.js";import"./DirectionContext-DADp9tUa.js";import"./as-child-button-Ly7DiDZR.js";import"./overlay-events-CVxI4tjV.js";/* empty css                            */import"./PopoverPopup-xmiqPI0W.js";import"./useTriggerFocusGuards-BNOzFU0K.js";import"./useOpenInteractionType-D9y5zYIx.js";import"./useValueChanged-B_REIAcB.js";import"./inertValue-BLVThwlz.js";import"./useTriggerSwitchTransition-BAJxMmEU.js";import"./useAnchoredPopupScrollLock-Bkor0Fgh.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Bqf1cUkG.js";import"./PreviewCardPopup-NiRP4cJ8.js";import"./use-group-length-CLX2P33z.js";import"./x-bEFZPiRX.js";import"./message-square-W50zHRTg.js";const{expect:r,fn:h,userEvent:i,waitFor:B,within:E}=__STORYBOOK_MODULE_TEST__;function k(e){const[n,t]=s.useState(e.open),[u,b]=s.useState(e.searchValue??""),[y,f]=s.useState(!1),[C,S]=s.useState(""),g=s.useRef(null);s.useEffect(()=>t(e.open),[e.open]),s.useEffect(()=>b(e.searchValue??""),[e.searchValue]);const w=["Oat drink review","Cocoa formulation",...y?["Citrus beverage"]:[]].filter(a=>a.toLowerCase().includes(u.toLowerCase()));return o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(x,{ref:g,onClick:()=>t(!0),children:"Open collection sidebar"}),o.jsxs("div",{className:"pf-story-collapsible-sidebar-frame",children:[o.jsx(v,{...e,open:n,className:"pf-story-collapsible-sidebar-sidebar",searchValue:u,onSearchChange:a=>{b(a),e.onSearchChange?.(a)},isEmpty:e.isEmpty||w.length===0,hasMore:e.hasMore&&!y,onLoadMore:()=>{f(!0),e.onLoadMore?.()},onClose:()=>{t(!1),e.onClose?.(),g.current?.focus()},children:w.map(a=>o.jsx(x,{variant:"ghost",className:"pf-story-collapsible-sidebar-nav-item",onClick:()=>S(a),children:a},a))}),o.jsxs("main",{className:"pf-story-collapsible-sidebar-split-content",children:[o.jsx("h2",{className:"pf-story-heading-weight",children:"Page content"}),o.jsx("p",{children:"The sidebar keeps its existing push behavior."}),o.jsx("output",{"aria-label":"Selected item",children:C||"No item selected"})]})]}),o.jsx("output",{"aria-label":"Sidebar visibility",children:n?"Open":"Closed"})]})}const Ge={title:"Patterns/Collection Sidebar",component:v,tags:["autodocs"],args:{open:!0,title:"Recent work",searchValue:"",searchPlaceholder:"Search recent work",isLoading:!1,isEmpty:!1,sectionLabel:"Recent items",hasMore:!0,onClose:h(),onSearchChange:h(),onLoadMore:h()},argTypes:{open:{control:"boolean"},title:{control:"text"},searchValue:{control:"text"},searchPlaceholder:{control:"text"},isLoading:{control:"boolean"},isEmpty:{control:"boolean"},emptyStateMessage:{control:"text"},sectionLabel:{control:"text"},hasMore:{control:"boolean"},loadMoreLabel:{control:"text"},openWidthClass:{control:"text"},children:{control:!1},emptyStateIcon:{control:!1},className:{control:!1},headerClassName:{control:"text"}},parameters:{docs:{description:{component:"The existing controlled CollapsibleSidebar with header, optional search, loading/empty states, content and load-more action. open controls width while retaining mounted content; closed content is inert and hidden from assistive technology. onClose requests closure; the host controls state and focus return (demonstrated here). Search uses the existing SearchInput debounce rather than a new instant behavior. onLoadMore requests more data; the host owns paging and requests. title, sectionLabel, emptyStateMessage and labels are configurable; openWidthClass defaults to w-80. Header and EmptyState are also exported subparts. The fixture supplies local list items and bounds height via className, preserving the actual push composition and selection across closing."}}},render:e=>o.jsx(k,{...e})},c={},l={args:{isLoading:!0}},p={args:{isEmpty:!0,emptyStateMessage:"No recent work found"}},m={args:{open:!1}},d={play:async({canvasElement:e,args:n})=>{const t=E(e);await i.click(t.getByRole("button",{name:"Oat drink review"})),t.getByRole("button",{name:"Close"}).focus(),await i.keyboard("{Enter}"),await r(n.onClose).toHaveBeenCalled(),await r(t.getByLabelText("Sidebar visibility")).toHaveTextContent("Closed"),await r(t.queryByRole("button",{name:"Oat drink review"})).not.toBeInTheDocument(),await r(e.querySelector("[inert][aria-hidden='true']")).not.toBeNull(),await r(t.getByRole("button",{name:"Open collection sidebar"})).toHaveFocus(),await i.keyboard("{Enter}"),await r(t.getByLabelText("Selected item")).toHaveTextContent("Oat drink review"),await i.type(t.getByPlaceholderText("Search recent work"),"Cocoa"),await B(()=>r(t.queryByRole("button",{name:"Oat drink review"})).not.toBeInTheDocument(),{timeout:2500}),await r(t.getByRole("button",{name:"Cocoa formulation"})).toBeVisible()}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
