import{j as a,r as B}from"./iframe-Cm8XDXTZ.js";import{P as y}from"./panel-tabs-Bv7_yVyd.js";import{B as R}from"./button-Cfgx_13o.js";import{C as S}from"./copy-BMHif4NT.js";import{S as b}from"./sheet-DeJwwghK.js";import"./preload-helper-PPVm8Dsz.js";import"./tabber-DlNtyiiL.js";import"./tabs-rail-Dbo7Y7U9.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-Daj1LK15.js";import"./circle-alert-C-IPY2Q2.js";import"./createLucideIcon-By-PM0Zb.js";import"./triangle-alert-DZVeXZnO.js";import"./indicator-BYapK6TQ.js";import"./tooltip-Dtr02R7A.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-Debrp998.js";import"./ReactStore-Cx6cpOQ0.js";import"./index-316G9KSM.js";import"./index-CfxTaUhc.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D2rMawbO.js";import"./useIsoLayoutEffect-CndzBRSb.js";import"./useRenderElement-D7iaB06C.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CrggaeE8.js";import"./with-selector-DqwbUvDa.js";import"./FloatingRootStore-BALYy6iI.js";import"./useOpenChangeComplete-DYXpVcpa.js";import"./useAnimationFrame-XHleqANX.js";import"./useOnMount-B8gkOYIQ.js";import"./useTimeout-BlAYcMUM.js";import"./useTransitionStatus-BcVNt6sM.js";import"./store-CJZtUkBm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-B29S8KL-.js";import"./useBaseUiId-Bf3Ir72F.js";import"./safePolygon-BZIlSUpC.js";import"./useFocus-CO-CoRGF.js";import"./usePopupHandleStore-C0j3Y4yr.js";import"./FloatingPortalLite-DFGxb4vE.js";import"./usePositioner-CzwRUkoV.js";import"./DirectionContext-CpxcLS4n.js";import"./TabsList-BamyfhlM.js";import"./useControlled-BwcymcCd.js";import"./CompositeList-D2LZTSBu.js";import"./useCompositeListItem-CIyro01p.js";import"./CompositeRoot-fARlqPaX.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-C-4nx-XH.js";import"./useCompositeItem-Dc0DkXOm.js";import"./inertValue-DY2d2EZi.js";import"./tabs-BmndyjGW.js";import"./arrow-right-CsRX-Nep.js";import"./dot-_Cno-2vt.js";import"./panel-tab-actions-BV6r0u7r.js";import"./Button-DZ_CYnzd.js";import"./loader-circle-BUcpWBb6.js";/* empty css               */import"./x-KsEJq6Q_.js";import"./DialogRoot-BoWSpb1J.js";import"./DialogTrigger-DtDfZxum.js";import"./useOpenInteractionType-COu2JRzR.js";import"./useValueChanged-7c5gkoeD.js";const{expect:n,within:g}=__STORYBOOK_MODULE_TEST__;function C(e){const[t,o]=B.useState(e.activeTab);return a.jsx(y,{...e,activeTab:t,onTabChange:o})}const Lt={title:"Design System Package/PanelTabs",component:y,render:e=>a.jsx(C,{...e}),args:{"aria-label":"Recipe views",activeTab:"ingredients",onTabChange:()=>{},tabsAlignment:"start",appearance:"default",contentSpacing:"compact",listInset:"default",tabActions:a.jsxs(R,{emphasis:"ghost",size:"small",children:[a.jsx(S,{"aria-hidden":!0}),"Copy"]}),tabs:[{value:"ingredients",label:"Ingredients",content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"},{value:"archived",label:"Archived",content:"Old",disabled:!0}]},argTypes:{tabStyle:{control:"inline-radio",options:["underline","segmented","pill"]},tabsAlignment:{control:"inline-radio",options:["start","center"]},appearance:{control:"inline-radio",options:["default","workspace"]},contentSpacing:{control:"inline-radio",options:["compact","none"]},listInset:{control:"inline-radio",options:["default","pane"]}}},c={},p={args:{tabStyle:"pill",appearance:"workspace",tabActions:null},play:async({canvasElement:e})=>{const t=g(e).getByRole("tablist",{name:"Recipe views"});await n(t).toHaveAttribute("data-tabber-kind","pill"),await n(t).toHaveAttribute("data-size","large")}},m={args:{tabStyle:"segmented",appearance:"workspace",tabActions:null},play:async({canvasElement:e})=>{const t=g(e),o=t.getByRole("tablist",{name:"Recipe views"});await n(o).toHaveAttribute("data-tabber-kind","segmented"),await n(t.getByRole("tab",{name:"Ingredients"})).toHaveAttribute("data-selection-emphasis","strong")}},l={args:{"aria-label":"Supplier details",listInset:"pane",activeTab:"general",tabActions:null,tabs:[{value:"general",label:"General",content:a.jsx(b,{children:"Supplier type"})},{value:"catalog",label:"Ingredient catalog",content:a.jsx(b,{children:"Oat flour"})},{value:"contact",label:"Contact",content:a.jsx(b,{children:"Contact details"})}]},play:async({canvasElement:e})=>{const t=g(e),o=t.getByRole("tablist"),s=t.getByRole("tab",{name:"General"}),i=t.getByText("Supplier type"),r=o.getBoundingClientRect();r.width&&(await n(r.width).toBeCloseTo(i.getBoundingClientRect().width),await n(s.getBoundingClientRect().left-r.left).toBeCloseTo(parseFloat(getComputedStyle(i).paddingInlineStart)))}},d={args:{tabs:[{value:"ingredients",label:a.jsxs("span",{children:["Recipe",a.jsx("br",{}),"ingredients"]}),content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"}]},play:async({canvasElement:e})=>{const t=g(e),o=t.getByRole("button",{name:"Copy"}),s=t.getByRole("tablist"),i=s.getBoundingClientRect(),r=o.getBoundingClientRect().top;if(await n(i.bottom).toBeLessThanOrEqual(r),i.width>0){const u=s.parentElement;if(!u)throw new Error("The tab list must be inside its row.");const v=u.getBoundingClientRect();await n(i.left).toBeCloseTo(v.left),await n(i.right).toBeCloseTo(v.right);const h=i.bottom-parseFloat(getComputedStyle(s).borderBottomWidth);await Promise.all(t.getAllByRole("tab").map(w=>n(w.getBoundingClientRect().bottom).toBeCloseTo(h)))}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
