import{j as e,r as y}from"./iframe-DPQBYHbS.js";import{P as u}from"./panel-tabs-C1qXEGVg.js";import{B as R}from"./button-BTi9cylI.js";import{C as v}from"./copy-CelqD_Fn.js";import{S as m}from"./sheet-C0IZMX2D.js";import"./preload-helper-PPVm8Dsz.js";import"./tabs-DvpZRGaM.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-0DCaE8Bb.js";import"./indicator-DTfOoyAA.js";import"./arrow-right-DLW85d7t.js";import"./createLucideIcon-C57e4lWF.js";import"./dot-CPOqgSUz.js";import"./TabsList-8WBEfI12.js";import"./useControlled-DzqfvdpJ.js";import"./useIsoLayoutEffect-D322mWzZ.js";import"./useRenderElement-qZWeweWk.js";import"./CompositeList-CUTHO7hQ.js";import"./useCompositeListItem-DwzHmvh-.js";import"./reason-parts-DDHw2apc.js";import"./owner-CvMgaIeV.js";import"./useBaseUiId-rGMvcBCx.js";import"./CompositeRoot-BppDS4bi.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./useButton-MxsuoZcf.js";import"./formatErrorMessage-ChoxhDD1.js";import"./DirectionContext-DK6fXPio.js";import"./useCompositeItem-CSvo2v8u.js";import"./inertValue-DwC0a_SH.js";import"./useOpenChangeComplete-CmvsLXTW.js";import"./index-DqjgsOZ5.js";import"./index-BXwVUhMj.js";import"./useAnimationFrame-wjsbGGwh.js";import"./useOnMount-BEW4WygX.js";import"./useTransitionStatus-CRt7gWQj.js";import"./panel-tab-actions-Dd-tamPF.js";import"./Button-0T4sRzOK.js";import"./loader-circle-C_pw7FGh.js";/* empty css               */import"./x-DTczj3Od.js";import"./DialogRoot-CTLdQS6L.js";import"./ReactStore-gcuiBSpP.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-Cr9sL6qu.js";import"./with-selector-DZhe0Sid.js";import"./DialogTrigger-CwZ43_mO.js";import"./useOpenInteractionType-B2xHwNd1.js";import"./useTimeout-CCs1BOoq.js";import"./useValueAsRef-DyCRRm18.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-D1idC2ml.js";import"./useValueChanged-Cb_wXTrx.js";import"./store-D0vkS8d2.js";import"./usePopupHandleStore-4SqmwM2W.js";const{expect:a,within:b}=__STORYBOOK_MODULE_TEST__;function C(n){const[t,i]=y.useState(n.activeTab);return e.jsx(u,{...n,activeTab:t,onTabChange:i})}const Pt={title:"Design System Package/PanelTabs",component:u,render:n=>e.jsx(C,{...n}),args:{"aria-label":"Recipe views",activeTab:"ingredients",onTabChange:()=>{},tabsAlignment:"start",appearance:"default",contentSpacing:"compact",listInset:"default",tabActions:e.jsxs(R,{emphasis:"ghost",size:"small",children:[e.jsx(v,{"aria-hidden":!0}),"Copy"]}),tabs:[{value:"ingredients",label:"Ingredients",content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"},{value:"archived",label:"Archived",content:"Old",disabled:!0}]},argTypes:{tabsAlignment:{control:"inline-radio",options:["start","center"]},appearance:{control:"inline-radio",options:["default","workspace"]},contentSpacing:{control:"inline-radio",options:["compact","none"]},listInset:{control:"inline-radio",options:["default","pane"]}}},c={},l={args:{"aria-label":"Supplier details",listInset:"pane",activeTab:"general",tabActions:null,tabs:[{value:"general",label:"General",content:e.jsx(m,{children:"Supplier type"})},{value:"catalog",label:"Ingredient catalog",content:e.jsx(m,{children:"Oat flour"})},{value:"contact",label:"Contact",content:e.jsx(m,{children:"Contact details"})}]},play:async({canvasElement:n})=>{const t=b(n),i=t.getByRole("tablist"),r=t.getByRole("tab",{name:"General"}),o=t.getByText("Supplier type"),s=i.getBoundingClientRect();s.width&&(await a(s.width).toBeCloseTo(o.getBoundingClientRect().width),await a(r.getBoundingClientRect().left-s.left).toBeCloseTo(parseFloat(getComputedStyle(o).paddingInlineStart)))}},p={args:{tabs:[{value:"ingredients",label:e.jsxs("span",{children:["Recipe",e.jsx("br",{}),"ingredients"]}),content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"}]},play:async({canvasElement:n})=>{const t=b(n),i=t.getByRole("button",{name:"Copy"}),r=t.getByRole("tablist"),o=r.getBoundingClientRect(),s=i.getBoundingClientRect().top;if(await a(o.bottom).toBeLessThanOrEqual(s),o.width>0){const d=r.parentElement;if(!d)throw new Error("The tab list must be inside its row.");const g=d.getBoundingClientRect();await a(o.left).toBeCloseTo(g.left),await a(o.right).toBeCloseTo(g.right);const h=o.bottom-parseFloat(getComputedStyle(r).borderBottomWidth);await Promise.all(t.getAllByRole("tab").map(B=>a(B.getBoundingClientRect().bottom).toBeCloseTo(h)))}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
