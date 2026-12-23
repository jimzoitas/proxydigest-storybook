import{j as a,r as B}from"./iframe-jAnSH5Tf.js";import{P as v}from"./panel-tabs-BrWKBRLZ.js";import{B as R}from"./button-CMR99f-2.js";import{C as S}from"./copy-e45F-V1C.js";import{S as u}from"./sheet-AkzL1Erm.js";import"./preload-helper-PPVm8Dsz.js";import"./tabber-DbKfD40B.js";import"./tabs-rail-CUxJcnOO.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-GHYuI6Ks.js";import"./circle-alert-CJJArZ4t.js";import"./createLucideIcon-CJq1-JxC.js";import"./triangle-alert-e2sQS6fA.js";import"./indicator-CgfSfDIM.js";import"./tooltip-EXJ4KwX1.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CwODjWWy.js";import"./ReactStore-DustbCZU.js";import"./index-DFHsCDem.js";import"./index-pMdUYN2d.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CvzF1FHO.js";import"./useIsoLayoutEffect-BVITKmmJ.js";import"./useRenderElement-C_ZqbgEi.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BzxFM3co.js";import"./with-selector--a_eMcZJ.js";import"./FloatingRootStore-DSW6EyrE.js";import"./useOpenChangeComplete-Cm9eEDbO.js";import"./useAnimationFrame-Bh7rBz5_.js";import"./useOnMount-CaB9gnqT.js";import"./useTimeout-DVg2hEoH.js";import"./useTransitionStatus-DT9pWVUa.js";import"./store-BVcPV4cH.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CcYcPtl7.js";import"./useBaseUiId-DYYp32w2.js";import"./safePolygon-Dy1I0ZPv.js";import"./useFocus-DZ0-eU7q.js";import"./usePopupHandleStore-BBsnSqf6.js";import"./FloatingPortalLite-DF3YPkwh.js";import"./usePositioner-BhgEs9Ja.js";import"./DirectionContext-BEZZvgrA.js";import"./TabsList-uXMUNKAz.js";import"./useControlled-BCJz8S52.js";import"./CompositeList-9_kypjgP.js";import"./useCompositeListItem-Cm9nMv8A.js";import"./CompositeRoot-DamUHSpf.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-Dtjz8CUJ.js";import"./useCompositeItem-BZCVr6gI.js";import"./inertValue-GhasL7wX.js";import"./tabs-D2_-fIU1.js";import"./arrow-right-CyzLCeDa.js";import"./heading-menu-C5z__x9B.js";import"./dropdown-menu-D2kj_V7H.js";import"./menu-parts-Cwrx2E89.js";import"./chevron-right-BVvJdZOs.js";import"./check-CvPAwSJL.js";import"./circle-xU6GCKX6.js";import"./MenuSubmenuTrigger-fIcK_CGg.js";import"./ToolbarRootContext-DhkOXRoz.js";import"./useOpenInteractionType-DmKt18za.js";import"./useValueChanged-BYPq1spK.js";import"./useTriggerSwitchTransition-m8K7t8Wt.js";import"./useAnchoredPopupScrollLock-De_kNnqH.js";import"./getHighlightReason-D-J6iSbh.js";import"./useTypeahead-BVmHkhFK.js";import"./Separator--OGmK9qz.js";import"./input-BxrgmV5f.js";/* empty css                    */import"./Input-kKMXNKGc.js";import"./useSetFieldFocused-CgFMXiVt.js";import"./MenuList-aa5ScEvu.js";import"./getPseudoElementBounds-DQ2WBm4_.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-Cv5ZlRZO.js";import"./useTriggerFocusGuards-D_eWzE8U.js";import"./filter-OS5YF77x.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-BrTCDMfb.js";import"./chevron-down-DT0_D9OO.js";import"./text-lrKgaEzz.js";import"./useRender-CqsDVz2V.js";import"./dot-DMcXAs7-.js";import"./panel-tab-actions-B_RPZtuY.js";import"./loader-circle-6XmhMPw4.js";import"./sparkle-KVzYPhxT.js";import"./plus-CMsc90Db.js";import"./sparkles-BwXV7gSR.js";import"./Button-KLXCKG0O.js";/* empty css               */import"./x-BhdnvFCB.js";import"./DialogRoot-YYU5NKe_.js";import"./DialogTrigger-BoKz-Xza.js";const{expect:n,within:b}=__STORYBOOK_MODULE_TEST__;function C(e){const[t,i]=B.useState(e.activeTab);return a.jsx(v,{...e,activeTab:t,onTabChange:i})}const we={title:"Design System Package/PanelTabs",component:v,render:e=>a.jsx(C,{...e}),args:{"aria-label":"Recipe views",activeTab:"ingredients",onTabChange:()=>{},tabsAlignment:"start",appearance:"default",contentSpacing:"compact",listInset:"default",tabActions:a.jsxs(R,{emphasis:"ghost",size:"small",children:[a.jsx(S,{"aria-hidden":!0}),"Copy"]}),tabs:[{value:"ingredients",label:"Ingredients",content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"},{value:"archived",label:"Archived",content:"Old",disabled:!0}]},argTypes:{tabStyle:{control:"inline-radio",options:["underline","segmented","pill"]},tabsAlignment:{control:"inline-radio",options:["start","center"]},appearance:{control:"inline-radio",options:["default","workspace"]},contentSpacing:{control:"inline-radio",options:["compact","none"]},listInset:{control:"inline-radio",options:["default","pane"]}}},c={},m={args:{tabStyle:"pill",appearance:"workspace",tabActions:null},play:async({canvasElement:e})=>{const t=b(e).getByRole("tablist",{name:"Recipe views"});await n(t).toHaveAttribute("data-tabber-kind","pill"),await n(t).toHaveAttribute("data-size","large")}},d={args:{tabStyle:"segmented",appearance:"workspace",tabActions:null},play:async({canvasElement:e})=>{const t=b(e),i=t.getByRole("tablist",{name:"Recipe views"});await n(i).toHaveAttribute("data-tabber-kind","segmented"),await n(t.getByRole("tab",{name:"Ingredients"})).toHaveAttribute("data-selection-emphasis","strong")}},l={args:{"aria-label":"Supplier details",listInset:"pane",activeTab:"general",tabActions:null,tabs:[{value:"general",label:"General",content:a.jsx(u,{children:"Supplier type"})},{value:"catalog",label:"Ingredient catalog",content:a.jsx(u,{children:"Oat flour"})},{value:"contact",label:"Contact",content:a.jsx(u,{children:"Contact details"})}]},play:async({canvasElement:e})=>{const t=b(e),i=t.getByRole("tablist"),s=t.getByRole("tab",{name:"General"}),o=t.getByText("Supplier type"),p=i.getBoundingClientRect();if(p.width){const r=i.parentElement;if(!r)throw new Error("Missing pane tab rail");await n(r.getBoundingClientRect().width).toBeCloseTo(o.getBoundingClientRect().width),await n(r.scrollHeight).toBe(r.clientHeight),await n(s.getBoundingClientRect().left-p.left).toBeCloseTo(parseFloat(getComputedStyle(o).paddingInlineStart))}}},g={args:{tabs:[{value:"ingredients",label:a.jsxs("span",{children:["Recipe",a.jsx("br",{}),"ingredients"]}),content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"}]},play:async({canvasElement:e})=>{const t=b(e),i=t.getByRole("button",{name:"Copy"}),s=t.getByRole("tablist"),o=s.getBoundingClientRect(),p=i.getBoundingClientRect().top;if(await n(o.bottom).toBeLessThanOrEqual(p),o.width>0){const r=s.parentElement;if(!r)throw new Error("The tab list must be inside its row.");const h=r.getBoundingClientRect();await n(o.left).toBeCloseTo(h.left),await n(o.right).toBeCloseTo(h.right);const w=o.bottom-parseFloat(getComputedStyle(s).borderBottomWidth);await Promise.all(t.getAllByRole("tab").map(y=>n(y.getBoundingClientRect().bottom).toBeCloseTo(w)))}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
