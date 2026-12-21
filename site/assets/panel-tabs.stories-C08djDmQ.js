import{j as a,r as B}from"./iframe-473M46_c.js";import{P as v}from"./panel-tabs-AJqx-2Jy.js";import{B as R}from"./button-RVZfhR-y.js";import{C as S}from"./copy-C5mMpypM.js";import{S as u}from"./sheet-D1KJWGVt.js";import"./preload-helper-PPVm8Dsz.js";import"./tabber-B19fgZ95.js";import"./tabs-rail-srV-dL8Q.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-DqtEMFo_.js";import"./circle-alert-CIbmbAvE.js";import"./createLucideIcon-BWvRca_2.js";import"./triangle-alert-DKy8UjbR.js";import"./indicator-BC8qfmlw.js";import"./tooltip-MM3uS-uE.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-HLccSbUK.js";import"./ReactStore-CNlkUu0G.js";import"./index-BVVHfLn_.js";import"./index-DhsfgeDh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dn-mUsUm.js";import"./useIsoLayoutEffect-BYo7Nvzs.js";import"./useRenderElement-D6w3pe3F.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DS7V8_rc.js";import"./with-selector-CF55ebrP.js";import"./FloatingRootStore-D9UYe6p-.js";import"./useOpenChangeComplete-Codd9COy.js";import"./useAnimationFrame-CIaZOEhJ.js";import"./useOnMount-qTRCISn7.js";import"./useTimeout-D-xbTA-D.js";import"./useTransitionStatus-D7q-qPXt.js";import"./store-DKYcd1C5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BTqmrD4b.js";import"./useBaseUiId-CHsVR87L.js";import"./safePolygon-sKEdlSjv.js";import"./useFocus-Nv_Pu-Hw.js";import"./usePopupHandleStore-aLEM-kgI.js";import"./FloatingPortalLite-mwr5OuUb.js";import"./usePositioner-CGBDuagx.js";import"./DirectionContext-CHLIBynv.js";import"./TabsList-Dze9OgL-.js";import"./useControlled-DyTO4puS.js";import"./CompositeList-DEkK2kMp.js";import"./useCompositeListItem-DgMvfa-a.js";import"./CompositeRoot-DPM-wUUf.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-C20_KlVT.js";import"./useCompositeItem-Sag13okd.js";import"./inertValue-YXvUB7SR.js";import"./tabs-7MZMokeD.js";import"./arrow-right-BBB7tZd7.js";import"./dot-BuCw0XSk.js";import"./panel-tab-actions-C1qSKa6h.js";import"./Button-LNBmCyG6.js";import"./loader-circle-DBPStCm4.js";/* empty css               */import"./x-CA17qf83.js";import"./DialogRoot-Bhsfd5X3.js";import"./DialogTrigger-WHEC78Xm.js";import"./useOpenInteractionType-Boz992ES.js";import"./useValueChanged-DupmZjRG.js";const{expect:n,within:b}=__STORYBOOK_MODULE_TEST__;function C(e){const[t,i]=B.useState(e.activeTab);return a.jsx(v,{...e,activeTab:t,onTabChange:i})}const zt={title:"Design System Package/PanelTabs",component:v,render:e=>a.jsx(C,{...e}),args:{"aria-label":"Recipe views",activeTab:"ingredients",onTabChange:()=>{},tabsAlignment:"start",appearance:"default",contentSpacing:"compact",listInset:"default",tabActions:a.jsxs(R,{emphasis:"ghost",size:"small",children:[a.jsx(S,{"aria-hidden":!0}),"Copy"]}),tabs:[{value:"ingredients",label:"Ingredients",content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"},{value:"archived",label:"Archived",content:"Old",disabled:!0}]},argTypes:{tabStyle:{control:"inline-radio",options:["underline","segmented","pill"]},tabsAlignment:{control:"inline-radio",options:["start","center"]},appearance:{control:"inline-radio",options:["default","workspace"]},contentSpacing:{control:"inline-radio",options:["compact","none"]},listInset:{control:"inline-radio",options:["default","pane"]}}},p={},m={args:{tabStyle:"pill",appearance:"workspace",tabActions:null},play:async({canvasElement:e})=>{const t=b(e).getByRole("tablist",{name:"Recipe views"});await n(t).toHaveAttribute("data-tabber-kind","pill"),await n(t).toHaveAttribute("data-size","large")}},d={args:{tabStyle:"segmented",appearance:"workspace",tabActions:null},play:async({canvasElement:e})=>{const t=b(e),i=t.getByRole("tablist",{name:"Recipe views"});await n(i).toHaveAttribute("data-tabber-kind","segmented"),await n(t.getByRole("tab",{name:"Ingredients"})).toHaveAttribute("data-selection-emphasis","strong")}},l={args:{"aria-label":"Supplier details",listInset:"pane",activeTab:"general",tabActions:null,tabs:[{value:"general",label:"General",content:a.jsx(u,{children:"Supplier type"})},{value:"catalog",label:"Ingredient catalog",content:a.jsx(u,{children:"Oat flour"})},{value:"contact",label:"Contact",content:a.jsx(u,{children:"Contact details"})}]},play:async({canvasElement:e})=>{const t=b(e),i=t.getByRole("tablist"),r=t.getByRole("tab",{name:"General"}),o=t.getByText("Supplier type"),c=i.getBoundingClientRect();if(c.width){const s=i.parentElement;if(!s)throw new Error("Missing pane tab rail");await n(s.getBoundingClientRect().width).toBeCloseTo(o.getBoundingClientRect().width),await n(s.scrollHeight).toBe(s.clientHeight),await n(r.getBoundingClientRect().left-c.left).toBeCloseTo(parseFloat(getComputedStyle(o).paddingInlineStart))}}},g={args:{tabs:[{value:"ingredients",label:a.jsxs("span",{children:["Recipe",a.jsx("br",{}),"ingredients"]}),content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"}]},play:async({canvasElement:e})=>{const t=b(e),i=t.getByRole("button",{name:"Copy"}),r=t.getByRole("tablist"),o=r.getBoundingClientRect(),c=i.getBoundingClientRect().top;if(await n(o.bottom).toBeLessThanOrEqual(c),o.width>0){const s=r.parentElement;if(!s)throw new Error("The tab list must be inside its row.");const h=s.getBoundingClientRect();await n(o.left).toBeCloseTo(h.left),await n(o.right).toBeCloseTo(h.right);const w=o.bottom-parseFloat(getComputedStyle(r).borderBottomWidth);await Promise.all(t.getAllByRole("tab").map(y=>n(y.getBoundingClientRect().bottom).toBeCloseTo(w)))}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
