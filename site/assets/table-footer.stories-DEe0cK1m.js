import{j as w,r as g}from"./iframe-L_L2jDLU.js";import{u as N}from"./index-B6469P17.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-By1wcqBb.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CvUuIK-_.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B3Bc07TE.js";import"./useRender-BQnDswR6.js";import"./useRenderElement-DJTwnJG3.js";import"./Indicator-CYEptwt8.js";import"./cn-a2cGjBH1.js";import"./Button-Gvq67TsJ.js";import"./useButton-DY9ayhLi.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DudL6L7p.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Dffg4QeG.js";import"./createLucideIcon-MQepE6jg.js";import"./select-CcsoXElT.js";import"./index-CkpXmN27.js";import"./index-D8isEvQF.js";import"./as-child-button-DbIURd1H.js";import"./overlay-events-jVNqGyee.js";import"./multi-search-select-B9HqgAV6.js";import"./field-presentation-Cnf0Q-Q6.js";/* empty css                    */import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-Dx0JywiL.js";import"./Input-KetWD093.js";import"./useTimeout-CTK5VUh6.js";import"./useOnMount-C93hZwRJ.js";import"./useSetFieldFocused-D5bJ8qRW.js";import"./useBaseUiId-CqgZ9cq7.js";import"./reason-parts-BFabCsQ4.js";import"./useValueChanged-Crn8AXog.js";import"./search-rDGc0oSU.js";import"./popover-CdQqNoWB.js";/* empty css                 */import"./overlay-anchored-Czha3hFN.js";import"./TooltipProvider-4S1DLq09.js";import"./ReactStore-ClU2J9MC.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-V3gwwIIl.js";import"./with-selector-DT8BpbQ9.js";import"./FloatingRootStore-D7d9KgFx.js";import"./useOpenChangeComplete-ClKrWuQK.js";import"./useAnimationFrame-CDKjiY5B.js";import"./useTransitionStatus-BXD3_2Qy.js";import"./store-BsRTqaQg.js";import"./useValueAsRef-Bsdll4pw.js";import"./safePolygon-BcJYc9AJ.js";import"./useFocus-Dl_CV-TL.js";import"./usePopupHandleStore-BSjdl8b6.js";import"./FloatingPortalLite-CX3dkGp2.js";import"./usePositioner-Dccozv9n.js";import"./DirectionContext-DhMZjkDG.js";/* empty css                            */import"./PopoverPopup-B8x0Ih70.js";import"./useTriggerFocusGuards-ChLuYOrv.js";import"./useOpenInteractionType-D7oSuBMe.js";import"./inertValue-xg_hMeF3.js";import"./useTriggerSwitchTransition-BsCgQalg.js";import"./useAnchoredPopupScrollLock-BU91oswK.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D2rG8O0u.js";import"./PreviewCardPopup-4xQNSgId.js";import"./use-group-length-BJVcRQ3C.js";import"./ProxyLoader-C_vOp7I-.js";import"./useTranslation-C7aTMyrC.js";import"./Typography-D2zDk9CP.js";import"./tooltip-D6UtKiqT.js";import"./x-BJgO5GTf.js";import"./chevron-down-B_vWzhL8.js";import"./check--5rsf0vQ.js";import"./DirectionProvider-q-sxaWvM.js";import"./chevron-up-g3v6OO3K.js";import"./SelectSeparator-Dbtexdii.js";import"./ListboxSeparator-OpZN0KwB.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CZMrpmhb.js";import"./getPseudoElementBounds-DEytlkmm.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CIgO5IV3.js";import"./CompositeList-Ca6s0Z_9.js";import"./useCompositeListItem-C5QhXbgq.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CadQUo2k.js";import"./helpers-2_5ksIKw.js";import"./chevrons-right-6KkW2Aqg.js";import"./chevron-left-Cby4RgIx.js";import"./chevron-right-DMwHlC8a.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const Ao={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
