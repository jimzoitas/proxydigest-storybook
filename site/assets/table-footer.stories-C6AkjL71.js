import{j as w,r as g}from"./iframe-QA_uH5ti.js";import{u as N}from"./index-DDnyZYAV.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-DR78mMzd.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DQ8xzdai.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DYSZR-Ac.js";import"./useRender-B9h78jZw.js";import"./useRenderElement-KWb7kbHj.js";import"./Indicator-kJl1uhdE.js";import"./cn-a2cGjBH1.js";import"./Button-BM318uSE.js";import"./useButton-DULcxPk2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-B6jtr4uM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DdaUUCN2.js";import"./createLucideIcon-C3HJnK86.js";import"./select-BiSmqrlZ.js";import"./index-DcivGqGb.js";import"./index-BRi4IfvX.js";import"./as-child-button-BlIPlXbE.js";import"./overlay-events-CoPnQEj1.js";import"./multi-search-select-DOa9ehwh.js";import"./field-presentation-Bf7xjK0k.js";/* empty css                    */import"./numeric-defaults-Cin2B-GS.js";import"./command-parts-DSyO41j3.js";import"./Input-CqzUEMsO.js";import"./useTimeout-DIFyUuCx.js";import"./useOnMount-Dfaujq5s.js";import"./useSetFieldFocused-CY8OZwrU.js";import"./useBaseUiId-DnBRXq-4.js";import"./reason-parts-CXwUG9Zh.js";import"./useValueChanged-OZqZjjIl.js";import"./search-C0kouf-6.js";import"./popover-D0NaUcXi.js";/* empty css                 */import"./overlay-anchored-D2hp808P.js";import"./TooltipProvider-D52bxFSD.js";import"./ReactStore-VZOlHBrS.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DYEKQTXb.js";import"./with-selector-b5ioj3Le.js";import"./FloatingRootStore-Dy9eYE6r.js";import"./useOpenChangeComplete-GLU7WWyb.js";import"./useAnimationFrame-D2VCA1Sk.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cy4aUdn6.js";import"./store-DAzCLES7.js";import"./useValueAsRef-DJtOfgo9.js";import"./safePolygon-CWIlHljm.js";import"./useFocus-C2mK4BDQ.js";import"./usePopupHandleStore-QAhy7q_r.js";import"./FloatingPortalLite-DHh77jDt.js";import"./usePositioner-C17let4o.js";import"./DirectionContext-DTKz_Co1.js";/* empty css                            */import"./PopoverPopup-DgMStdG2.js";import"./useTriggerFocusGuards-C1my4hwE.js";import"./useOpenInteractionType-wPoPcz80.js";import"./inertValue-CnLGZ1Vx.js";import"./useTriggerSwitchTransition-JiYm8lXp.js";import"./useAnchoredPopupScrollLock-Bb_Vv-OH.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DIJdO99u.js";import"./PreviewCardPopup-B8ZkvLB3.js";import"./use-group-length-BvOvbkED.js";import"./ProxyLoader-DdnT6-bq.js";import"./useTranslation-CZ6qJK-w.js";import"./Typography-DUk2MC-5.js";import"./tooltip-BTmwlcho.js";import"./x-BcJGO_P2.js";import"./chevron-down-BaPaiYgq.js";import"./check-CmlKEwEa.js";import"./DirectionProvider-DA2YmT-y.js";import"./chevron-up-8n7x4LEF.js";import"./SelectSeparator-Bd2TrC3i.js";import"./ListboxSeparator-CFwPIYXq.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CRbIzgmT.js";import"./getPseudoElementBounds-BuAUCDBY.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-o6FdcJGJ.js";import"./CompositeList-C0WEFUbG.js";import"./useCompositeListItem-DXvQnxqu.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BL7LYkPi.js";import"./helpers-BlGt2vrg.js";import"./chevrons-right-CIplkSb3.js";import"./chevron-left-Ckp-Pl_0.js";import"./chevron-right-DivspyGD.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const zo={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
