import{j as a,r as B}from"./iframe-s0aXOyGa.js";import{P as y}from"./panel-tabs-DOU4EOfG.js";import{B as R}from"./button-4TMQ47uu.js";import{C as S}from"./copy-B6jaca_0.js";import{S as b}from"./sheet-BGBaqgfJ.js";import"./preload-helper-PPVm8Dsz.js";import"./tabber-CYiAlC0M.js";import"./tabs-rail-7IGNODiO.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-CdS8yRwg.js";import"./circle-alert-BxPGDlAf.js";import"./createLucideIcon-CNdy6lwZ.js";import"./triangle-alert-CS4FQ4nA.js";import"./indicator-By3dR3mb.js";import"./TabsList-CHzFMZ-n.js";import"./useControlled-Cq0C4lvv.js";import"./useIsoLayoutEffect-D8bKmNwY.js";import"./useRenderElement-eKtv2XOk.js";import"./CompositeList-MNlTAJnD.js";import"./useCompositeListItem-CRbieUFt.js";import"./reason-parts-7M7vSnFK.js";import"./owner-CvMgaIeV.js";import"./useBaseUiId-cydhWesF.js";import"./CompositeRoot-Cat3ugpq.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./useButton-X21k1q-e.js";import"./formatErrorMessage-ChoxhDD1.js";import"./DirectionContext-Cds2vXuv.js";import"./useCompositeItem-C0D9ga51.js";import"./inertValue-DGsSJVuq.js";import"./useOpenChangeComplete-_KfR50d9.js";import"./index-DXvvVb4M.js";import"./index-7AsDh9KP.js";import"./useAnimationFrame-2YZ3o4py.js";import"./useOnMount-FUZjrhRB.js";import"./useTransitionStatus-Cq59CUAE.js";import"./tabs-BDGGztsG.js";import"./arrow-right-2k3gTGnh.js";import"./dot-B7yRzIpc.js";import"./panel-tab-actions-_MTnENPx.js";import"./Button-Kd4zyDI8.js";import"./loader-circle-BI5IhxT2.js";/* empty css               */import"./x-D9W4TENx.js";import"./DialogRoot-z7vYbN11.js";import"./ReactStore-COIWVoUF.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DS9ywOk1.js";import"./with-selector-CJtrlWbp.js";import"./DialogTrigger-Bk39lbaa.js";import"./useOpenInteractionType-BNVe_Dpx.js";import"./useTimeout-CMWV3kfb.js";import"./useValueAsRef-xkGhhc4t.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-C9HqdBWg.js";import"./useValueChanged-C0C-CI90.js";import"./store-1DBvrw29.js";import"./usePopupHandleStore-CSbYezSx.js";const{expect:n,within:g}=__STORYBOOK_MODULE_TEST__;function C(e){const[t,o]=B.useState(e.activeTab);return a.jsx(y,{...e,activeTab:t,onTabChange:o})}const Ht={title:"Design System Package/PanelTabs",component:y,render:e=>a.jsx(C,{...e}),args:{"aria-label":"Recipe views",activeTab:"ingredients",onTabChange:()=>{},tabsAlignment:"start",appearance:"default",contentSpacing:"compact",listInset:"default",tabActions:a.jsxs(R,{emphasis:"ghost",size:"small",children:[a.jsx(S,{"aria-hidden":!0}),"Copy"]}),tabs:[{value:"ingredients",label:"Ingredients",content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"},{value:"archived",label:"Archived",content:"Old",disabled:!0}]},argTypes:{tabStyle:{control:"inline-radio",options:["underline","segmented","pill"]},tabsAlignment:{control:"inline-radio",options:["start","center"]},appearance:{control:"inline-radio",options:["default","workspace"]},contentSpacing:{control:"inline-radio",options:["compact","none"]},listInset:{control:"inline-radio",options:["default","pane"]}}},c={},p={args:{tabStyle:"pill",appearance:"workspace",tabActions:null},play:async({canvasElement:e})=>{const t=g(e).getByRole("tablist",{name:"Recipe views"});await n(t).toHaveAttribute("data-tabber-kind","pill"),await n(t).toHaveAttribute("data-size","large")}},m={args:{tabStyle:"segmented",appearance:"workspace",tabActions:null},play:async({canvasElement:e})=>{const t=g(e),o=t.getByRole("tablist",{name:"Recipe views"});await n(o).toHaveAttribute("data-tabber-kind","segmented"),await n(t.getByRole("tab",{name:"Ingredients"})).toHaveAttribute("data-selection-emphasis","strong")}},l={args:{"aria-label":"Supplier details",listInset:"pane",activeTab:"general",tabActions:null,tabs:[{value:"general",label:"General",content:a.jsx(b,{children:"Supplier type"})},{value:"catalog",label:"Ingredient catalog",content:a.jsx(b,{children:"Oat flour"})},{value:"contact",label:"Contact",content:a.jsx(b,{children:"Contact details"})}]},play:async({canvasElement:e})=>{const t=g(e),o=t.getByRole("tablist"),s=t.getByRole("tab",{name:"General"}),i=t.getByText("Supplier type"),r=o.getBoundingClientRect();r.width&&(await n(r.width).toBeCloseTo(i.getBoundingClientRect().width),await n(s.getBoundingClientRect().left-r.left).toBeCloseTo(parseFloat(getComputedStyle(i).paddingInlineStart)))}},d={args:{tabs:[{value:"ingredients",label:a.jsxs("span",{children:["Recipe",a.jsx("br",{}),"ingredients"]}),content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"}]},play:async({canvasElement:e})=>{const t=g(e),o=t.getByRole("button",{name:"Copy"}),s=t.getByRole("tablist"),i=s.getBoundingClientRect(),r=o.getBoundingClientRect().top;if(await n(i.bottom).toBeLessThanOrEqual(r),i.width>0){const u=s.parentElement;if(!u)throw new Error("The tab list must be inside its row.");const v=u.getBoundingClientRect();await n(i.left).toBeCloseTo(v.left),await n(i.right).toBeCloseTo(v.right);const h=i.bottom-parseFloat(getComputedStyle(s).borderBottomWidth);await Promise.all(t.getAllByRole("tab").map(w=>n(w.getBoundingClientRect().bottom).toBeCloseTo(h)))}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};const _t=["Playground","PillWorkspace","SegmentedWorkspace","FlushSheet","ActionsBelowTabs"];export{d as ActionsBelowTabs,l as FlushSheet,p as PillWorkspace,c as Playground,m as SegmentedWorkspace,_t as __namedExportsOrder,Ht as default};
