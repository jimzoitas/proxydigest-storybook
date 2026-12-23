import{j as a,r as B}from"./iframe-Dp9CunYc.js";import{P as v}from"./panel-tabs-BSjDZ_rM.js";import{B as R}from"./button-CrshvOzN.js";import{C as S}from"./copy-Av5MZi9e.js";import{S as u}from"./sheet-C7uwRKqt.js";import"./preload-helper-PPVm8Dsz.js";import"./tabber-DmOSM5w6.js";import"./tabs-rail-CkHsxoTY.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-Bwsbg0CO.js";import"./circle-alert-p4EXz87l.js";import"./createLucideIcon-DU9i4hvi.js";import"./triangle-alert-DNPBMCtw.js";import"./indicator-DfmaPyC-.js";import"./tooltip-BQc4FxqC.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DSr-y5Sr.js";import"./ReactStore-BqCUYbdN.js";import"./index-BkFKpZNR.js";import"./index-CHo2YtzX.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DBE8CJDB.js";import"./useIsoLayoutEffect-QOxjTB-R.js";import"./useRenderElement-BMQS2B-O.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DLbvVs2C.js";import"./with-selector-B96TrdsV.js";import"./FloatingRootStore-BCaye518.js";import"./useOpenChangeComplete-Xtsln21q.js";import"./useAnimationFrame-BuJhLcAI.js";import"./useOnMount-CfUXkhXA.js";import"./useTimeout-CmSkCxUl.js";import"./useTransitionStatus-DqvTOJn5.js";import"./store-CdYxoY1W.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CGJqoy0V.js";import"./useBaseUiId-DVRZtKqT.js";import"./safePolygon-tihxrnEv.js";import"./useFocus-BA4Wv5H9.js";import"./usePopupHandleStore-C1_iQK-d.js";import"./FloatingPortalLite-DWEGh3O_.js";import"./usePositioner-gE9mUoWB.js";import"./DirectionContext-BwWkOPBU.js";import"./TabsList-DRGM807Z.js";import"./useControlled-DTC6qiWK.js";import"./CompositeList-DtOTbQgy.js";import"./useCompositeListItem-C9rKeyov.js";import"./CompositeRoot-Bzcu4UOD.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-BaklwHI2.js";import"./useCompositeItem-YWDZImG9.js";import"./inertValue-DmSPlSIX.js";import"./tabs-Cevdlmto.js";import"./arrow-right-BOEs0OTe.js";import"./heading-menu-DqHEwIY2.js";import"./dropdown-menu-CKlU05zw.js";import"./menu-parts-DBWDsZDR.js";import"./chevron-right-BL7Mw1Z8.js";import"./check-DHNDAnMD.js";import"./circle-Ba2JC12j.js";import"./MenuSubmenuTrigger-B76AKyYr.js";import"./ToolbarRootContext-CLb7Wl5a.js";import"./useOpenInteractionType-4VeHqc5Z.js";import"./useValueChanged-Ue9AWlmU.js";import"./useTriggerSwitchTransition-BSakd58q.js";import"./useAnchoredPopupScrollLock-CyA_i-iN.js";import"./getHighlightReason-C1UBmMaJ.js";import"./useTypeahead-DNuW1iff.js";import"./Separator-CAZzBe2v.js";import"./input-BY0pYjyM.js";/* empty css                    */import"./Input-BCbxXYw-.js";import"./useSetFieldFocused-BKaLimBJ.js";import"./MenuList-DgpKt_nZ.js";import"./getPseudoElementBounds-DXhufggt.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-CtWAyGIy.js";import"./useTriggerFocusGuards-mPxyUTgm.js";import"./filter-ChYWPP7G.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DtPWzlXW.js";import"./chevron-down-ZkBR3vRr.js";import"./text-BAjiYMjt.js";import"./useRender-Cukr7Sc1.js";import"./dot-DLGUTF-Y.js";import"./panel-tab-actions-Dzf4agts.js";import"./loader-circle-DHVtqhpk.js";import"./sparkle-CZo3AgRa.js";import"./plus-C14hpwmK.js";import"./sparkles-BOr_EnQn.js";import"./Button-Bn8Tvfyn.js";/* empty css               */import"./x-BEBi45P6.js";import"./DialogRoot-D4viOY6C.js";import"./DialogTrigger-Dy95gGXX.js";const{expect:n,within:b}=__STORYBOOK_MODULE_TEST__;function C(e){const[t,i]=B.useState(e.activeTab);return a.jsx(v,{...e,activeTab:t,onTabChange:i})}const we={title:"Design System Package/PanelTabs",component:v,render:e=>a.jsx(C,{...e}),args:{"aria-label":"Recipe views",activeTab:"ingredients",onTabChange:()=>{},tabsAlignment:"start",appearance:"default",contentSpacing:"compact",listInset:"default",tabActions:a.jsxs(R,{emphasis:"ghost",size:"small",children:[a.jsx(S,{"aria-hidden":!0}),"Copy"]}),tabs:[{value:"ingredients",label:"Ingredients",content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"},{value:"archived",label:"Archived",content:"Old",disabled:!0}]},argTypes:{tabStyle:{control:"inline-radio",options:["underline","segmented","pill"]},tabsAlignment:{control:"inline-radio",options:["start","center"]},appearance:{control:"inline-radio",options:["default","workspace"]},contentSpacing:{control:"inline-radio",options:["compact","none"]},listInset:{control:"inline-radio",options:["default","pane"]}}},c={},m={args:{tabStyle:"pill",appearance:"workspace",tabActions:null},play:async({canvasElement:e})=>{const t=b(e).getByRole("tablist",{name:"Recipe views"});await n(t).toHaveAttribute("data-tabber-kind","pill"),await n(t).toHaveAttribute("data-size","large")}},d={args:{tabStyle:"segmented",appearance:"workspace",tabActions:null},play:async({canvasElement:e})=>{const t=b(e),i=t.getByRole("tablist",{name:"Recipe views"});await n(i).toHaveAttribute("data-tabber-kind","segmented"),await n(t.getByRole("tab",{name:"Ingredients"})).toHaveAttribute("data-selection-emphasis","strong")}},l={args:{"aria-label":"Supplier details",listInset:"pane",activeTab:"general",tabActions:null,tabs:[{value:"general",label:"General",content:a.jsx(u,{children:"Supplier type"})},{value:"catalog",label:"Ingredient catalog",content:a.jsx(u,{children:"Oat flour"})},{value:"contact",label:"Contact",content:a.jsx(u,{children:"Contact details"})}]},play:async({canvasElement:e})=>{const t=b(e),i=t.getByRole("tablist"),s=t.getByRole("tab",{name:"General"}),o=t.getByText("Supplier type"),p=i.getBoundingClientRect();if(p.width){const r=i.parentElement;if(!r)throw new Error("Missing pane tab rail");await n(r.getBoundingClientRect().width).toBeCloseTo(o.getBoundingClientRect().width),await n(r.scrollHeight).toBe(r.clientHeight),await n(s.getBoundingClientRect().left-p.left).toBeCloseTo(parseFloat(getComputedStyle(o).paddingInlineStart))}}},g={args:{tabs:[{value:"ingredients",label:a.jsxs("span",{children:["Recipe",a.jsx("br",{}),"ingredients"]}),content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"}]},play:async({canvasElement:e})=>{const t=b(e),i=t.getByRole("button",{name:"Copy"}),s=t.getByRole("tablist"),o=s.getBoundingClientRect(),p=i.getBoundingClientRect().top;if(await n(o.bottom).toBeLessThanOrEqual(p),o.width>0){const r=s.parentElement;if(!r)throw new Error("The tab list must be inside its row.");const h=r.getBoundingClientRect();await n(o.left).toBeCloseTo(h.left),await n(o.right).toBeCloseTo(h.right);const w=o.bottom-parseFloat(getComputedStyle(s).borderBottomWidth);await Promise.all(t.getAllByRole("tab").map(y=>n(y.getBoundingClientRect().bottom).toBeCloseTo(w)))}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    tabStyle: "pill",
    appearance: "workspace",
    tabActions: null
  },
  play: async ({
    canvasElement
  }) => {
    const list = within(canvasElement).getByRole("tablist", {
      name: "Recipe views"
    });
    await expect(list).toHaveAttribute("data-tabber-kind", "pill");
    await expect(list).toHaveAttribute("data-size", "large");
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    tabStyle: "segmented",
    appearance: "workspace",
    tabActions: null
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByRole("tablist", {
      name: "Recipe views"
    });
    await expect(list).toHaveAttribute("data-tabber-kind", "segmented");
    await expect(canvas.getByRole("tab", {
      name: "Ingredients"
    })).toHaveAttribute("data-selection-emphasis", "strong");
  }
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    "aria-label": "Supplier details",
    listInset: "pane",
    activeTab: "general",
    tabActions: null,
    tabs: [{
      value: "general",
      label: "General",
      content: <SideSheetPaneInset>Supplier type</SideSheetPaneInset>
    }, {
      value: "catalog",
      label: "Ingredient catalog",
      content: <SideSheetPaneInset>Oat flour</SideSheetPaneInset>
    }, {
      value: "contact",
      label: "Contact",
      content: <SideSheetPaneInset>Contact details</SideSheetPaneInset>
    }]
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByRole("tablist");
    const first = canvas.getByRole("tab", {
      name: "General"
    });
    const panel = canvas.getByText("Supplier type");
    const rect = list.getBoundingClientRect();
    if (rect.width) {
      const rail = list.parentElement;
      if (!rail) throw new Error("Missing pane tab rail");
      await expect(rail.getBoundingClientRect().width).toBeCloseTo(panel.getBoundingClientRect().width);
      await expect(rail.scrollHeight).toBe(rail.clientHeight);
      await expect(first.getBoundingClientRect().left - rect.left).toBeCloseTo(parseFloat(getComputedStyle(panel).paddingInlineStart));
    }
  }
}`,...l.parameters?.docs?.source},description:{story:"The rail spans the sheet. Labels and content share the pane inset even when the list scrolls.",...l.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [{
      value: "ingredients",
      label: <span>
            Recipe
            <br />
            ingredients
          </span>,
      content: "Ingredient list"
    }, {
      value: "nutrition",
      label: "Nutrition",
      content: "Nutrition table"
    }]
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const actions = canvas.getByRole("button", {
      name: "Copy"
    });
    const list = canvas.getByRole("tablist");
    const listRect = list.getBoundingClientRect();
    const actionsTop = actions.getBoundingClientRect().top;
    await expect(listRect.bottom).toBeLessThanOrEqual(actionsTop);
    if (listRect.width > 0) {
      const bar = list.parentElement;
      if (!bar) throw new Error("The tab list must be inside its row.");
      const barRect = bar.getBoundingClientRect();
      await expect(listRect.left).toBeCloseTo(barRect.left);
      await expect(listRect.right).toBeCloseTo(barRect.right);
      const dividerTop = listRect.bottom - parseFloat(getComputedStyle(list).borderBottomWidth);
      await Promise.all(canvas.getAllByRole("tab").map(tab => expect(tab.getBoundingClientRect().bottom).toBeCloseTo(dividerTop)));
    }
  }
}`,...g.parameters?.docs?.source}}};const ye=["Playground","PillWorkspace","SegmentedWorkspace","FlushSheet","ActionsBelowTabs"];export{g as ActionsBelowTabs,l as FlushSheet,m as PillWorkspace,c as Playground,d as SegmentedWorkspace,ye as __namedExportsOrder,we as default};
