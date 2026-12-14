import{j as w,r as g}from"./iframe-BoKmal37.js";import{u as N}from"./index-DYNhQQ5B.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-BVw1T1j9.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-C5PsetZu.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-By_Q2vuH.js";import"./useRender-BYbPOVf9.js";import"./useRenderElement--7wbqivH.js";import"./Indicator-CdwItdhC.js";import"./cn-a2cGjBH1.js";import"./Button-KD4cC_r7.js";import"./useButton-DoSxRSrh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-rr3doCLQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-B1OTpYYh.js";import"./createLucideIcon-DGnR6i5e.js";import"./select-DKRs1JE-.js";import"./index-CjAr7QnP.js";import"./index-BHd8oUH9.js";import"./as-child-button-D_TVKb1I.js";import"./overlay-events-BI-XB-08.js";import"./multi-search-select-Bn7NBqP-.js";import"./field-presentation-BEKcsEQf.js";/* empty css                    */import"./numeric-defaults-Cin2B-GS.js";import"./command-parts-BwovpJc0.js";import"./Input-sy4oimKf.js";import"./useTimeout-CH7IJNrN.js";import"./useOnMount-B3EognQt.js";import"./useSetFieldFocused-B7tMFsS6.js";import"./useBaseUiId-DrPWo2yB.js";import"./reason-parts-DlQXkloK.js";import"./useValueChanged-BNqvqEcQ.js";import"./search-BFYjtLtv.js";import"./popover-BgAqxLJD.js";/* empty css                 */import"./overlay-anchored-De2RoJkX.js";import"./TooltipProvider-WfxxVjLz.js";import"./ReactStore-BR2X5egf.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-FSAP1RMO.js";import"./with-selector-CPAqP17f.js";import"./FloatingRootStore-CGb7ibj8.js";import"./useOpenChangeComplete-B5cZq8e9.js";import"./useAnimationFrame-cxghULwK.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BvptUQzi.js";import"./store-LXd43gM2.js";import"./useValueAsRef-DsQJubK9.js";import"./safePolygon-5Q20Qu8I.js";import"./useFocus-D-Swwuxh.js";import"./usePopupHandleStore-cBpD9D2T.js";import"./FloatingPortalLite-BZfQ1D6-.js";import"./usePositioner-BcyHelQl.js";import"./DirectionContext-CLCizIR2.js";/* empty css                            */import"./PopoverPopup-CIHvmfud.js";import"./useTriggerFocusGuards-eOf9yGEl.js";import"./useOpenInteractionType-Wzyrf-l5.js";import"./inertValue-DXTdNiSv.js";import"./useTriggerSwitchTransition-Digf_3Hy.js";import"./useAnchoredPopupScrollLock-MZMSEeBj.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BPjjYl5m.js";import"./PreviewCardPopup-NDNUM6fT.js";import"./use-group-length-BRN6yfH8.js";import"./ProxyLoader-BqTnGbLd.js";import"./useTranslation-CICRnEQL.js";import"./Typography-D6UYXwyK.js";import"./tooltip-BWSodZ_R.js";import"./x-tcju9kru.js";import"./chevron-down-7GFgzRFR.js";import"./check-DTfig5Tq.js";import"./DirectionProvider-CeKnCbuu.js";import"./chevron-up-BOnJzzt4.js";import"./SelectSeparator-CtcYJ5RL.js";import"./ListboxSeparator-DkWQ3Awh.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-gLTV26S_.js";import"./getPseudoElementBounds-DwZ6o-YD.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DTMyz2jq.js";import"./CompositeList-CBvDRWYd.js";import"./useCompositeListItem-PGOtOcD6.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-D-5HkQWK.js";import"./helpers-B0NzCO3T.js";import"./chevrons-right-BAjHdsf3.js";import"./chevron-left-DrYdjIO9.js";import"./chevron-right-BNs7O-oA.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const zo={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
