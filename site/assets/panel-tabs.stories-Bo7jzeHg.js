import{j as e,r as y}from"./iframe-CABWBNJJ.js";import{P as u}from"./panel-tabs-bS2W7kO9.js";import{B as R}from"./button-1dmM_Mvc.js";import{C as v}from"./copy-DzIp78Sh.js";import{S as m}from"./sheet-DOQ5gZ9u.js";import"./preload-helper-PPVm8Dsz.js";import"./tabs-C8ytjqsB.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-4Q4lMzfy.js";import"./indicator-DGL-Evkv.js";import"./arrow-right-DnQQ1QYt.js";import"./createLucideIcon-nHkx2WRH.js";import"./dot-CgyvLqm3.js";import"./TabsList-BWDVB6xX.js";import"./useControlled-BwOZYndq.js";import"./useIsoLayoutEffect-dXb7s1qA.js";import"./useRenderElement-B4OUdIAd.js";import"./CompositeList-BAx2XzDQ.js";import"./useCompositeListItem-C8wpJpyt.js";import"./reason-parts-2RxhZprM.js";import"./owner-CvMgaIeV.js";import"./useBaseUiId-CL3npbao.js";import"./CompositeRoot-RxJwHNSo.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./useButton-Cb1o8_Us.js";import"./formatErrorMessage-ChoxhDD1.js";import"./DirectionContext-BGE9Fqoj.js";import"./useCompositeItem-Cy85Zp62.js";import"./inertValue-BMJ9cE67.js";import"./useOpenChangeComplete-Bnkl3SnV.js";import"./index-KTtcrzNB.js";import"./index-BnU8ud0Z.js";import"./useAnimationFrame-D3a1iALx.js";import"./useOnMount-BKDzpr95.js";import"./useTransitionStatus-ptGkVPVl.js";import"./panel-tab-actions-6atEzxIQ.js";import"./Button-CypmfD5F.js";import"./loader-circle-BuUaE-Oh.js";/* empty css               */import"./x-nUUN07Bz.js";import"./DialogRoot-Bu44S9Qc.js";import"./ReactStore-ayxdL-Ve.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-TMGfJJei.js";import"./with-selector-C5gg8U4X.js";import"./DialogTrigger--HHT_XUm.js";import"./useOpenInteractionType-Dli4jmBN.js";import"./useTimeout-ConwCPK_.js";import"./useValueAsRef-Cu0fAGb3.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CCFuTK-2.js";import"./useValueChanged-cvcAyhTZ.js";import"./store-B37ooUgI.js";import"./usePopupHandleStore-BDBRqwV5.js";const{expect:a,within:b}=__STORYBOOK_MODULE_TEST__;function C(n){const[t,i]=y.useState(n.activeTab);return e.jsx(u,{...n,activeTab:t,onTabChange:i})}const Pt={title:"Design System Package/PanelTabs",component:u,render:n=>e.jsx(C,{...n}),args:{"aria-label":"Recipe views",activeTab:"ingredients",onTabChange:()=>{},tabsAlignment:"start",appearance:"default",contentSpacing:"compact",listInset:"default",tabActions:e.jsxs(R,{emphasis:"ghost",size:"small",children:[e.jsx(v,{"aria-hidden":!0}),"Copy"]}),tabs:[{value:"ingredients",label:"Ingredients",content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"},{value:"archived",label:"Archived",content:"Old",disabled:!0}]},argTypes:{tabsAlignment:{control:"inline-radio",options:["start","center"]},appearance:{control:"inline-radio",options:["default","workspace"]},contentSpacing:{control:"inline-radio",options:["compact","none"]},listInset:{control:"inline-radio",options:["default","pane"]}}},c={},l={args:{"aria-label":"Supplier details",listInset:"pane",activeTab:"general",tabActions:null,tabs:[{value:"general",label:"General",content:e.jsx(m,{children:"Supplier type"})},{value:"catalog",label:"Ingredient catalog",content:e.jsx(m,{children:"Oat flour"})},{value:"contact",label:"Contact",content:e.jsx(m,{children:"Contact details"})}]},play:async({canvasElement:n})=>{const t=b(n),i=t.getByRole("tablist"),r=t.getByRole("tab",{name:"General"}),o=t.getByText("Supplier type"),s=i.getBoundingClientRect();s.width&&(await a(s.width).toBeCloseTo(o.getBoundingClientRect().width),await a(r.getBoundingClientRect().left-s.left).toBeCloseTo(parseFloat(getComputedStyle(o).paddingInlineStart)))}},p={args:{tabs:[{value:"ingredients",label:e.jsxs("span",{children:["Recipe",e.jsx("br",{}),"ingredients"]}),content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"}]},play:async({canvasElement:n})=>{const t=b(n),i=t.getByRole("button",{name:"Copy"}),r=t.getByRole("tablist"),o=r.getBoundingClientRect(),s=i.getBoundingClientRect().top;if(await a(o.bottom).toBeLessThanOrEqual(s),o.width>0){const d=r.parentElement;if(!d)throw new Error("The tab list must be inside its row.");const g=d.getBoundingClientRect();await a(o.left).toBeCloseTo(g.left),await a(o.right).toBeCloseTo(g.right);const h=o.bottom-parseFloat(getComputedStyle(r).borderBottomWidth);await Promise.all(t.getAllByRole("tab").map(B=>a(B.getBoundingClientRect().bottom).toBeCloseTo(h)))}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source},description:{story:"Place the tab bar directly in the flush sheet. Only the panel body is inset.",...l.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};const Et=["Playground","FlushSheet","ActionsBelowTabs"];export{p as ActionsBelowTabs,l as FlushSheet,c as Playground,Et as __namedExportsOrder,Pt as default};
