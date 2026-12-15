import{j as n,r as B}from"./iframe-BsAl6Sa_.js";import{P as h}from"./panel-tabs-BL7eXzdE.js";import{B as R}from"./button-Boz-g-t0.js";import{C as S}from"./copy-P-HleYU-.js";import{S as d}from"./sheet-B6uCjj6J.js";import"./preload-helper-PPVm8Dsz.js";import"./tabber-Bbd5eylw.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-BG3IyeT9.js";import"./circle-alert-DZxMWjp2.js";import"./createLucideIcon-EFLhlGgX.js";import"./triangle-alert-Xng7pcr2.js";import"./indicator-cTGK9osh.js";import"./TabsList-C9qaEZyr.js";import"./useControlled-rr0lp921.js";import"./useIsoLayoutEffect-M-4Wpauv.js";import"./useRenderElement-gHkvd7fG.js";import"./CompositeList-D8hnLZk9.js";import"./useCompositeListItem-BZXHJN1L.js";import"./reason-parts-DqKsdC5t.js";import"./owner-CvMgaIeV.js";import"./useBaseUiId-0TWKCUhR.js";import"./CompositeRoot-Bo9Uj5Z1.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./useButton-x1zgUIn0.js";import"./formatErrorMessage-ChoxhDD1.js";import"./DirectionContext-DV8-hmN6.js";import"./useCompositeItem-DZw9fRZB.js";import"./inertValue-BuS5X-bJ.js";import"./useOpenChangeComplete-DtN4XdSP.js";import"./index-CzcO0qz7.js";import"./index-B9TONg8Z.js";import"./useAnimationFrame-gSJXAqu9.js";import"./useOnMount-DYUkjYsl.js";import"./useTransitionStatus-gHQJ3Dxh.js";import"./tabs-BwFPZse2.js";import"./arrow-right-DVM6dyvK.js";import"./dot-D7Ki-Cdj.js";import"./panel-tab-actions-CDOvOg7X.js";import"./Button-BzUGCNZ4.js";import"./loader-circle-0Cnn71lR.js";/* empty css               */import"./x-BX3e9e0i.js";import"./DialogRoot-DTEt-ALF.js";import"./ReactStore-DQDyePqS.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BgeSxt39.js";import"./with-selector-DlUVWgFH.js";import"./DialogTrigger-BcjUYcAP.js";import"./useOpenInteractionType-DYFXQBf0.js";import"./useTimeout-C1qVtmOK.js";import"./useValueAsRef-DSRaxZ7I.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CKZRaLpI.js";import"./useValueChanged-2gSlFyzD.js";import"./store-SMXkMIgy.js";import"./usePopupHandleStore-BVmake-6.js";const{expect:o,within:g}=__STORYBOOK_MODULE_TEST__;function w(e){const[t,i]=B.useState(e.activeTab);return n.jsx(h,{...e,activeTab:t,onTabChange:i})}const Ot={title:"Design System Package/PanelTabs",component:h,render:e=>n.jsx(w,{...e}),args:{"aria-label":"Recipe views",activeTab:"ingredients",onTabChange:()=>{},tabsAlignment:"start",appearance:"default",contentSpacing:"compact",listInset:"default",tabActions:n.jsxs(R,{emphasis:"ghost",size:"small",children:[n.jsx(S,{"aria-hidden":!0}),"Copy"]}),tabs:[{value:"ingredients",label:"Ingredients",content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"},{value:"archived",label:"Archived",content:"Old",disabled:!0}]},argTypes:{tabStyle:{control:"inline-radio",options:["underline","segmented"]},tabsAlignment:{control:"inline-radio",options:["start","center"]},appearance:{control:"inline-radio",options:["default","workspace"]},contentSpacing:{control:"inline-radio",options:["compact","none"]},listInset:{control:"inline-radio",options:["default","pane"]}}},c={},p={args:{tabStyle:"segmented",appearance:"workspace",tabActions:null},play:async({canvasElement:e})=>{const t=g(e),i=t.getByRole("tablist",{name:"Recipe views"});await o(i).toHaveAttribute("data-tabber-kind","segmented"),await o(t.getByRole("tab",{name:"Ingredients"})).toHaveAttribute("data-selection-emphasis","strong")}},l={args:{"aria-label":"Supplier details",listInset:"pane",activeTab:"general",tabActions:null,tabs:[{value:"general",label:"General",content:n.jsx(d,{children:"Supplier type"})},{value:"catalog",label:"Ingredient catalog",content:n.jsx(d,{children:"Oat flour"})},{value:"contact",label:"Contact",content:n.jsx(d,{children:"Contact details"})}]},play:async({canvasElement:e})=>{const t=g(e),i=t.getByRole("tablist"),s=t.getByRole("tab",{name:"General"}),a=t.getByText("Supplier type"),r=i.getBoundingClientRect();r.width&&(await o(r.width).toBeCloseTo(a.getBoundingClientRect().width),await o(s.getBoundingClientRect().left-r.left).toBeCloseTo(parseFloat(getComputedStyle(a).paddingInlineStart)))}},m={args:{tabs:[{value:"ingredients",label:n.jsxs("span",{children:["Recipe",n.jsx("br",{}),"ingredients"]}),content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"}]},play:async({canvasElement:e})=>{const t=g(e),i=t.getByRole("button",{name:"Copy"}),s=t.getByRole("tablist"),a=s.getBoundingClientRect(),r=i.getBoundingClientRect().top;if(await o(a.bottom).toBeLessThanOrEqual(r),a.width>0){const b=s.parentElement;if(!b)throw new Error("The tab list must be inside its row.");const u=b.getBoundingClientRect();await o(a.left).toBeCloseTo(u.left),await o(a.right).toBeCloseTo(u.right);const v=a.bottom-parseFloat(getComputedStyle(s).borderBottomWidth);await Promise.all(t.getAllByRole("tab").map(y=>o(y.getBoundingClientRect().bottom).toBeCloseTo(v)))}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source},description:{story:"Place the tab bar directly in the flush sheet. Only the panel body is inset.",...l.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}};const kt=["Playground","SegmentedWorkspace","FlushSheet","ActionsBelowTabs"];export{m as ActionsBelowTabs,l as FlushSheet,c as Playground,p as SegmentedWorkspace,kt as __namedExportsOrder,Ot as default};
