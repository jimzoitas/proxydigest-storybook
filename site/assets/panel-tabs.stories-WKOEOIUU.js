import{j as e,r as y}from"./iframe-Cld12ChX.js";import{P as u}from"./panel-tabs-B0AA8Tvk.js";import{B as R}from"./button-BwAwrJaq.js";import{C as v}from"./copy-BccnDm2o.js";import{S as m}from"./sheet-grhdQhPo.js";import"./preload-helper-PPVm8Dsz.js";import"./tabs-C-KSlH-Y.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-HeBdruAj.js";import"./indicator-BTe6p0VN.js";import"./arrow-right-DCKJy7Vq.js";import"./createLucideIcon-ChrHQaGe.js";import"./dot-BdGdaG62.js";import"./TabsList-vcP_oo9i.js";import"./useControlled-CMwMkUOg.js";import"./useIsoLayoutEffect-eNE6ThSY.js";import"./useRenderElement-CA0pG72-.js";import"./CompositeList-C0Uj_fel.js";import"./useCompositeListItem-ar4PHvXG.js";import"./reason-parts-0aWmHeVY.js";import"./owner-CvMgaIeV.js";import"./useBaseUiId-DduRU168.js";import"./CompositeRoot-DuJfP3KD.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./useButton-VEsODvxV.js";import"./formatErrorMessage-ChoxhDD1.js";import"./DirectionContext-SVD5npQi.js";import"./useCompositeItem-Dk86179k.js";import"./inertValue-DRFX7EUF.js";import"./useOpenChangeComplete-D9YItNp8.js";import"./index-CTIHwEJZ.js";import"./index-xXXtggAi.js";import"./useAnimationFrame-B8bjdPx4.js";import"./useOnMount-C008nIH9.js";import"./useTransitionStatus-B5qULjK_.js";import"./panel-tab-actions-92B8tcop.js";import"./Button-C-eGulrZ.js";import"./loader-circle-XTfbM9Ix.js";/* empty css               */import"./x-BxYtBuah.js";import"./DialogRoot-GkZjQ63s.js";import"./ReactStore-FdTYNa1-.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BesMRCxc.js";import"./with-selector-HdoWamaY.js";import"./DialogTrigger-Bc6xcSQ9.js";import"./useOpenInteractionType-ClBDmOPK.js";import"./useTimeout-Bh7zSkQk.js";import"./useValueAsRef-DEt09udl.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BTuKOXGQ.js";import"./useValueChanged-C8B-Glfo.js";import"./store-DcQ0zbxC.js";import"./usePopupHandleStore-DIgwCRXp.js";const{expect:a,within:b}=__STORYBOOK_MODULE_TEST__;function C(n){const[t,i]=y.useState(n.activeTab);return e.jsx(u,{...n,activeTab:t,onTabChange:i})}const Pt={title:"Design System Package/PanelTabs",component:u,render:n=>e.jsx(C,{...n}),args:{"aria-label":"Recipe views",activeTab:"ingredients",onTabChange:()=>{},tabsAlignment:"start",appearance:"default",contentSpacing:"compact",listInset:"default",tabActions:e.jsxs(R,{emphasis:"ghost",size:"small",children:[e.jsx(v,{"aria-hidden":!0}),"Copy"]}),tabs:[{value:"ingredients",label:"Ingredients",content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"},{value:"archived",label:"Archived",content:"Old",disabled:!0}]},argTypes:{tabsAlignment:{control:"inline-radio",options:["start","center"]},appearance:{control:"inline-radio",options:["default","workspace"]},contentSpacing:{control:"inline-radio",options:["compact","none"]},listInset:{control:"inline-radio",options:["default","pane"]}}},c={},l={args:{"aria-label":"Supplier details",listInset:"pane",activeTab:"general",tabActions:null,tabs:[{value:"general",label:"General",content:e.jsx(m,{children:"Supplier type"})},{value:"catalog",label:"Ingredient catalog",content:e.jsx(m,{children:"Oat flour"})},{value:"contact",label:"Contact",content:e.jsx(m,{children:"Contact details"})}]},play:async({canvasElement:n})=>{const t=b(n),i=t.getByRole("tablist"),r=t.getByRole("tab",{name:"General"}),o=t.getByText("Supplier type"),s=i.getBoundingClientRect();s.width&&(await a(s.width).toBeCloseTo(o.getBoundingClientRect().width),await a(r.getBoundingClientRect().left-s.left).toBeCloseTo(parseFloat(getComputedStyle(o).paddingInlineStart)))}},p={args:{tabs:[{value:"ingredients",label:e.jsxs("span",{children:["Recipe",e.jsx("br",{}),"ingredients"]}),content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"}]},play:async({canvasElement:n})=>{const t=b(n),i=t.getByRole("button",{name:"Copy"}),r=t.getByRole("tablist"),o=r.getBoundingClientRect(),s=i.getBoundingClientRect().top;if(await a(o.bottom).toBeLessThanOrEqual(s),o.width>0){const d=r.parentElement;if(!d)throw new Error("The tab list must be inside its row.");const g=d.getBoundingClientRect();await a(o.left).toBeCloseTo(g.left),await a(o.right).toBeCloseTo(g.right);const h=o.bottom-parseFloat(getComputedStyle(r).borderBottomWidth);await Promise.all(t.getAllByRole("tab").map(B=>a(B.getBoundingClientRect().bottom).toBeCloseTo(h)))}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
