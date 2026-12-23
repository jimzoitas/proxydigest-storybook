import{j as a,r as B}from"./iframe-D7ecLITh.js";import{P as v}from"./panel-tabs-B9-_Rvp0.js";import{B as R}from"./button-DontJ7AQ.js";import{C as S}from"./copy-DXYCbF1F.js";import{S as u}from"./sheet-Dz6QU5I6.js";import"./preload-helper-PPVm8Dsz.js";import"./tabber-O2OasQ8T.js";import"./tabs-rail-BedZMKk3.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./icon-BvmQ_aWO.js";import"./circle-alert-DuTa9E4t.js";import"./createLucideIcon-DA5lIqZ3.js";import"./triangle-alert-CpD3d934.js";import"./indicator-Vo-AIPNT.js";import"./tooltip-CChjyO9J.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CWfLPgti.js";import"./ReactStore-BQ0XEPwH.js";import"./index-HZJ1lKLR.js";import"./index-CA8a-HDo.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CsFx4ohV.js";import"./useIsoLayoutEffect-pwCGSsOl.js";import"./useRenderElement-COqxEoAy.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D8Znl3ct.js";import"./with-selector-DNWrYQQx.js";import"./FloatingRootStore-CnbWzaiy.js";import"./useOpenChangeComplete-TnWe1FSH.js";import"./useAnimationFrame-B-M0PJfd.js";import"./useOnMount-CcLGciUo.js";import"./useTimeout-Dq9HftfN.js";import"./useTransitionStatus-BofVJ6XF.js";import"./store-D-zqDfcA.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DWyCF8tY.js";import"./useBaseUiId-D-slDWIh.js";import"./safePolygon-aIh6xfKH.js";import"./useFocus-EQY2KGGp.js";import"./usePopupHandleStore-BLPsp8lS.js";import"./FloatingPortalLite-DKTMJOe4.js";import"./usePositioner-BS3FXfxb.js";import"./DirectionContext-LABnY9jb.js";import"./TabsList-LG7Xe0AY.js";import"./useControlled-jYx4KNm_.js";import"./CompositeList-BVWJ3pvN.js";import"./useCompositeListItem-CL2HwsE4.js";import"./CompositeRoot-DO7oe91l.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-CRZ_FgHV.js";import"./useCompositeItem-43eVmwVD.js";import"./inertValue-BIqI39ot.js";import"./tabs-BFwx3Oav.js";import"./arrow-right-DsuaVLKv.js";import"./heading-menu-Cf55xMIF.js";import"./dropdown-menu-KmtV1js-.js";import"./menu-parts-CgggseYq.js";import"./chevron-right-xUw_ron_.js";import"./check-CqCtNlm4.js";import"./circle-kPJ81VrM.js";import"./MenuSubmenuTrigger--NG2YaYd.js";import"./ToolbarRootContext-BnxHT6_I.js";import"./useOpenInteractionType-BpFlbutO.js";import"./useValueChanged-OFY3pa5G.js";import"./useTriggerSwitchTransition-B6yj-HC3.js";import"./useAnchoredPopupScrollLock-CqQsNn6L.js";import"./getHighlightReason-T5mCqgod.js";import"./useTypeahead-DOTZ5cvY.js";import"./Separator-DcEG0bta.js";import"./input-Br36lXZ_.js";/* empty css                    */import"./Input-nf_xCDMi.js";import"./useSetFieldFocused-KS-0np9d.js";import"./MenuList-CNDDaXMT.js";import"./getPseudoElementBounds-ClJMMQhi.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-CiMdzUg5.js";import"./useTriggerFocusGuards-zzyteOEF.js";import"./filter-B5dltq12.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-H8IQcjyX.js";import"./chevron-down-tc1sEIjr.js";import"./text-B67f6wCe.js";import"./useRender-BZL4CTuo.js";import"./dot-Dzg11ymw.js";import"./panel-tab-actions-ruGn2tdb.js";import"./loader-circle-Caw8uhMV.js";import"./sparkle-ZPjHhEnM.js";import"./plus-DZK_4QoR.js";import"./sparkles-bxF1iqIQ.js";import"./Button-C2oGO5_E.js";/* empty css               */import"./x-C8RIeHXC.js";import"./DialogRoot-CrAl-WfQ.js";import"./DialogTrigger-BC3D6S0_.js";const{expect:n,within:b}=__STORYBOOK_MODULE_TEST__;function C(e){const[t,i]=B.useState(e.activeTab);return a.jsx(v,{...e,activeTab:t,onTabChange:i})}const we={title:"Design System Package/PanelTabs",component:v,render:e=>a.jsx(C,{...e}),args:{"aria-label":"Recipe views",activeTab:"ingredients",onTabChange:()=>{},tabsAlignment:"start",appearance:"default",contentSpacing:"compact",listInset:"default",tabActions:a.jsxs(R,{emphasis:"ghost",size:"small",children:[a.jsx(S,{"aria-hidden":!0}),"Copy"]}),tabs:[{value:"ingredients",label:"Ingredients",content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"},{value:"archived",label:"Archived",content:"Old",disabled:!0}]},argTypes:{tabStyle:{control:"inline-radio",options:["underline","segmented","pill"]},tabsAlignment:{control:"inline-radio",options:["start","center"]},appearance:{control:"inline-radio",options:["default","workspace"]},contentSpacing:{control:"inline-radio",options:["compact","none"]},listInset:{control:"inline-radio",options:["default","pane"]}}},c={},m={args:{tabStyle:"pill",appearance:"workspace",tabActions:null},play:async({canvasElement:e})=>{const t=b(e).getByRole("tablist",{name:"Recipe views"});await n(t).toHaveAttribute("data-tabber-kind","pill"),await n(t).toHaveAttribute("data-size","large")}},d={args:{tabStyle:"segmented",appearance:"workspace",tabActions:null},play:async({canvasElement:e})=>{const t=b(e),i=t.getByRole("tablist",{name:"Recipe views"});await n(i).toHaveAttribute("data-tabber-kind","segmented"),await n(t.getByRole("tab",{name:"Ingredients"})).toHaveAttribute("data-selection-emphasis","strong")}},l={args:{"aria-label":"Supplier details",listInset:"pane",activeTab:"general",tabActions:null,tabs:[{value:"general",label:"General",content:a.jsx(u,{children:"Supplier type"})},{value:"catalog",label:"Ingredient catalog",content:a.jsx(u,{children:"Oat flour"})},{value:"contact",label:"Contact",content:a.jsx(u,{children:"Contact details"})}]},play:async({canvasElement:e})=>{const t=b(e),i=t.getByRole("tablist"),s=t.getByRole("tab",{name:"General"}),o=t.getByText("Supplier type"),p=i.getBoundingClientRect();if(p.width){const r=i.parentElement;if(!r)throw new Error("Missing pane tab rail");await n(r.getBoundingClientRect().width).toBeCloseTo(o.getBoundingClientRect().width),await n(r.scrollHeight).toBe(r.clientHeight),await n(s.getBoundingClientRect().left-p.left).toBeCloseTo(parseFloat(getComputedStyle(o).paddingInlineStart))}}},g={args:{tabs:[{value:"ingredients",label:a.jsxs("span",{children:["Recipe",a.jsx("br",{}),"ingredients"]}),content:"Ingredient list"},{value:"nutrition",label:"Nutrition",content:"Nutrition table"}]},play:async({canvasElement:e})=>{const t=b(e),i=t.getByRole("button",{name:"Copy"}),s=t.getByRole("tablist"),o=s.getBoundingClientRect(),p=i.getBoundingClientRect().top;if(await n(o.bottom).toBeLessThanOrEqual(p),o.width>0){const r=s.parentElement;if(!r)throw new Error("The tab list must be inside its row.");const h=r.getBoundingClientRect();await n(o.left).toBeCloseTo(h.left),await n(o.right).toBeCloseTo(h.right);const w=o.bottom-parseFloat(getComputedStyle(s).borderBottomWidth);await Promise.all(t.getAllByRole("tab").map(y=>n(y.getBoundingClientRect().bottom).toBeCloseTo(w)))}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}};const ye=["Playground","PillWorkspace","SegmentedWorkspace","FlushSheet","ActionsBelowTabs"];export{g as ActionsBelowTabs,l as FlushSheet,m as PillWorkspace,c as Playground,d as SegmentedWorkspace,ye as __namedExportsOrder,we as default};
