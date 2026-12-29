import{j as a,r as B}from"./iframe-eRYvOw86.js";import{P as v}from"./panel-tabs-BXNAyszP.js";import{B as R}from"./button-T9hElIo5.js";import{C as S}from"./copy-B9-EoTdv.js";import{S as u}from"./sheet-Dw4NP0CR.js";import"./preload-helper-PPVm8Dsz.js";import"./tabber-DlAFPcDO.js";import"./tabs-rail-BItg1JZy.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-C-vewyNE.js";import"./circle-alert-B9DQP6AS.js";import"./createLucideIcon-Bs1u60wE.js";import"./triangle-alert-Dh0vcOiw.js";import"./indicator-D6bFQZT-.js";import"./tooltip-BABhjeze.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-FewZ-dIl.js";import"./ReactStore-B28Qn3cC.js";import"./index-pX3PtzFR.js";import"./index-Cut7TVVc.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BVRH_-Gm.js";import"./useIsoLayoutEffect-BQZ1XA5L.js";import"./useRenderElement-vnBGb2Z-.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CgTEqoyK.js";import"./with-selector-BQugqNFU.js";import"./FloatingRootStore-B-zDFNG9.js";import"./useOpenChangeComplete-CuCfZQ_w.js";import"./useAnimationFrame-HZjBZgyl.js";import"./useOnMount-ZHsuRraI.js";import"./useTimeout-DsJP0p7K.js";import"./useTransitionStatus-R4AAsuWI.js";import"./store-DPNfrg8V.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-LVfBWa3I.js";import"./useBaseUiId-BjyiwiDb.js";import"./safePolygon-DhmV_mLk.js";import"./useFocus-d4S-Bua9.js";import"./usePopupHandleStore-CTial31r.js";import"./FloatingPortalLite-VD2AYGWU.js";import"./usePositioner-B7_Ax7nQ.js";import"./DirectionContext-nbmJR6IC.js";import"./TabsList-BuSFKZS9.js";import"./useControlled-BsRZdy4-.js";import"./CompositeList-3c8T0GBJ.js";import"./useCompositeListItem-DGNYRdpi.js";import"./CompositeRoot-CRSxsRZs.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-CamXUw3F.js";import"./useCompositeItem-CUif57Fl.js";import"./inertValue-gkMjGiqx.js";import"./tabs-C-HEyuoj.js";import"./arrow-right-CL7HT_dh.js";import"./heading-menu-BYDWJN6u.js";import"./dropdown-menu-Cj_I0sva.js";import"./menu-parts-C-gp7Ir_.js";import"./chevron-right-DCkGveGD.js";import"./check-DA-jlwii.js";import"./circle-BU4vaz9M.js";import"./MenuSubmenuTrigger-COKULYeQ.js";import"./ToolbarRootContext-D2Hf5Kdy.js";import"./useOpenInteractionType-eligYheW.js";import"./useValueChanged-DX_JfOQS.js";import"./useTriggerSwitchTransition-BUjXAMQy.js";import"./useAnchoredPopupScrollLock-BKQLPNbk.js";import"./getHighlightReason-eHwCWYM1.js";import"./useTypeahead-C__x6tzB.js";import"./Separator-B5CGDnqM.js";import"./input-C6k-8O0F.js";/* empty css                    */import"./Input-DhIDLepN.js";import"./useSetFieldFocused-DOp7jiMv.js";import"./MenuList-JNieJUhy.js";import"./getPseudoElementBounds-dpKVgkdv.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-BT4Mmlew.js";import"./useTriggerFocusGuards-BMFwRuDj.js";import"./filter-DOnfwIQ2.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DcpgXbE_.js";import"./chevron-down-BSI7D47D.js";import"./text-DNljDMgW.js";import"./useRender-CsxgYUPR.js";import"./dot-B5-6lG2Q.js";import"./panel-tab-actions-CDLcBA8D.js";import"./loader-circle-DUK9XLgS.js";import"./sparkle-8ipeq0B7.js";import"./plus-BPTtNweN.js";import"./sparkles-CNM3cXaf.js";import"./Button-CmmZCCVx.js";/* empty css               */import"./x-xHHy__qQ.js";import"./DialogRoot-C4dP1tJD.js";import"./DialogTrigger-B91BhoLY.js";const{expect:n,within:b}=__STORYBOOK_MODULE_TEST__;function C(e){const[t,i]=B.useState(e.activeTab);return a.jsx(v,{...e,activeTab:t,onTabChange:i})}const we={title:"Design System Package/PanelTabs",component:v,render:e=>a.jsx(C,{...e}),args:{"aria-label":"Recipe views",activeTab:"ingredients",onTabChange:()=>{},tabsAlignment:"start",appearance:"default",contentSpacing:"compact",listInset:"default",tabActions:a.jsxs(R,{emphasis:"ghost",size:"small",children:[a.jsx(S,{"aria-hidden":!0}),"Copy"]}),tabs:[{value:"ingredients",label:"Ingredients",content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"},{value:"archived",label:"Archived",content:"Old",disabled:!0}]},argTypes:{tabStyle:{control:"inline-radio",options:["underline","segmented","pill"]},tabsAlignment:{control:"inline-radio",options:["start","center"]},appearance:{control:"inline-radio",options:["default","workspace"]},contentSpacing:{control:"inline-radio",options:["compact","none"]},listInset:{control:"inline-radio",options:["default","pane"]}}},c={},m={args:{tabStyle:"pill",appearance:"workspace",tabActions:null},play:async({canvasElement:e})=>{const t=b(e).getByRole("tablist",{name:"Recipe views"});await n(t).toHaveAttribute("data-tabber-kind","pill"),await n(t).toHaveAttribute("data-size","large")}},d={args:{tabStyle:"segmented",appearance:"workspace",tabActions:null},play:async({canvasElement:e})=>{const t=b(e),i=t.getByRole("tablist",{name:"Recipe views"});await n(i).toHaveAttribute("data-tabber-kind","segmented"),await n(t.getByRole("tab",{name:"Ingredients"})).toHaveAttribute("data-selection-emphasis","strong")}},l={args:{"aria-label":"Supplier details",listInset:"pane",activeTab:"general",tabActions:null,tabs:[{value:"general",label:"General",content:a.jsx(u,{children:"Supplier type"})},{value:"catalog",label:"Ingredient catalog",content:a.jsx(u,{children:"Oat flour"})},{value:"contact",label:"Contact",content:a.jsx(u,{children:"Contact details"})}]},play:async({canvasElement:e})=>{const t=b(e),i=t.getByRole("tablist"),s=t.getByRole("tab",{name:"General"}),o=t.getByText("Supplier type"),p=i.getBoundingClientRect();if(p.width){const r=i.parentElement;if(!r)throw new Error("Missing pane tab rail");await n(r.getBoundingClientRect().width).toBeCloseTo(o.getBoundingClientRect().width),await n(r.scrollHeight).toBe(r.clientHeight),await n(s.getBoundingClientRect().left-p.left).toBeCloseTo(parseFloat(getComputedStyle(o).paddingInlineStart))}}},g={args:{tabs:[{value:"ingredients",label:a.jsxs("span",{children:["Recipe",a.jsx("br",{}),"ingredients"]}),content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"}]},play:async({canvasElement:e})=>{const t=b(e),i=t.getByRole("button",{name:"Copy"}),s=t.getByRole("tablist"),o=s.getBoundingClientRect(),p=i.getBoundingClientRect().top;if(await n(o.bottom).toBeLessThanOrEqual(p),o.width>0){const r=s.parentElement;if(!r)throw new Error("The tab list must be inside its row.");const h=r.getBoundingClientRect();await n(o.left).toBeCloseTo(h.left),await n(o.right).toBeCloseTo(h.right);const w=o.bottom-parseFloat(getComputedStyle(s).borderBottomWidth);await Promise.all(t.getAllByRole("tab").map(y=>n(y.getBoundingClientRect().bottom).toBeCloseTo(w)))}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
