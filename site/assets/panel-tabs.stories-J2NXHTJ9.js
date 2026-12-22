import{j as a,r as B}from"./iframe-CdrNzxbz.js";import{P as v}from"./panel-tabs-DUHOLkTq.js";import{B as R}from"./button-HpLt84l5.js";import{C as S}from"./copy-BRzNUPgk.js";import{S as u}from"./sheet-BCYf4ujY.js";import"./preload-helper-PPVm8Dsz.js";import"./tabber-BgFKpOtu.js";import"./tabs-rail-Cqab6CaP.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-DhGr7ID-.js";import"./circle-alert-DEoGSy-a.js";import"./createLucideIcon-DHIYYEhu.js";import"./triangle-alert-C8pk1djm.js";import"./indicator-fZ7KLxPY.js";import"./tooltip-D_RLEo-p.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-fcQ3xOzU.js";import"./ReactStore-DB0BKsbq.js";import"./index-CPO8H2r3.js";import"./index-CFPugEna.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CnUTA2QZ.js";import"./useIsoLayoutEffect-sX-TpW2v.js";import"./useRenderElement-DO47HeAi.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DA7PeRlh.js";import"./with-selector-BV7pvjIQ.js";import"./FloatingRootStore-DwR2RkPr.js";import"./useOpenChangeComplete-C2GINt8o.js";import"./useAnimationFrame-BobLCPCK.js";import"./useOnMount-BBvqt76J.js";import"./useTimeout-Biw_-IYa.js";import"./useTransitionStatus-Cko40ta9.js";import"./store-8B0uVQex.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CuYQlG44.js";import"./useBaseUiId-BE5F3B6b.js";import"./safePolygon-Cli8lP8G.js";import"./useFocus-DmiwuYRK.js";import"./usePopupHandleStore-DJ8ehgLk.js";import"./FloatingPortalLite-CnU-FfGp.js";import"./usePositioner-5L5ONOOG.js";import"./DirectionContext-BTWO0dPR.js";import"./TabsList-Dj6B9liz.js";import"./useControlled-CwyI6AtU.js";import"./CompositeList-CkKTs3GC.js";import"./useCompositeListItem-TRsFRZOW.js";import"./CompositeRoot-BVcioojK.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-DTBWTUlJ.js";import"./useCompositeItem-SSCnh8l-.js";import"./inertValue-Djxg7bFo.js";import"./tabs-BxyZvP8x.js";import"./arrow-right-DHJ0cB5F.js";import"./dot-CWCU528q.js";import"./panel-tab-actions-DHre5SPf.js";import"./Button-hopFgkWB.js";import"./loader-circle-BfBfwljS.js";/* empty css               */import"./x-sYw1Ln8L.js";import"./DialogRoot-CyfpyZ2s.js";import"./DialogTrigger-CL9aGvXl.js";import"./useOpenInteractionType-CqURdF_M.js";import"./useValueChanged-CoVnlUf6.js";const{expect:n,within:b}=__STORYBOOK_MODULE_TEST__;function C(e){const[t,i]=B.useState(e.activeTab);return a.jsx(v,{...e,activeTab:t,onTabChange:i})}const zt={title:"Design System Package/PanelTabs",component:v,render:e=>a.jsx(C,{...e}),args:{"aria-label":"Recipe views",activeTab:"ingredients",onTabChange:()=>{},tabsAlignment:"start",appearance:"default",contentSpacing:"compact",listInset:"default",tabActions:a.jsxs(R,{emphasis:"ghost",size:"small",children:[a.jsx(S,{"aria-hidden":!0}),"Copy"]}),tabs:[{value:"ingredients",label:"Ingredients",content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"},{value:"archived",label:"Archived",content:"Old",disabled:!0}]},argTypes:{tabStyle:{control:"inline-radio",options:["underline","segmented","pill"]},tabsAlignment:{control:"inline-radio",options:["start","center"]},appearance:{control:"inline-radio",options:["default","workspace"]},contentSpacing:{control:"inline-radio",options:["compact","none"]},listInset:{control:"inline-radio",options:["default","pane"]}}},p={},m={args:{tabStyle:"pill",appearance:"workspace",tabActions:null},play:async({canvasElement:e})=>{const t=b(e).getByRole("tablist",{name:"Recipe views"});await n(t).toHaveAttribute("data-tabber-kind","pill"),await n(t).toHaveAttribute("data-size","large")}},d={args:{tabStyle:"segmented",appearance:"workspace",tabActions:null},play:async({canvasElement:e})=>{const t=b(e),i=t.getByRole("tablist",{name:"Recipe views"});await n(i).toHaveAttribute("data-tabber-kind","segmented"),await n(t.getByRole("tab",{name:"Ingredients"})).toHaveAttribute("data-selection-emphasis","strong")}},l={args:{"aria-label":"Supplier details",listInset:"pane",activeTab:"general",tabActions:null,tabs:[{value:"general",label:"General",content:a.jsx(u,{children:"Supplier type"})},{value:"catalog",label:"Ingredient catalog",content:a.jsx(u,{children:"Oat flour"})},{value:"contact",label:"Contact",content:a.jsx(u,{children:"Contact details"})}]},play:async({canvasElement:e})=>{const t=b(e),i=t.getByRole("tablist"),r=t.getByRole("tab",{name:"General"}),o=t.getByText("Supplier type"),c=i.getBoundingClientRect();if(c.width){const s=i.parentElement;if(!s)throw new Error("Missing pane tab rail");await n(s.getBoundingClientRect().width).toBeCloseTo(o.getBoundingClientRect().width),await n(s.scrollHeight).toBe(s.clientHeight),await n(r.getBoundingClientRect().left-c.left).toBeCloseTo(parseFloat(getComputedStyle(o).paddingInlineStart))}}},g={args:{tabs:[{value:"ingredients",label:a.jsxs("span",{children:["Recipe",a.jsx("br",{}),"ingredients"]}),content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"}]},play:async({canvasElement:e})=>{const t=b(e),i=t.getByRole("button",{name:"Copy"}),r=t.getByRole("tablist"),o=r.getBoundingClientRect(),c=i.getBoundingClientRect().top;if(await n(o.bottom).toBeLessThanOrEqual(c),o.width>0){const s=r.parentElement;if(!s)throw new Error("The tab list must be inside its row.");const h=s.getBoundingClientRect();await n(o.left).toBeCloseTo(h.left),await n(o.right).toBeCloseTo(h.right);const w=o.bottom-parseFloat(getComputedStyle(r).borderBottomWidth);await Promise.all(t.getAllByRole("tab").map(y=>n(y.getBoundingClientRect().bottom).toBeCloseTo(w)))}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
      const rail = list.parentElement;
      if (!rail) throw new Error("Missing pane tab rail");
      await expect(rail.getBoundingClientRect().width).toBeCloseTo(panel.getBoundingClientRect().width);
      await expect(rail.scrollHeight).toBe(rail.clientHeight);
      await expect(first.getBoundingClientRect().left - rect.left).toBeCloseTo(parseFloat(getComputedStyle(panel).paddingInlineStart));
    }
  }
}`,...l.parameters?.docs?.source},description:{story:"The rail spans the sheet. Labels and content share the pane inset even when the list scrolls.",...l.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}};const Mt=["Playground","PillWorkspace","SegmentedWorkspace","FlushSheet","ActionsBelowTabs"];export{g as ActionsBelowTabs,l as FlushSheet,m as PillWorkspace,p as Playground,d as SegmentedWorkspace,Mt as __namedExportsOrder,zt as default};
