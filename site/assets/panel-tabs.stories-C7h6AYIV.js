import{j as a,r as B}from"./iframe-CiOPTJ9N.js";import{P as y}from"./panel-tabs-D4r6IXzx.js";import{B as R}from"./button-Bx0-l0vO.js";import{C as S}from"./copy-D7UvYCqE.js";import{S as b}from"./sheet-ZLTlD4vr.js";import"./preload-helper-PPVm8Dsz.js";import"./tabber-B1Grnrml.js";import"./tabs-rail-B_1XnCVA.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-Ma08_5ex.js";import"./circle-alert-R1isWHXi.js";import"./createLucideIcon-ojCb-Uvu.js";import"./triangle-alert-54GmgxaK.js";import"./indicator-Cm3OrXSF.js";import"./tooltip-Bwx9LwhM.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-5efiVTpq.js";import"./ReactStore-OqrsHnO9.js";import"./index-B6PlyuTu.js";import"./index-C_lpPNCz.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-OgvL0qy-.js";import"./useIsoLayoutEffect-CI2ppurR.js";import"./useRenderElement-4ppdMBZS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-QmTP_9Kj.js";import"./with-selector-Byv5YUP5.js";import"./FloatingRootStore-YRIqWl-c.js";import"./useOpenChangeComplete-m3Xc4xOa.js";import"./useAnimationFrame-D7SiRsDd.js";import"./useOnMount-Bb0TY2a1.js";import"./useTimeout-mjuLVLGk.js";import"./useTransitionStatus-i8vROly5.js";import"./store-BjRqyxrY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BALTNBwG.js";import"./useBaseUiId-DdAjsaWa.js";import"./safePolygon-5cTcYmxi.js";import"./useFocus-kzquajmM.js";import"./usePopupHandleStore-DDA5toM2.js";import"./FloatingPortalLite-Dr3VmTUE.js";import"./usePositioner-DpMNeaQg.js";import"./DirectionContext-36r8GnfH.js";import"./TabsList-Dr2nHNkW.js";import"./useControlled-CnrpnwCz.js";import"./CompositeList-CPlMh-nE.js";import"./useCompositeListItem-BDHB3BNR.js";import"./CompositeRoot-DkmpY9mb.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-xb0H-oM_.js";import"./useCompositeItem-CEZSCZYF.js";import"./inertValue-D7-TYIoG.js";import"./tabs-DJXm6mHB.js";import"./arrow-right-8rjGz_Yl.js";import"./dot-CgcHDBhC.js";import"./panel-tab-actions-DS4ZOAV3.js";import"./Button-BAESSxxJ.js";import"./loader-circle-CrL7M-s4.js";/* empty css               */import"./x-BANXbbhS.js";import"./DialogRoot-BaR6XAks.js";import"./DialogTrigger-BsJyiEF2.js";import"./useOpenInteractionType-DDXmBm1g.js";import"./useValueChanged-C09HQ9i2.js";const{expect:n,within:g}=__STORYBOOK_MODULE_TEST__;function C(e){const[t,o]=B.useState(e.activeTab);return a.jsx(y,{...e,activeTab:t,onTabChange:o})}const Lt={title:"Design System Package/PanelTabs",component:y,render:e=>a.jsx(C,{...e}),args:{"aria-label":"Recipe views",activeTab:"ingredients",onTabChange:()=>{},tabsAlignment:"start",appearance:"default",contentSpacing:"compact",listInset:"default",tabActions:a.jsxs(R,{emphasis:"ghost",size:"small",children:[a.jsx(S,{"aria-hidden":!0}),"Copy"]}),tabs:[{value:"ingredients",label:"Ingredients",content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"},{value:"archived",label:"Archived",content:"Old",disabled:!0}]},argTypes:{tabStyle:{control:"inline-radio",options:["underline","segmented","pill"]},tabsAlignment:{control:"inline-radio",options:["start","center"]},appearance:{control:"inline-radio",options:["default","workspace"]},contentSpacing:{control:"inline-radio",options:["compact","none"]},listInset:{control:"inline-radio",options:["default","pane"]}}},c={},p={args:{tabStyle:"pill",appearance:"workspace",tabActions:null},play:async({canvasElement:e})=>{const t=g(e).getByRole("tablist",{name:"Recipe views"});await n(t).toHaveAttribute("data-tabber-kind","pill"),await n(t).toHaveAttribute("data-size","large")}},m={args:{tabStyle:"segmented",appearance:"workspace",tabActions:null},play:async({canvasElement:e})=>{const t=g(e),o=t.getByRole("tablist",{name:"Recipe views"});await n(o).toHaveAttribute("data-tabber-kind","segmented"),await n(t.getByRole("tab",{name:"Ingredients"})).toHaveAttribute("data-selection-emphasis","strong")}},l={args:{"aria-label":"Supplier details",listInset:"pane",activeTab:"general",tabActions:null,tabs:[{value:"general",label:"General",content:a.jsx(b,{children:"Supplier type"})},{value:"catalog",label:"Ingredient catalog",content:a.jsx(b,{children:"Oat flour"})},{value:"contact",label:"Contact",content:a.jsx(b,{children:"Contact details"})}]},play:async({canvasElement:e})=>{const t=g(e),o=t.getByRole("tablist"),s=t.getByRole("tab",{name:"General"}),i=t.getByText("Supplier type"),r=o.getBoundingClientRect();r.width&&(await n(r.width).toBeCloseTo(i.getBoundingClientRect().width),await n(s.getBoundingClientRect().left-r.left).toBeCloseTo(parseFloat(getComputedStyle(i).paddingInlineStart)))}},d={args:{tabs:[{value:"ingredients",label:a.jsxs("span",{children:["Recipe",a.jsx("br",{}),"ingredients"]}),content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"}]},play:async({canvasElement:e})=>{const t=g(e),o=t.getByRole("button",{name:"Copy"}),s=t.getByRole("tablist"),i=s.getBoundingClientRect(),r=o.getBoundingClientRect().top;if(await n(i.bottom).toBeLessThanOrEqual(r),i.width>0){const u=s.parentElement;if(!u)throw new Error("The tab list must be inside its row.");const v=u.getBoundingClientRect();await n(i.left).toBeCloseTo(v.left),await n(i.right).toBeCloseTo(v.right);const h=i.bottom-parseFloat(getComputedStyle(s).borderBottomWidth);await Promise.all(t.getAllByRole("tab").map(w=>n(w.getBoundingClientRect().bottom).toBeCloseTo(h)))}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
