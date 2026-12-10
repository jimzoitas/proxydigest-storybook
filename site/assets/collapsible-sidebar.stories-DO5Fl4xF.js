import{j as o,r as s}from"./iframe-BOeViK3F.js";/* empty css                      */import{B as E}from"./button-CT7844Rp.js";import{C as R}from"./collapsible-sidebar-CRH_nhDg.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Bj95RXaa.js";import"./useRender-DHS8OZvd.js";import"./useRenderElement-CunoHyVm.js";import"./Indicator-BgGh7oT7.js";import"./cn-a2cGjBH1.js";import"./Button-DbLw-6Za.js";import"./useButton-u_f0FtJ1.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BWamCV5m.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Cs7xFb2i.js";import"./createLucideIcon-CnpZjl7h.js";import"./numeric-defaults-CmUSL4q5.js";import"./search-field-Dk7I-Khd.js";import"./input-DFv0RsGo.js";import"./field-presentation-CXM5guLK.js";/* empty css                    */import"./index.module-CJO1BYfT.js";import"./useTranslation-DjswYjcp.js";import"./search-houLwEGh.js";import"./ProxyLoader-DI58xZUh.js";import"./Typography-B6vSFacn.js";import"./tooltip-DFSsSbz1.js";/* empty css                 */import"./overlay-anchored-cijCEVFC.js";import"./TooltipProvider-zPAvEE7P.js";import"./ReactStore-D_vRC_4r.js";import"./index-EhnpiE3I.js";import"./index-BLA9hec2.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DJ6yU_Kx.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BKmzl7DZ.js";import"./with-selector-iPJOBHOF.js";import"./FloatingRootStore-D09T-XRi.js";import"./useOpenChangeComplete-DJzH64cT.js";import"./useAnimationFrame-DhG3GlBo.js";import"./useOnMount-CNo1-Rxv.js";import"./useTimeout-D_AVHOK7.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DtgshQTz.js";import"./store-DTE3N7o8.js";import"./useValueAsRef-B52oWguO.js";import"./useBaseUiId-BtN52xcA.js";import"./safePolygon-Cibno8HQ.js";import"./useFocus-Bg9Wm5bs.js";import"./usePopupHandleStore-C18nUEdA.js";import"./FloatingPortalLite-BiS6jvvx.js";import"./usePositioner-BD5FmkfV.js";import"./DirectionContext--eRjRrIC.js";import"./as-child-button-CInJR-hV.js";import"./overlay-events-CqLvtqRl.js";/* empty css                            */import"./PopoverPopup-psCsgXs2.js";import"./useTriggerFocusGuards-tYlPl1Ne.js";import"./useOpenInteractionType-BfmA0C81.js";import"./useValueChanged-PJHAD-Tr.js";import"./inertValue-CNgW5Qnh.js";import"./useTriggerSwitchTransition-QxGbXwZy.js";import"./useAnchoredPopupScrollLock-BmIWICKo.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C_OomFCv.js";import"./PreviewCardPopup-CyphVQhl.js";import"./use-group-length-BJdGVeZi.js";import"./x-DUIzNqsq.js";import"./message-square-BnVklso6.js";const{expect:t,fn:v,userEvent:c,waitFor:x,within:f}=__STORYBOOK_MODULE_TEST__;function C(e){const[n,a]=s.useState(e.open),[l,p]=s.useState(e.searchValue??""),[r,d]=s.useState(!1),[y,k]=s.useState(""),S=s.useRef(null);s.useEffect(()=>a(e.open),[e.open]),s.useEffect(()=>p(e.searchValue??""),[e.searchValue]);const B=["Oat drink review","Cocoa formulation",...r?["Citrus beverage"]:[]].filter(i=>i.toLowerCase().includes(l.toLowerCase()));return o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(E,{ref:S,onClick:()=>a(!0),children:"Open collection sidebar"}),o.jsxs("div",{className:"pf-story-collapsible-sidebar-frame",children:[o.jsx(R,{...e,open:n,className:"pf-story-collapsible-sidebar-sidebar",searchValue:l,onSearchChange:i=>{p(i),e.onSearchChange?.(i)},isEmpty:e.isEmpty||B.length===0,hasMore:e.hasMore&&!r,onLoadMore:()=>{d(!0),e.onLoadMore?.()},onClose:()=>{a(!1),e.onClose?.(),S.current?.focus()},children:B.map(i=>o.jsx(E,{variant:"ghost",className:"pf-story-collapsible-sidebar-nav-item",onClick:()=>k(i),children:i},i))}),o.jsxs("main",{className:"pf-story-collapsible-sidebar-split-content",children:[o.jsx("h2",{className:"pf-story-heading-weight",children:"Page content"}),o.jsx("p",{children:"The sidebar keeps its existing push behavior."}),o.jsx("output",{"aria-label":"Selected item",children:y||"No item selected"})]})]}),o.jsx("output",{"aria-label":"Sidebar visibility",children:n?"Open":"Closed"})]})}const Je={title:"Patterns/Collection Sidebar",component:R,tags:["autodocs"],args:{open:!0,title:"Recent work",searchValue:"",searchPlaceholder:"Search recent work",isLoading:!1,isEmpty:!1,sectionLabel:"Recent items",hasMore:!0,onClose:v(),onSearchChange:v(),onLoadMore:v()},argTypes:{open:{control:"boolean"},openWidth:{control:"inline-radio",options:["medium","large"]},title:{control:"text"},searchValue:{control:"text"},searchPlaceholder:{control:"text"},isLoading:{control:"boolean"},isEmpty:{control:"boolean"},emptyStateMessage:{control:"text"},sectionLabel:{control:"text"},hasMore:{control:"boolean"},loadMoreLabel:{control:"text"},openWidthClass:{control:"text"},children:{control:!1},emptyStateIcon:{control:!1},className:{control:!1},headerClassName:{control:"text"}},parameters:{docs:{description:{component:"CollapsibleSidebar hosts a searchable list with optional loading, empty and load-more states. The host controls open, focus return, the search query and paging. The default medium width is 20rem. Specifications uses the large width of 24rem, capped to the available space. The openWidthClass prop accepts a custom width for existing callers. Closing retains mounted content and selection, hides the panel from assistive technology and removes it from the tab order."}}},render:e=>o.jsx(C,{...e})},m={},u={render:e=>o.jsxs("div",{className:"pf-story-grid",children:[o.jsx("section",{"aria-label":"Medium sidebar",children:o.jsx(C,{...e,title:"Recent work (medium)",openWidth:void 0})}),o.jsx("section",{"aria-label":"Large sidebar",children:o.jsx(C,{...e,title:"Specifications (large)",openWidth:"large"})})]}),argTypes:{openWidth:{control:!1},openWidthClass:{control:!1}},play:async({canvasElement:e})=>{const n=f(e),a=n.getByRole("region",{name:"Medium sidebar"}).querySelector("[data-open-width=medium]"),l=n.getByRole("region",{name:"Large sidebar"}),p=f(l),r=l.querySelector("[data-open-width=large]");if(!a||!r?.parentElement)throw new Error("Expected both sidebar width presets in their frames");if(await t(a).toHaveAttribute("aria-hidden","false"),await t(r).toHaveAttribute("aria-hidden","false"),await c.click(p.getByRole("button",{name:"Close"})),await t(r).toHaveAttribute("inert"),await t(r).toHaveAttribute("aria-hidden","true"),r.getClientRects().length&&await x(()=>t(r.clientWidth).toBe(0)),await t(p.getByRole("button",{name:"Open collection sidebar"})).toHaveFocus(),await c.keyboard("{Enter}"),await t(r).not.toHaveAttribute("inert"),await t(r).toHaveAttribute("aria-hidden","false"),await t(r).toHaveAttribute("data-open-width","large"),r.getClientRects().length){const d=parseFloat(getComputedStyle(e.ownerDocument.documentElement).fontSize),y=Math.min(24*d,r.parentElement.clientWidth);await t(parseFloat(getComputedStyle(a).width)).toBeCloseTo(20*d),await x(()=>{t(parseFloat(getComputedStyle(r).width)).toBeCloseTo(y)})}}},h={args:{isLoading:!0}},b={args:{isEmpty:!0,emptyStateMessage:"No recent work found"}},g={args:{open:!1}},w={play:async({canvasElement:e,args:n})=>{const a=f(e);await c.click(a.getByRole("button",{name:"Oat drink review"})),a.getByRole("button",{name:"Close"}).focus(),await c.keyboard("{Enter}"),await t(n.onClose).toHaveBeenCalled(),await t(a.getByLabelText("Sidebar visibility")).toHaveTextContent("Closed"),await t(a.queryByRole("button",{name:"Oat drink review"})).not.toBeInTheDocument(),await t(e.querySelector("[inert][aria-hidden='true']")).not.toBeNull(),await t(a.getByRole("button",{name:"Open collection sidebar"})).toHaveFocus(),await c.keyboard("{Enter}"),await t(a.getByLabelText("Selected item")).toHaveTextContent("Oat drink review"),await c.type(a.getByPlaceholderText("Search recent work"),"Cocoa"),await x(()=>t(a.queryByRole("button",{name:"Oat drink review"})).not.toBeInTheDocument(),{timeout:2500}),await t(a.getByRole("button",{name:"Cocoa formulation"})).toBeVisible()}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-story-grid">
      <section aria-label="Medium sidebar">
        <Example {...args} title="Recent work (medium)" openWidth={undefined} />
      </section>
      <section aria-label="Large sidebar">
        <Example {...args} title="Specifications (large)" openWidth="large" />
      </section>
    </div>,
  argTypes: {
    openWidth: {
      control: false
    },
    openWidthClass: {
      control: false
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const medium = canvas.getByRole("region", {
      name: "Medium sidebar"
    }).querySelector("[data-open-width=medium]");
    const large = canvas.getByRole("region", {
      name: "Large sidebar"
    });
    const example = within(large);
    const sidebar = large.querySelector("[data-open-width=large]");
    if (!medium || !sidebar?.parentElement) {
      throw new Error("Expected both sidebar width presets in their frames");
    }
    await expect(medium).toHaveAttribute("aria-hidden", "false");
    await expect(sidebar).toHaveAttribute("aria-hidden", "false");
    await userEvent.click(example.getByRole("button", {
      name: "Close"
    }));
    await expect(sidebar).toHaveAttribute("inert");
    await expect(sidebar).toHaveAttribute("aria-hidden", "true");
    if (sidebar.getClientRects().length) {
      await waitFor(() => expect(sidebar.clientWidth).toBe(0));
    }
    await expect(example.getByRole("button", {
      name: "Open collection sidebar"
    })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(sidebar).not.toHaveAttribute("inert");
    await expect(sidebar).toHaveAttribute("aria-hidden", "false");
    await expect(sidebar).toHaveAttribute("data-open-width", "large");
    // Portable stories exercise interaction in jsdom. Canvas also measures layout.
    if (sidebar.getClientRects().length) {
      const rem = parseFloat(getComputedStyle(canvasElement.ownerDocument.documentElement).fontSize);
      const largeWidth = Math.min(24 * rem, sidebar.parentElement.clientWidth);
      await expect(parseFloat(getComputedStyle(medium).width)).toBeCloseTo(20 * rem);
      await waitFor(() => {
        expect(parseFloat(getComputedStyle(sidebar).width)).toBeCloseTo(largeWidth);
      });
    }
  }
}`,...u.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    isLoading: true
  }
}`,...h.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    isEmpty: true,
    emptyStateMessage: "No recent work found"
  }
}`,...b.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    open: false
  }
}`,...g.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}};const Xe=["Playground","OpenWidths","Loading","Empty","Closed","KeyboardAndSearch"];export{g as Closed,b as Empty,w as KeyboardAndSearch,h as Loading,u as OpenWidths,m as Playground,Xe as __namedExportsOrder,Je as default};
