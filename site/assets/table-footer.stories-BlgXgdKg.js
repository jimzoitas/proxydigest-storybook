import{j as w,r as g}from"./iframe-Dp9CunYc.js";import{u as N}from"./index-CjiIMpOg.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-DfpZdEm_.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-B_CHwtR4.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-dh2Ej-eE.js";import"./useRender-Cukr7Sc1.js";import"./useRenderElement-BMQS2B-O.js";import"./Indicator-CGiNXfE6.js";import"./cn-a2cGjBH1.js";import"./Button-Bn8Tvfyn.js";import"./useButton-BaklwHI2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-QOxjTB-R.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DHVtqhpk.js";import"./createLucideIcon-DU9i4hvi.js";import"./select-CBfxuxBh.js";import"./index-BkFKpZNR.js";import"./index-CHo2YtzX.js";import"./as-child-button-o6RGjE9m.js";import"./overlay-events-BkN6hwhP.js";import"./multi-search-select--PmQOJZ8.js";import"./field-presentation-C0Ca9pez.js";/* empty css                    */import"./numeric-defaults-Da8AK_45.js";import"./command-parts-DkKgImRX.js";import"./Input-BCbxXYw-.js";import"./useTimeout-CmSkCxUl.js";import"./useOnMount-CfUXkhXA.js";import"./useSetFieldFocused-BKaLimBJ.js";import"./useBaseUiId-DVRZtKqT.js";import"./reason-parts-DBE8CJDB.js";import"./useValueChanged-Ue9AWlmU.js";import"./search-D-b4Ov_x.js";import"./popover-ByNOgouU.js";/* empty css                 */import"./overlay-anchored-UdNnidVc.js";import"./TooltipProvider-DSr-y5Sr.js";import"./ReactStore-BqCUYbdN.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DLbvVs2C.js";import"./with-selector-B96TrdsV.js";import"./FloatingRootStore-BCaye518.js";import"./useOpenChangeComplete-Xtsln21q.js";import"./useAnimationFrame-BuJhLcAI.js";import"./useTransitionStatus-DqvTOJn5.js";import"./store-CdYxoY1W.js";import"./useValueAsRef-CGJqoy0V.js";import"./safePolygon-tihxrnEv.js";import"./useFocus-BA4Wv5H9.js";import"./usePopupHandleStore-C1_iQK-d.js";import"./FloatingPortalLite-DWEGh3O_.js";import"./usePositioner-gE9mUoWB.js";import"./DirectionContext-BwWkOPBU.js";/* empty css                            */import"./PopoverPopup-CdYhZ0yJ.js";import"./useTriggerFocusGuards-mPxyUTgm.js";import"./useOpenInteractionType-4VeHqc5Z.js";import"./inertValue-DmSPlSIX.js";import"./useTriggerSwitchTransition-BSakd58q.js";import"./useAnchoredPopupScrollLock-CyA_i-iN.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CLb7Wl5a.js";import"./PreviewCardPopup-LmueShCV.js";import"./use-group-length-DiOKlk78.js";import"./ProxyLoader-ClVloolF.js";import"./useTranslation-BwUfZA5U.js";import"./Typography-sfhfHZu9.js";import"./tooltip-BpZhuq_J.js";import"./x-BEBi45P6.js";import"./chevron-down-ZkBR3vRr.js";import"./check-DHNDAnMD.js";import"./DirectionProvider-CCPoOwVN.js";import"./chevron-up-DxiuAN9y.js";import"./SelectSeparator-DGF6dK7q.js";import"./ListboxSeparator-Do4LFKwr.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DTC6qiWK.js";import"./getPseudoElementBounds-DXhufggt.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DNuW1iff.js";import"./CompositeList-DtOTbQgy.js";import"./useCompositeListItem-C9rKeyov.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-C8FE3V6S.js";import"./helpers-C3_m0RJX.js";import"./chevrons-right-DAQnM9ZI.js";import"./chevron-left-D51ndnNW.js";import"./chevron-right-BL7Mw1Z8.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const Ao={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
