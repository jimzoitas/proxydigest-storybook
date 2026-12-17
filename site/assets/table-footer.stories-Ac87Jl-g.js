import{j as w,r as g}from"./iframe-BjvWPnyK.js";import{u as N}from"./index-DEctWNDm.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-BNqTEd5E.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Bue4b2zr.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DeEh5QDt.js";import"./useRender-5hwJWj-m.js";import"./useRenderElement-CUxYBNVD.js";import"./Indicator-BbUXynrK.js";import"./cn-a2cGjBH1.js";import"./Button-Cx8JiHJ9.js";import"./useButton-D4TaSAup.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Jypue9m7.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Di1N_ncT.js";import"./createLucideIcon-Cst-62XH.js";import"./select-BhOqiK9f.js";import"./index-BR426Zdn.js";import"./index-BNIh_lgU.js";import"./as-child-button-DS75Nye9.js";import"./overlay-events-DF8aqJ2Z.js";import"./multi-search-select-B2vTxmXY.js";import"./field-presentation-DGsD8zYX.js";/* empty css                    */import"./numeric-defaults-BBH2NAi5.js";import"./command-parts--TNJH1zg.js";import"./Input-D6SOjwpW.js";import"./useTimeout-CG8Utu8N.js";import"./useOnMount-QWsl7amc.js";import"./useSetFieldFocused-CHdleSgQ.js";import"./useBaseUiId-BxgKKo5T.js";import"./reason-parts-DmR8x-tc.js";import"./useValueChanged-CCLhPkH7.js";import"./search-B471BAAy.js";import"./popover-B7XEbJLJ.js";/* empty css                 */import"./overlay-anchored-CAWLfGyA.js";import"./TooltipProvider-DXJle5Rn.js";import"./ReactStore-CXZSuGts.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Csep_xQR.js";import"./with-selector-BfxszuUV.js";import"./FloatingRootStore-BJ3RDSmT.js";import"./useOpenChangeComplete-B0mV3NUQ.js";import"./useAnimationFrame-KE0rP50r.js";import"./useTransitionStatus-C9Ma2ERp.js";import"./store-BYvbM3Jq.js";import"./useValueAsRef-Bpk55vz3.js";import"./safePolygon-CGDnFCJy.js";import"./useFocus-DeqVpcQJ.js";import"./usePopupHandleStore-D2Mi7w5A.js";import"./FloatingPortalLite-B5nuJI0h.js";import"./usePositioner-DZCb8KGW.js";import"./DirectionContext-CiXpF0HC.js";/* empty css                            */import"./PopoverPopup-BE_kYOgj.js";import"./useTriggerFocusGuards-CLjJVQEZ.js";import"./useOpenInteractionType-B_c1pxD5.js";import"./inertValue-dwsUwOpw.js";import"./useTriggerSwitchTransition-DjIxh34m.js";import"./useAnchoredPopupScrollLock-BnI-olqs.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BN0baKtO.js";import"./PreviewCardPopup-IUUwqY8M.js";import"./use-group-length-BhnCW1W9.js";import"./ProxyLoader-Bey2fTI0.js";import"./useTranslation-DQ-sntod.js";import"./Typography-Dfc-la4F.js";import"./tooltip-DWhsx1ZW.js";import"./x-LPDnvSpi.js";import"./chevron-down-CCuzZkPw.js";import"./check-NXqIVrE-.js";import"./DirectionProvider-D-uXxuPB.js";import"./chevron-up-DWvPja75.js";import"./SelectSeparator-C5uLfdrU.js";import"./ListboxSeparator-DahDW1rZ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-YVlhgD7R.js";import"./getPseudoElementBounds-BqI-7waA.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CB5Txu0T.js";import"./CompositeList-Q3GRf3MI.js";import"./useCompositeListItem-RR3sZueb.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BKqlIFhn.js";import"./helpers-2_5ksIKw.js";import"./chevrons-right-DlimGqdF.js";import"./chevron-left-DSSxVc37.js";import"./chevron-right-D7k8mU-8.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const Ao={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};const zo=["AsServerSideListFooter","FirstPage","MiddlePage","LastPage","WithRowSelection","SinglePage","CustomPageSizes","WithClassName","UnknownTotal","UnknownTotalFinalPage"];export{o as AsServerSideListFooter,n as CustomPageSizes,t as FirstPage,a as LastPage,r as MiddlePage,i as SinglePage,m as UnknownTotal,d as UnknownTotalFinalPage,p as WithClassName,s as WithRowSelection,zo as __namedExportsOrder,Ao as default};
