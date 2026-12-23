import{j as w,r as g}from"./iframe-jAnSH5Tf.js";import{u as N}from"./index-OLYsoZY2.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-DMOYvqQe.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BbXyWn5t.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-pWiYWIpm.js";import"./useRender-CqsDVz2V.js";import"./useRenderElement-C_ZqbgEi.js";import"./Indicator-B2-1odFf.js";import"./cn-a2cGjBH1.js";import"./Button-KLXCKG0O.js";import"./useButton-Dtjz8CUJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BVITKmmJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-6XmhMPw4.js";import"./createLucideIcon-CJq1-JxC.js";import"./select-DfZ6TpBQ.js";import"./index-DFHsCDem.js";import"./index-pMdUYN2d.js";import"./as-child-button-DdlOHdew.js";import"./overlay-events-ssp0k-1J.js";import"./multi-search-select-CMN8uC1E.js";import"./field-presentation-DRG7mh-5.js";/* empty css                    */import"./numeric-defaults-sbxQajHi.js";import"./command-parts-BCJa_u5v.js";import"./Input-kKMXNKGc.js";import"./useTimeout-DVg2hEoH.js";import"./useOnMount-CaB9gnqT.js";import"./useSetFieldFocused-CgFMXiVt.js";import"./useBaseUiId-DYYp32w2.js";import"./reason-parts-CvzF1FHO.js";import"./useValueChanged-BYPq1spK.js";import"./search-v3X7bFra.js";import"./popover-DLrUP27F.js";/* empty css                 */import"./overlay-anchored-DNJoXeHa.js";import"./TooltipProvider-CwODjWWy.js";import"./ReactStore-DustbCZU.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BzxFM3co.js";import"./with-selector--a_eMcZJ.js";import"./FloatingRootStore-DSW6EyrE.js";import"./useOpenChangeComplete-Cm9eEDbO.js";import"./useAnimationFrame-Bh7rBz5_.js";import"./useTransitionStatus-DT9pWVUa.js";import"./store-BVcPV4cH.js";import"./useValueAsRef-CcYcPtl7.js";import"./safePolygon-Dy1I0ZPv.js";import"./useFocus-DZ0-eU7q.js";import"./usePopupHandleStore-BBsnSqf6.js";import"./FloatingPortalLite-DF3YPkwh.js";import"./usePositioner-BhgEs9Ja.js";import"./DirectionContext-BEZZvgrA.js";/* empty css                            */import"./PopoverPopup-_9mQYvxu.js";import"./useTriggerFocusGuards-D_eWzE8U.js";import"./useOpenInteractionType-DmKt18za.js";import"./inertValue-GhasL7wX.js";import"./useTriggerSwitchTransition-m8K7t8Wt.js";import"./useAnchoredPopupScrollLock-De_kNnqH.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DhkOXRoz.js";import"./PreviewCardPopup-BhCUojYS.js";import"./use-group-length-DRd9GZFl.js";import"./ProxyLoader-SqitUw9M.js";import"./useTranslation-7tp07toR.js";import"./Typography-PvTWqfMA.js";import"./tooltip-DGdWrwIm.js";import"./x-BhdnvFCB.js";import"./chevron-down-DT0_D9OO.js";import"./check-CvPAwSJL.js";import"./DirectionProvider-BmpP_-Z_.js";import"./chevron-up-DIAw7hVM.js";import"./SelectSeparator-DthIpYMn.js";import"./ListboxSeparator-BRlA_M2F.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BCJz8S52.js";import"./getPseudoElementBounds-DQ2WBm4_.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BVmHkhFK.js";import"./CompositeList-9_kypjgP.js";import"./useCompositeListItem-Cm9nMv8A.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BYgdIDRe.js";import"./helpers-BHBM72Vn.js";import"./chevrons-right-Bg6nJD9k.js";import"./chevron-left-Bo6ctXn5.js";import"./chevron-right-BVvJdZOs.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const Ao={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
