import{j as n,r as B}from"./iframe-q0WhMuJd.js";import{P as h}from"./panel-tabs-DDu6bQJf.js";import{B as R}from"./button-BJOW6vml.js";import{C as S}from"./copy-330jOy7a.js";import{S as d}from"./sheet-DLh1Pany.js";import"./preload-helper-PPVm8Dsz.js";import"./tabber-B4aBHpw1.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-BFDgq2cU.js";import"./circle-alert-D3YkjInx.js";import"./createLucideIcon-B6Bqyevd.js";import"./triangle-alert-Csr0d7Qt.js";import"./indicator-RIK5uK-J.js";import"./TabsList-BEeYeLSk.js";import"./useControlled-DeuBmxKT.js";import"./useIsoLayoutEffect-ZAIUo9gj.js";import"./useRenderElement-BNez6mGm.js";import"./CompositeList-lisMs2Xt.js";import"./useCompositeListItem-C_eY4fSd.js";import"./reason-parts-BApRw-7F.js";import"./owner-CvMgaIeV.js";import"./useBaseUiId-Ba44lrUY.js";import"./CompositeRoot-nougxDfE.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./useButton-BE9lIOfk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./DirectionContext-kptREd4i.js";import"./useCompositeItem-CW2nQZhe.js";import"./inertValue-DxQrpCx0.js";import"./useOpenChangeComplete-DFI2w5Ja.js";import"./index-CQNygJfV.js";import"./index-BM6qMXs5.js";import"./useAnimationFrame-BMx7XtIl.js";import"./useOnMount-D_fyzMOM.js";import"./useTransitionStatus-BCZCHHV2.js";import"./tabs-KcvCL-N6.js";import"./arrow-right-DaT8CqSr.js";import"./dot-DGRYmlOL.js";import"./panel-tab-actions-D6AYhZ2w.js";import"./Button-e-iYZW9X.js";import"./loader-circle-Dr8ajjn6.js";/* empty css               */import"./x-D2ISoifC.js";import"./DialogRoot-CKvK-FiU.js";import"./ReactStore-BndZaRuA.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-aUSE7rvp.js";import"./with-selector-DekU50WY.js";import"./DialogTrigger-DddZ5zo2.js";import"./useOpenInteractionType-C67Z91u4.js";import"./useTimeout-h-atwNiu.js";import"./useValueAsRef-DqQEw2Jk.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DDVu3xzn.js";import"./useValueChanged-B-E6eZMM.js";import"./store-CIOaRZ9Q.js";import"./usePopupHandleStore-CvsGHaDY.js";const{expect:o,within:g}=__STORYBOOK_MODULE_TEST__;function w(e){const[t,i]=B.useState(e.activeTab);return n.jsx(h,{...e,activeTab:t,onTabChange:i})}const Ot={title:"Design System Package/PanelTabs",component:h,render:e=>n.jsx(w,{...e}),args:{"aria-label":"Recipe views",activeTab:"ingredients",onTabChange:()=>{},tabsAlignment:"start",appearance:"default",contentSpacing:"compact",listInset:"default",tabActions:n.jsxs(R,{emphasis:"ghost",size:"small",children:[n.jsx(S,{"aria-hidden":!0}),"Copy"]}),tabs:[{value:"ingredients",label:"Ingredients",content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"},{value:"archived",label:"Archived",content:"Old",disabled:!0}]},argTypes:{tabStyle:{control:"inline-radio",options:["underline","segmented"]},tabsAlignment:{control:"inline-radio",options:["start","center"]},appearance:{control:"inline-radio",options:["default","workspace"]},contentSpacing:{control:"inline-radio",options:["compact","none"]},listInset:{control:"inline-radio",options:["default","pane"]}}},c={},p={args:{tabStyle:"segmented",appearance:"workspace",tabActions:null},play:async({canvasElement:e})=>{const t=g(e),i=t.getByRole("tablist",{name:"Recipe views"});await o(i).toHaveAttribute("data-tabber-kind","segmented"),await o(t.getByRole("tab",{name:"Ingredients"})).toHaveAttribute("data-selection-emphasis","strong")}},l={args:{"aria-label":"Supplier details",listInset:"pane",activeTab:"general",tabActions:null,tabs:[{value:"general",label:"General",content:n.jsx(d,{children:"Supplier type"})},{value:"catalog",label:"Ingredient catalog",content:n.jsx(d,{children:"Oat flour"})},{value:"contact",label:"Contact",content:n.jsx(d,{children:"Contact details"})}]},play:async({canvasElement:e})=>{const t=g(e),i=t.getByRole("tablist"),s=t.getByRole("tab",{name:"General"}),a=t.getByText("Supplier type"),r=i.getBoundingClientRect();r.width&&(await o(r.width).toBeCloseTo(a.getBoundingClientRect().width),await o(s.getBoundingClientRect().left-r.left).toBeCloseTo(parseFloat(getComputedStyle(a).paddingInlineStart)))}},m={args:{tabs:[{value:"ingredients",label:n.jsxs("span",{children:["Recipe",n.jsx("br",{}),"ingredients"]}),content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"}]},play:async({canvasElement:e})=>{const t=g(e),i=t.getByRole("button",{name:"Copy"}),s=t.getByRole("tablist"),a=s.getBoundingClientRect(),r=i.getBoundingClientRect().top;if(await o(a.bottom).toBeLessThanOrEqual(r),a.width>0){const b=s.parentElement;if(!b)throw new Error("The tab list must be inside its row.");const u=b.getBoundingClientRect();await o(a.left).toBeCloseTo(u.left),await o(a.right).toBeCloseTo(u.right);const v=a.bottom-parseFloat(getComputedStyle(s).borderBottomWidth);await Promise.all(t.getAllByRole("tab").map(y=>o(y.getBoundingClientRect().bottom).toBeCloseTo(v)))}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
