import{j as a,r as B}from"./iframe-tkSE8R2S.js";import{P as y}from"./panel-tabs-DkT1u34L.js";import{B as R}from"./button-CJTN1j3p.js";import{C as S}from"./copy-CpArS4bL.js";import{S as b}from"./sheet-DfXxpWAW.js";import"./preload-helper-PPVm8Dsz.js";import"./tabber-D9ABEZc0.js";import"./tabs-rail-CPVRRV9O.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-BUM7o0TZ.js";import"./circle-alert-CAXBvtIw.js";import"./createLucideIcon-CQ4B5uoQ.js";import"./triangle-alert-pIiMClw8.js";import"./indicator-Dnv4_O9v.js";import"./tooltip-1PaIY64H.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-ARYLNEwS.js";import"./ReactStore-5DUlWmgW.js";import"./index-J3pbaz_4.js";import"./index-Bi3LR-Xh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CDEVYBDw.js";import"./useIsoLayoutEffect-2lx47PWU.js";import"./useRenderElement-BmzAvjTt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-iTkmfoEE.js";import"./with-selector-BWy4DM2b.js";import"./FloatingRootStore-Cf9vtH4k.js";import"./useOpenChangeComplete-BKqPLO7I.js";import"./useAnimationFrame-lWsQjhJJ.js";import"./useOnMount-aVdxNjhU.js";import"./useTimeout-ClEssGrW.js";import"./useTransitionStatus-DqNNCkYo.js";import"./store-C3pMpe-n.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BWTBGuur.js";import"./useBaseUiId-B1vqLJrY.js";import"./safePolygon-CC8xAT_0.js";import"./useFocus-Du_ZjF7u.js";import"./usePopupHandleStore-BwG6kJlt.js";import"./FloatingPortalLite-BgnvlD7g.js";import"./usePositioner-6G-dieY4.js";import"./DirectionContext-DXRsYGcm.js";import"./TabsList-DvoVooyr.js";import"./useControlled-D3Q0lFcc.js";import"./CompositeList-B0yUgCHw.js";import"./useCompositeListItem-BfuhGRNU.js";import"./CompositeRoot-BuPfbb1I.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-Co16DyAs.js";import"./useCompositeItem-B80qE9nN.js";import"./inertValue-P89GhFlI.js";import"./tabs-DFEiANn1.js";import"./arrow-right-untW2YbY.js";import"./dot-DiHAIlZh.js";import"./panel-tab-actions-C7JypYJD.js";import"./Button-BNZ5ugdf.js";import"./loader-circle-xu53VoxH.js";/* empty css               */import"./x-3ak13Jp0.js";import"./DialogRoot-CA-QcoCq.js";import"./DialogTrigger-BthkXgpb.js";import"./useOpenInteractionType-TWdx80wI.js";import"./useValueChanged-DlU8on5t.js";const{expect:n,within:g}=__STORYBOOK_MODULE_TEST__;function C(e){const[t,o]=B.useState(e.activeTab);return a.jsx(y,{...e,activeTab:t,onTabChange:o})}const Lt={title:"Design System Package/PanelTabs",component:y,render:e=>a.jsx(C,{...e}),args:{"aria-label":"Recipe views",activeTab:"ingredients",onTabChange:()=>{},tabsAlignment:"start",appearance:"default",contentSpacing:"compact",listInset:"default",tabActions:a.jsxs(R,{emphasis:"ghost",size:"small",children:[a.jsx(S,{"aria-hidden":!0}),"Copy"]}),tabs:[{value:"ingredients",label:"Ingredients",content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"},{value:"archived",label:"Archived",content:"Old",disabled:!0}]},argTypes:{tabStyle:{control:"inline-radio",options:["underline","segmented","pill"]},tabsAlignment:{control:"inline-radio",options:["start","center"]},appearance:{control:"inline-radio",options:["default","workspace"]},contentSpacing:{control:"inline-radio",options:["compact","none"]},listInset:{control:"inline-radio",options:["default","pane"]}}},c={},p={args:{tabStyle:"pill",appearance:"workspace",tabActions:null},play:async({canvasElement:e})=>{const t=g(e).getByRole("tablist",{name:"Recipe views"});await n(t).toHaveAttribute("data-tabber-kind","pill"),await n(t).toHaveAttribute("data-size","large")}},m={args:{tabStyle:"segmented",appearance:"workspace",tabActions:null},play:async({canvasElement:e})=>{const t=g(e),o=t.getByRole("tablist",{name:"Recipe views"});await n(o).toHaveAttribute("data-tabber-kind","segmented"),await n(t.getByRole("tab",{name:"Ingredients"})).toHaveAttribute("data-selection-emphasis","strong")}},l={args:{"aria-label":"Supplier details",listInset:"pane",activeTab:"general",tabActions:null,tabs:[{value:"general",label:"General",content:a.jsx(b,{children:"Supplier type"})},{value:"catalog",label:"Ingredient catalog",content:a.jsx(b,{children:"Oat flour"})},{value:"contact",label:"Contact",content:a.jsx(b,{children:"Contact details"})}]},play:async({canvasElement:e})=>{const t=g(e),o=t.getByRole("tablist"),s=t.getByRole("tab",{name:"General"}),i=t.getByText("Supplier type"),r=o.getBoundingClientRect();r.width&&(await n(r.width).toBeCloseTo(i.getBoundingClientRect().width),await n(s.getBoundingClientRect().left-r.left).toBeCloseTo(parseFloat(getComputedStyle(i).paddingInlineStart)))}},d={args:{tabs:[{value:"ingredients",label:a.jsxs("span",{children:["Recipe",a.jsx("br",{}),"ingredients"]}),content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"}]},play:async({canvasElement:e})=>{const t=g(e),o=t.getByRole("button",{name:"Copy"}),s=t.getByRole("tablist"),i=s.getBoundingClientRect(),r=o.getBoundingClientRect().top;if(await n(i.bottom).toBeLessThanOrEqual(r),i.width>0){const u=s.parentElement;if(!u)throw new Error("The tab list must be inside its row.");const v=u.getBoundingClientRect();await n(i.left).toBeCloseTo(v.left),await n(i.right).toBeCloseTo(v.right);const h=i.bottom-parseFloat(getComputedStyle(s).borderBottomWidth);await Promise.all(t.getAllByRole("tab").map(w=>n(w.getBoundingClientRect().bottom).toBeCloseTo(h)))}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
      await expect(rect.width).toBeCloseTo(panel.getBoundingClientRect().width);
      await expect(first.getBoundingClientRect().left - rect.left).toBeCloseTo(parseFloat(getComputedStyle(panel).paddingInlineStart));
    }
  }
}`,...l.parameters?.docs?.source},description:{story:"Place the tab bar directly in the flush sheet. Only the panel body is inset.",...l.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};const qt=["Playground","PillWorkspace","SegmentedWorkspace","FlushSheet","ActionsBelowTabs"];export{d as ActionsBelowTabs,l as FlushSheet,p as PillWorkspace,c as Playground,m as SegmentedWorkspace,qt as __namedExportsOrder,Lt as default};
