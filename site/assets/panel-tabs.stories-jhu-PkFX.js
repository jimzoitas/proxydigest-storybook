import{j as e,r as y}from"./iframe-C9cf-w0u.js";import{P as u}from"./panel-tabs-DitdxYzv.js";import{B as R}from"./button-Dtq7eBGb.js";import{C as v}from"./copy-BeFylQxN.js";import{S as m}from"./sheet-CIS_gOsl.js";import"./preload-helper-PPVm8Dsz.js";import"./tabs-DJjnlZBZ.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-Cy5fsoA9.js";import"./indicator-D55vlbhT.js";import"./arrow-right-CULcpnbt.js";import"./createLucideIcon-DY0u1_Rk.js";import"./dot-CFbbUM5C.js";import"./TabsList-DbOiA2Xg.js";import"./useControlled-BlFvySRr.js";import"./useIsoLayoutEffect-DneDV1WB.js";import"./useRenderElement-Zvaqxior.js";import"./CompositeList-DtblwYfT.js";import"./useCompositeListItem-CC3Pikzh.js";import"./reason-parts-B9khEa39.js";import"./owner-CvMgaIeV.js";import"./useBaseUiId-CIt-yzM5.js";import"./CompositeRoot-DLrUnMSY.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./useButton-PoXV5sUx.js";import"./formatErrorMessage-ChoxhDD1.js";import"./DirectionContext-C322lPPs.js";import"./useCompositeItem-BZzCH96W.js";import"./inertValue-sY_AGGYa.js";import"./useOpenChangeComplete-Dot0EBjZ.js";import"./index-DCWpSku4.js";import"./index-y1qCSHn0.js";import"./useAnimationFrame-CfKrdLZm.js";import"./useOnMount-Doidugi8.js";import"./useTransitionStatus-DqqbQNdN.js";import"./panel-tab-actions-CpixdHdT.js";import"./Button-CLdYgmad.js";import"./loader-circle-CRSTQx_I.js";/* empty css               */import"./x-5zXHu5Rg.js";import"./DialogRoot-i9Ofrv59.js";import"./ReactStore-B-XB5TZ-.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DVxLxI68.js";import"./with-selector-BcQO5I4c.js";import"./DialogTrigger-C7a0JBeC.js";import"./useOpenInteractionType-CuYylkTt.js";import"./useTimeout-p4W3nE0m.js";import"./useValueAsRef-BvJk970x.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DA4j6IZu.js";import"./useValueChanged-CNNkQZ8d.js";import"./store-G_Cd1I7x.js";import"./usePopupHandleStore-CHHfOHM0.js";const{expect:a,within:b}=__STORYBOOK_MODULE_TEST__;function C(n){const[t,i]=y.useState(n.activeTab);return e.jsx(u,{...n,activeTab:t,onTabChange:i})}const Pt={title:"Design System Package/PanelTabs",component:u,render:n=>e.jsx(C,{...n}),args:{"aria-label":"Recipe views",activeTab:"ingredients",onTabChange:()=>{},tabsAlignment:"start",appearance:"default",contentSpacing:"compact",listInset:"default",tabActions:e.jsxs(R,{emphasis:"ghost",size:"small",children:[e.jsx(v,{"aria-hidden":!0}),"Copy"]}),tabs:[{value:"ingredients",label:"Ingredients",content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"},{value:"archived",label:"Archived",content:"Old",disabled:!0}]},argTypes:{tabsAlignment:{control:"inline-radio",options:["start","center"]},appearance:{control:"inline-radio",options:["default","workspace"]},contentSpacing:{control:"inline-radio",options:["compact","none"]},listInset:{control:"inline-radio",options:["default","pane"]}}},c={},l={args:{"aria-label":"Supplier details",listInset:"pane",activeTab:"general",tabActions:null,tabs:[{value:"general",label:"General",content:e.jsx(m,{children:"Supplier type"})},{value:"catalog",label:"Ingredient catalog",content:e.jsx(m,{children:"Oat flour"})},{value:"contact",label:"Contact",content:e.jsx(m,{children:"Contact details"})}]},play:async({canvasElement:n})=>{const t=b(n),i=t.getByRole("tablist"),r=t.getByRole("tab",{name:"General"}),o=t.getByText("Supplier type"),s=i.getBoundingClientRect();s.width&&(await a(s.width).toBeCloseTo(o.getBoundingClientRect().width),await a(r.getBoundingClientRect().left-s.left).toBeCloseTo(parseFloat(getComputedStyle(o).paddingInlineStart)))}},p={args:{tabs:[{value:"ingredients",label:e.jsxs("span",{children:["Recipe",e.jsx("br",{}),"ingredients"]}),content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"}]},play:async({canvasElement:n})=>{const t=b(n),i=t.getByRole("button",{name:"Copy"}),r=t.getByRole("tablist"),o=r.getBoundingClientRect(),s=i.getBoundingClientRect().top;if(await a(o.bottom).toBeLessThanOrEqual(s),o.width>0){const d=r.parentElement;if(!d)throw new Error("The tab list must be inside its row.");const g=d.getBoundingClientRect();await a(o.left).toBeCloseTo(g.left),await a(o.right).toBeCloseTo(g.right);const h=o.bottom-parseFloat(getComputedStyle(r).borderBottomWidth);await Promise.all(t.getAllByRole("tab").map(B=>a(B.getBoundingClientRect().bottom).toBeCloseTo(h)))}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
