import{j as n,r as B}from"./iframe-EhZ2EXND.js";import{P as h}from"./panel-tabs-ByfeAyad.js";import{B as R}from"./button-BXA1qEC9.js";import{C as S}from"./copy-DJ9qrWBF.js";import{S as d}from"./sheet-DfmpZDCZ.js";import"./preload-helper-PPVm8Dsz.js";import"./tabber-D2_4YY-Q.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-D6Hon4K5.js";import"./circle-alert-CNVAT4Q_.js";import"./createLucideIcon-BnKsvRgh.js";import"./triangle-alert-BYEDKvM7.js";import"./indicator-DCx5w0fK.js";import"./TabsList-o7f3cxxn.js";import"./useControlled-CeOk_cwI.js";import"./useIsoLayoutEffect-D2stK-Tz.js";import"./useRenderElement-C2ZhU_H_.js";import"./CompositeList-DNnlCa87.js";import"./useCompositeListItem-Bdf36Wjn.js";import"./reason-parts-d16WPuxj.js";import"./owner-CvMgaIeV.js";import"./useBaseUiId-DOk-gDSu.js";import"./CompositeRoot-CwgnpHM0.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./useButton-Byj8YCa6.js";import"./formatErrorMessage-ChoxhDD1.js";import"./DirectionContext-DuKD887B.js";import"./useCompositeItem-DcTVvmne.js";import"./inertValue-jxTtwpYZ.js";import"./useOpenChangeComplete-DaYkeSFx.js";import"./index-O8OuFb0B.js";import"./index-D-Wgo6up.js";import"./useAnimationFrame-eh4myq2r.js";import"./useOnMount-DXWZEn5k.js";import"./useTransitionStatus-BqHFLrUV.js";import"./tabs-DbSGIL_X.js";import"./arrow-right-CRSGXW9n.js";import"./dot-C86KuT1B.js";import"./panel-tab-actions-DVhUa4Qo.js";import"./Button-Dou3fiEi.js";import"./loader-circle-C32Z0NM7.js";/* empty css               */import"./x-dDt71hxu.js";import"./DialogRoot--3Y68kn0.js";import"./ReactStore-BuSrID_r.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-D7Kdv4yB.js";import"./with-selector-CmkYO6pU.js";import"./DialogTrigger-7aMpA6mk.js";import"./useOpenInteractionType-B810tntv.js";import"./useTimeout-DtXaRXCc.js";import"./useValueAsRef-DOE9wSPE.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DnMDPQp2.js";import"./useValueChanged-CfK0CWse.js";import"./store-9LquNHEg.js";import"./usePopupHandleStore-MHNftCxu.js";const{expect:o,within:g}=__STORYBOOK_MODULE_TEST__;function w(e){const[t,i]=B.useState(e.activeTab);return n.jsx(h,{...e,activeTab:t,onTabChange:i})}const Ot={title:"Design System Package/PanelTabs",component:h,render:e=>n.jsx(w,{...e}),args:{"aria-label":"Recipe views",activeTab:"ingredients",onTabChange:()=>{},tabsAlignment:"start",appearance:"default",contentSpacing:"compact",listInset:"default",tabActions:n.jsxs(R,{emphasis:"ghost",size:"small",children:[n.jsx(S,{"aria-hidden":!0}),"Copy"]}),tabs:[{value:"ingredients",label:"Ingredients",content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"},{value:"archived",label:"Archived",content:"Old",disabled:!0}]},argTypes:{tabStyle:{control:"inline-radio",options:["underline","segmented"]},tabsAlignment:{control:"inline-radio",options:["start","center"]},appearance:{control:"inline-radio",options:["default","workspace"]},contentSpacing:{control:"inline-radio",options:["compact","none"]},listInset:{control:"inline-radio",options:["default","pane"]}}},c={},p={args:{tabStyle:"segmented",appearance:"workspace",tabActions:null},play:async({canvasElement:e})=>{const t=g(e),i=t.getByRole("tablist",{name:"Recipe views"});await o(i).toHaveAttribute("data-tabber-kind","segmented"),await o(t.getByRole("tab",{name:"Ingredients"})).toHaveAttribute("data-selection-emphasis","strong")}},l={args:{"aria-label":"Supplier details",listInset:"pane",activeTab:"general",tabActions:null,tabs:[{value:"general",label:"General",content:n.jsx(d,{children:"Supplier type"})},{value:"catalog",label:"Ingredient catalog",content:n.jsx(d,{children:"Oat flour"})},{value:"contact",label:"Contact",content:n.jsx(d,{children:"Contact details"})}]},play:async({canvasElement:e})=>{const t=g(e),i=t.getByRole("tablist"),s=t.getByRole("tab",{name:"General"}),a=t.getByText("Supplier type"),r=i.getBoundingClientRect();r.width&&(await o(r.width).toBeCloseTo(a.getBoundingClientRect().width),await o(s.getBoundingClientRect().left-r.left).toBeCloseTo(parseFloat(getComputedStyle(a).paddingInlineStart)))}},m={args:{tabs:[{value:"ingredients",label:n.jsxs("span",{children:["Recipe",n.jsx("br",{}),"ingredients"]}),content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"}]},play:async({canvasElement:e})=>{const t=g(e),i=t.getByRole("button",{name:"Copy"}),s=t.getByRole("tablist"),a=s.getBoundingClientRect(),r=i.getBoundingClientRect().top;if(await o(a.bottom).toBeLessThanOrEqual(r),a.width>0){const b=s.parentElement;if(!b)throw new Error("The tab list must be inside its row.");const u=b.getBoundingClientRect();await o(a.left).toBeCloseTo(u.left),await o(a.right).toBeCloseTo(u.right);const v=a.bottom-parseFloat(getComputedStyle(s).borderBottomWidth);await Promise.all(t.getAllByRole("tab").map(y=>o(y.getBoundingClientRect().bottom).toBeCloseTo(v)))}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
