import{j as w,r as g}from"./iframe-dabBkAVH.js";import{u as N}from"./index-QQa_Dgta.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-BTwu2hh6.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Bk08_pIi.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-aT0xSIxP.js";import"./useRender-DX09Giy5.js";import"./useRenderElement-rc2JF_xQ.js";import"./Indicator-Na6U93xT.js";import"./cn-a2cGjBH1.js";import"./Button-BDU1n8eZ.js";import"./useButton-CMdBFZvI.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DgfjVeCV.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CXJ1mjmi.js";import"./createLucideIcon-X_Lnu825.js";import"./select-OeCR3Iup.js";import"./index-zawmmBQJ.js";import"./index--355l5Eh.js";import"./as-child-button-B8FH0c0c.js";import"./overlay-events-CNet8Y6q.js";import"./multi-search-select-BFcn4BM-.js";import"./field-presentation-BucnWA29.js";/* empty css                    */import"./numeric-defaults-Cin2B-GS.js";import"./command-parts-BD6bJykY.js";import"./Input-c_pGnvma.js";import"./useTimeout-JezD2cwt.js";import"./useOnMount-C-SbQmne.js";import"./useSetFieldFocused-FJxEYvCV.js";import"./useBaseUiId-DJyKjdf_.js";import"./reason-parts-CCIHeiG3.js";import"./useValueChanged-DkgwSQeh.js";import"./search-D6T0G5Hs.js";import"./popover-w3p1CjXJ.js";/* empty css                 */import"./overlay-anchored-BWzux67b.js";import"./TooltipProvider-CAOylTV4.js";import"./ReactStore-BZMU7m-I.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CiFF1gwA.js";import"./with-selector-BJpiqjkU.js";import"./FloatingRootStore-D7gMhtP2.js";import"./useOpenChangeComplete-C0tDuRvw.js";import"./useAnimationFrame-B_NLnW7h.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DQB0EswQ.js";import"./store-CBU86Uma.js";import"./useValueAsRef-DJPPZLDl.js";import"./safePolygon-DCTuNZTd.js";import"./useFocus-BWL9Y56d.js";import"./usePopupHandleStore-C_Dx6ZfT.js";import"./FloatingPortalLite-DIfnhDis.js";import"./usePositioner-f2iH6L6-.js";import"./DirectionContext-CLyMbx6z.js";/* empty css                            */import"./PopoverPopup-BDwQg9Qo.js";import"./useTriggerFocusGuards-KINf7j8W.js";import"./useOpenInteractionType-Oq8xleSm.js";import"./inertValue-BsQm4F06.js";import"./useTriggerSwitchTransition-DJuu6mYZ.js";import"./useAnchoredPopupScrollLock-BFk9gkDz.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DfgCjerw.js";import"./PreviewCardPopup-B5nqi3cV.js";import"./use-group-length-C8kIuvbP.js";import"./ProxyLoader-DP46gOp5.js";import"./useTranslation-DUHab8WI.js";import"./Typography-CjCCvOQV.js";import"./tooltip-DMp4_4aV.js";import"./x-BYBUsFWm.js";import"./chevron-down-C0l0B-7Z.js";import"./check-BHKTtaxE.js";import"./DirectionProvider-CVisoXK7.js";import"./chevron-up-DeYJt_uz.js";import"./SelectSeparator-JmxuiR6M.js";import"./ListboxSeparator-CneR13XH.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Cjb8joPd.js";import"./getPseudoElementBounds-B0yLTrmg.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-fzKcNREi.js";import"./CompositeList-BHWmwjDF.js";import"./useCompositeListItem-DwrxHhPt.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DpSOikDc.js";import"./helpers-B0NzCO3T.js";import"./chevrons-right-_nSfXlvR.js";import"./chevron-left-Cix1YToh.js";import"./chevron-right-8PQZaJuy.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const zo={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
