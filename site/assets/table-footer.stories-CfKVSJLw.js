import{j as w,r as g}from"./iframe-DYGtioNv.js";import{u as N}from"./index-rXhKcJzc.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-mDomajzs.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-X03ApB4C.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DEgavJSF.js";import"./useRender-BbLL4HO0.js";import"./useRenderElement-DR3yhRnt.js";import"./Indicator-B3J7QFkt.js";import"./cn-a2cGjBH1.js";import"./Button-DJEJvCoY.js";import"./useButton-CZC1Taps.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BXLmo7rr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BjWcAAyD.js";import"./createLucideIcon-B30igjAy.js";import"./select-B2G21F7r.js";import"./index-CCW05IfG.js";import"./index-PRhq--oT.js";import"./as-child-button-BtQ8GhYB.js";import"./overlay-events-CaRYTx_d.js";import"./multi-search-select-jQq4y-OS.js";import"./field-presentation-BBwcvq7r.js";/* empty css                    */import"./numeric-defaults-RYMSUR0g.js";import"./command-parts-CmSqe2vo.js";import"./Input-LOXT-S9D.js";import"./useTimeout-Do_ZeejS.js";import"./useOnMount-B-3VP2wt.js";import"./useSetFieldFocused-CrNVGihK.js";import"./useBaseUiId-NKF3W0KO.js";import"./reason-parts-DHJMwsQt.js";import"./useValueChanged-MzWuq7IR.js";import"./search-CSyrYKaS.js";import"./popover-B2LGpA7Q.js";/* empty css                 */import"./overlay-anchored-D8nH3WU-.js";import"./TooltipProvider-X0oB4fQa.js";import"./ReactStore-CR3ggEkW.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CGOFJCXM.js";import"./with-selector-BSskySs7.js";import"./FloatingRootStore-C3be6JX-.js";import"./useOpenChangeComplete-J8EMYJEZ.js";import"./useAnimationFrame-BSs2bGIB.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-D_J_jPTp.js";import"./store-D_tAk4w5.js";import"./useValueAsRef-D7f4RCu5.js";import"./safePolygon-G0NNuTRR.js";import"./useFocus-Cr_RS8qW.js";import"./usePopupHandleStore-BUu457le.js";import"./FloatingPortalLite-DpXmVHVa.js";import"./usePositioner-BwrgRt0m.js";import"./DirectionContext-2P05GK62.js";/* empty css                            */import"./PopoverPopup-BlrWXPC_.js";import"./useTriggerFocusGuards-DIpeFpOt.js";import"./useOpenInteractionType-Ci_5a6JB.js";import"./inertValue-GICdfivF.js";import"./useTriggerSwitchTransition-CY3XOl3_.js";import"./useAnchoredPopupScrollLock-C_KrHU0K.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-N-oV0ow1.js";import"./PreviewCardPopup-Ddp9yHC2.js";import"./use-group-length-C7bC8JFm.js";import"./ProxyLoader-DGHfCHso.js";import"./useTranslation-CKumDcMe.js";import"./Typography-Co81abdc.js";import"./tooltip-BmaNJ56p.js";import"./x-m2p9NyBC.js";import"./chevron-down-C6lFJiyr.js";import"./check-Bvi6csq7.js";import"./DirectionProvider-Cm6pEG50.js";import"./chevron-up-BR7sE5Fl.js";import"./SelectSeparator-BT4W8ftS.js";import"./ListboxSeparator-CQ5uYeNt.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CQKkEWc5.js";import"./getPseudoElementBounds-BJlTpbzW.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CRp3znBJ.js";import"./CompositeList-CHeb6D-K.js";import"./useCompositeListItem-DCSq_mVc.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BlKws8uR.js";import"./helpers-hdzutEfv.js";import"./chevrons-right-Brzaup5S.js";import"./chevron-left-noUOXn2x.js";import"./chevron-right-Cy7iqHnE.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const zo={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    manualPageCount: 12
  }
}`,...o.parameters?.docs?.source},description:{story:"A list module's table: server-side pagination (12 pages known from the API meta), no selection column.",...o.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    rowCount: 50,
    pageIndex: 0
  }
}`,...t.parameters?.docs?.source},description:{story:"First page: previous/first buttons disabled.",...t.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    rowCount: 125,
    pageIndex: 2
  }
}`,...r.parameters?.docs?.source},description:{story:"A middle page: every button enabled.",...r.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    rowCount: 125,
    pageIndex: 4
  }
}`,...a.parameters?.docs?.source},description:{story:"Last page: next/last buttons disabled.",...a.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    rowCount: 25,
    enableRowSelection: true,
    selectedIds: ["prod-2", "prod-5", "prod-7"]
  }
}`,...s.parameters?.docs?.source},description:{story:"With row selection enabled (isCheckboxVisible tables) the left summary appears.",...s.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    rowCount: 6
  }
}`,...i.parameters?.docs?.source},description:{story:"Everything fits on one page: all four buttons disabled.",...i.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    pageSizeOptions: [5, 25, 100],
    rowCount: 120,
    pageSize: 25
  }
}`,...n.parameters?.docs?.source},description:{story:"Custom `pageSizeOptions` (the supplied choices are shown in order).",...n.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    className: "pf-story-data-grid-table-footer-footer-surface",
    rowCount: 30
  }
}`,...p.parameters?.docs?.source},description:{story:"Extra classes reach the wrapper.",...p.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    manualPageCount: -1,
    hasNextPage: true,
    enableRowSelection: true
  }
}`,...m.parameters?.docs?.source},description:{story:"APIs without a total expose only whether a next page exists.",...m.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    manualPageCount: -1,
    pageIndex: 2,
    hasNextPage: false
  }
}`,...d.parameters?.docs?.source}}};const No=["AsServerSideListFooter","FirstPage","MiddlePage","LastPage","WithRowSelection","SinglePage","CustomPageSizes","WithClassName","UnknownTotal","UnknownTotalFinalPage"];export{o as AsServerSideListFooter,n as CustomPageSizes,t as FirstPage,a as LastPage,r as MiddlePage,i as SinglePage,m as UnknownTotal,d as UnknownTotalFinalPage,p as WithClassName,s as WithRowSelection,No as __namedExportsOrder,zo as default};
