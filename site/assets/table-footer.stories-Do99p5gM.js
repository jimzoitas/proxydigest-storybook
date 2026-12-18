import{j as w,r as g}from"./iframe-D6k73QMm.js";import{u as N}from"./index-z0VBJnhT.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-BPdWktq9.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CuQL0w_j.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CoQ8frr6.js";import"./useRender-Lj5gCJuO.js";import"./useRenderElement-DLWMr79r.js";import"./Indicator-CWOPgUgm.js";import"./cn-a2cGjBH1.js";import"./Button-Cb3enDwM.js";import"./useButton-Bd7_r3dI.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-8VCqzGXI.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Cg2NAaA6.js";import"./createLucideIcon-52Hc16Tq.js";import"./select-CUv4MvBI.js";import"./index-DfV0GzNF.js";import"./index-CRaZcbcB.js";import"./as-child-button-CQbg43mK.js";import"./overlay-events-XkVvRHMn.js";import"./multi-search-select-DS6xlagx.js";import"./field-presentation-CTX9Y_Zf.js";/* empty css                    */import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-CyukQ-F1.js";import"./Input-C-cZMT97.js";import"./useTimeout-6_PgqXpK.js";import"./useOnMount-DgOuQNCk.js";import"./useSetFieldFocused-CBKneqea.js";import"./useBaseUiId-CwyRumm4.js";import"./reason-parts-DWHT1-1V.js";import"./useValueChanged-BCK7ajwh.js";import"./search-BQsaxK_c.js";import"./popover-BZB5BZWV.js";/* empty css                 */import"./overlay-anchored-B_5nE3uV.js";import"./TooltipProvider-bl8ZCcll.js";import"./ReactStore-DtOnUjMs.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B4KGj2P0.js";import"./with-selector-Df0JNg6p.js";import"./FloatingRootStore-BYoLQQJX.js";import"./useOpenChangeComplete-Fn1d6fBb.js";import"./useAnimationFrame-BfsboZNv.js";import"./useTransitionStatus-C7fwhdXF.js";import"./store-B79kwABN.js";import"./useValueAsRef-CaeD96w0.js";import"./safePolygon-C075Vuvf.js";import"./useFocus-BM4Wq0zy.js";import"./usePopupHandleStore-Bpa3Akzr.js";import"./FloatingPortalLite-mhAbl8KQ.js";import"./usePositioner-TgvubrMy.js";import"./DirectionContext-5djFap7b.js";/* empty css                            */import"./PopoverPopup-CcHaGXpn.js";import"./useTriggerFocusGuards-Bw7bFX1K.js";import"./useOpenInteractionType-FeVgB573.js";import"./inertValue-CtMJa9AT.js";import"./useTriggerSwitchTransition-DLz2vs2l.js";import"./useAnchoredPopupScrollLock-Bdw3rxd9.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Ce47K-dZ.js";import"./PreviewCardPopup-CbQTPZFu.js";import"./use-group-length-qLfaEa-6.js";import"./ProxyLoader-YRmC51oM.js";import"./useTranslation-BctwZFq9.js";import"./Typography-Cw04vrgv.js";import"./tooltip-C7M3GGiz.js";import"./x-D9dUdEcc.js";import"./chevron-down-CC6gMy8C.js";import"./check-BF2et5oU.js";import"./DirectionProvider-DnRR2Avw.js";import"./chevron-up-CM5tSNuG.js";import"./SelectSeparator-DZ5e4HxL.js";import"./ListboxSeparator-BMV2BOb-.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-VIzdiTlS.js";import"./getPseudoElementBounds-Fi_98rH3.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BVVa1uFS.js";import"./CompositeList-DneV_9l1.js";import"./useCompositeListItem-CxBtS9Xy.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BO_hC76L.js";import"./helpers-2_5ksIKw.js";import"./chevrons-right-C98-Cy3P.js";import"./chevron-left-mEzNQ7K5.js";import"./chevron-right-5WyGbOz7.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const Ao={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
