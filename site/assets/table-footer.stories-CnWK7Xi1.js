import{j as w,r as g}from"./iframe-D0h-Lk4s.js";import{u as N}from"./index-fYdbiUow.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-BpOQC_65.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-SXO08Nr4.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-C2LRPJ_v.js";import"./useRender-DRV-Zd3B.js";import"./useRenderElement-CcssmKdt.js";import"./Indicator-BkUOdBAY.js";import"./cn-a2cGjBH1.js";import"./Button-DKkDet09.js";import"./useButton-aMJKXEgi.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-WUPvh0Ph.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CAd1VABf.js";import"./createLucideIcon-DEfDk85x.js";import"./select-DhVEoX8p.js";import"./index-DlAkHyxs.js";import"./index-D6OWfgnc.js";import"./as-child-button-b8FspopS.js";import"./overlay-events-DVMEKQjZ.js";import"./multi-search-select-DDULPKLu.js";import"./field-presentation-CsEqC0Os.js";/* empty css                    */import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-rxd01Mcj.js";import"./Input-DHjH0MSr.js";import"./useTimeout-Btor2Azf.js";import"./useOnMount-BICXmG-Z.js";import"./useSetFieldFocused-COZbJbno.js";import"./useBaseUiId-DrfP4AgD.js";import"./reason-parts-B6BVsKkQ.js";import"./useValueChanged-BNMBYvk0.js";import"./search-CuCa2Ou4.js";import"./popover-BIHagMIt.js";/* empty css                 */import"./overlay-anchored-_Nnfu-ji.js";import"./TooltipProvider-DIvrmUf8.js";import"./ReactStore-CEKYNXJ3.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-jyNHmt4r.js";import"./with-selector-DVTwv6Yk.js";import"./FloatingRootStore-D3-k7Ed0.js";import"./useOpenChangeComplete-C_u2f84C.js";import"./useAnimationFrame-BPp2FDYA.js";import"./useTransitionStatus-5hb4MVmn.js";import"./store-DhY9eeRQ.js";import"./useValueAsRef-Bo2we98T.js";import"./safePolygon-D1IEBWj7.js";import"./useFocus-B7bu8aLY.js";import"./usePopupHandleStore-DvnCoRJv.js";import"./FloatingPortalLite-Dhbe8HFg.js";import"./usePositioner-AqT4RiOE.js";import"./DirectionContext-BnhcD8W2.js";/* empty css                            */import"./PopoverPopup-Bv70Fa-M.js";import"./useTriggerFocusGuards-BG9-8u41.js";import"./useOpenInteractionType-DPwnFgdW.js";import"./inertValue-duMP58Pc.js";import"./useTriggerSwitchTransition-dhvpGgup.js";import"./useAnchoredPopupScrollLock-CcFKzSIT.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BbCPFjgj.js";import"./PreviewCardPopup-_JhVOc5n.js";import"./use-group-length-D31aKM1A.js";import"./ProxyLoader-q7Q0ULWg.js";import"./useTranslation-C6oiz6VH.js";import"./Typography-C54Y1dLx.js";import"./tooltip-BBpQ5cyu.js";import"./x-BLRW8XXn.js";import"./chevron-down-Djy4pqhD.js";import"./check-CVOMYkmp.js";import"./DirectionProvider-C27hr8NJ.js";import"./chevron-up-BYJVou9e.js";import"./SelectSeparator-BqsnBt13.js";import"./ListboxSeparator-k0E2ttpu.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BQWaCWp_.js";import"./getPseudoElementBounds-BOoQSA5M.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DUxmc4tx.js";import"./CompositeList-C-BrJk4M.js";import"./useCompositeListItem-bDQPjaaA.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BhG1YVN9.js";import"./helpers-2_5ksIKw.js";import"./chevrons-right-6HJPpSrE.js";import"./chevron-left-BiS-Iw4H.js";import"./chevron-right-CWxeyCV-.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const Ao={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
