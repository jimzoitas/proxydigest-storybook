import{j as w,r as g}from"./iframe-CtVhrnIN.js";import{u as N}from"./index-BX7BtVq9.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-D9KDnB4M.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CU296WPO.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-tDk6F_YG.js";import"./useRender-gLB9qb_-.js";import"./useRenderElement-BBZ9Lunu.js";import"./Indicator-jEV_cMJQ.js";import"./cn-a2cGjBH1.js";import"./Button-i2YxXeEM.js";import"./useButton-DiCPZDVi.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D8cr1aQ2.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BC566kFP.js";import"./createLucideIcon-OugvbQ-O.js";import"./select-Fxq7Ymgf.js";import"./index-Cmhd5Xag.js";import"./index-o7_IAX6Q.js";import"./as-child-button-DEXAmNOa.js";import"./overlay-events-BZ4Q6j5F.js";import"./multi-search-select-D7oUE5-N.js";import"./field-presentation-BDE73tMB.js";/* empty css                    */import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-Bu80l153.js";import"./Input-B4mLqKtN.js";import"./useTimeout-CU55axPK.js";import"./useOnMount-CmXzTlEt.js";import"./useSetFieldFocused-BcI6vW_O.js";import"./useBaseUiId-z7Hp2rrY.js";import"./reason-parts-C5psDnsI.js";import"./useValueChanged-QuN8NWf3.js";import"./search-BmF4ZK7Y.js";import"./popover-BXo1phDj.js";/* empty css                 */import"./overlay-anchored-4BzYePiG.js";import"./TooltipProvider-DOPizatg.js";import"./ReactStore-B-aI_uyE.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CGEKviYi.js";import"./with-selector-BKohxYAz.js";import"./FloatingRootStore-AmuHUxfh.js";import"./useOpenChangeComplete-Db8kdGlr.js";import"./useAnimationFrame-k466lnBk.js";import"./useTransitionStatus-DxYXsUJs.js";import"./store-B67G2muQ.js";import"./useValueAsRef-thjN-Jbx.js";import"./safePolygon-CobPFG8n.js";import"./useFocus-DPkPeS4g.js";import"./usePopupHandleStore-BhAdkpOb.js";import"./FloatingPortalLite-CQy3PSfY.js";import"./usePositioner-DIrOMIhL.js";import"./DirectionContext-MxIGTBuT.js";/* empty css                            */import"./PopoverPopup-BIfksmch.js";import"./useTriggerFocusGuards-M95xaIbY.js";import"./useOpenInteractionType-CZFZ2rRw.js";import"./inertValue-DEgGZzNL.js";import"./useTriggerSwitchTransition-B9jnAv0G.js";import"./useAnchoredPopupScrollLock-B6UFgePt.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-792nmmtK.js";import"./PreviewCardPopup-D2VT8rqi.js";import"./use-group-length-DbIepXSh.js";import"./ProxyLoader-DLXAwQ7B.js";import"./useTranslation-BZFoiew8.js";import"./Typography-B61InuCO.js";import"./tooltip-N6CjIjlp.js";import"./x-DWDSwnAz.js";import"./chevron-down-Dr2Jk4Nd.js";import"./check-CnvXW9uX.js";import"./DirectionProvider-DA_SsKHi.js";import"./chevron-up-Be5KnBMT.js";import"./SelectSeparator-BSYjZpl3.js";import"./ListboxSeparator-yjH6b07f.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DMKjLMVe.js";import"./getPseudoElementBounds-gnSNPeXK.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DMjhtUFp.js";import"./CompositeList-B5BsJhqU.js";import"./useCompositeListItem-CSei2EYC.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-SZQvHHxq.js";import"./helpers-2_5ksIKw.js";import"./chevrons-right-B536Lo4i.js";import"./chevron-left-lhzUMgdq.js";import"./chevron-right-DAWmV8d_.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const Ao={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
