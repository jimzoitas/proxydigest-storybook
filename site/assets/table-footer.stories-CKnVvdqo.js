import{j as w,r as g}from"./iframe-CI-6tmy7.js";import{u as N}from"./index-vWNXlcbl.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-fG3qCpZw.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-F6TlbGBe.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-rDh10kAs.js";import"./useRender-DmLkHsaM.js";import"./useRenderElement-D4bmD4Hq.js";import"./Indicator-BRWZHiiH.js";import"./cn-a2cGjBH1.js";import"./Button-CnYsQWay.js";import"./useButton-Ryu_4Gie.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BTtlGmcF.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BTNoHK_Z.js";import"./createLucideIcon-BfWibGJW.js";import"./select-5SkXuB0z.js";import"./index-7tBPZH1H.js";import"./index-B4vMJvND.js";import"./as-child-button-ezpW-KAG.js";import"./overlay-events-XUxaImlh.js";import"./multi-search-select-Dnj6gtz4.js";import"./field-presentation-3xDTqP3V.js";/* empty css                    */import"./numeric-defaults-Da8AK_45.js";import"./command-parts-BJzFarUp.js";import"./Input-ClbTEdy2.js";import"./useTimeout-BOmxoF2O.js";import"./useOnMount-8F79bJUE.js";import"./useSetFieldFocused-CuTDfQn7.js";import"./useBaseUiId-JGpKzFHW.js";import"./reason-parts-P3LH08wZ.js";import"./useValueChanged-DiHdu5Cc.js";import"./search-Brny-Xql.js";import"./popover-CXgmED2k.js";/* empty css                 */import"./overlay-anchored-DdnUuta6.js";import"./TooltipProvider-DHdgLXGa.js";import"./ReactStore-DDVyN-JX.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DAcWubJc.js";import"./with-selector-CH0h2pxX.js";import"./FloatingRootStore-mCdpocp5.js";import"./useOpenChangeComplete--1Kg_pCc.js";import"./useAnimationFrame-Dkh5Ktl4.js";import"./useTransitionStatus-Dy8URyuQ.js";import"./store-CcNt2RWb.js";import"./useValueAsRef-DEe__0RY.js";import"./safePolygon-CcZxyb1J.js";import"./useFocus-B65kpVap.js";import"./usePopupHandleStore-BZ-UbESq.js";import"./FloatingPortalLite-C7F7w10G.js";import"./usePositioner-DgWxjseL.js";import"./DirectionContext-B1Q7bkIg.js";/* empty css                            */import"./PopoverPopup-UFOU-4wa.js";import"./useTriggerFocusGuards-DV55Lk0j.js";import"./useOpenInteractionType-DO7rUzhQ.js";import"./inertValue-CkrmCX4h.js";import"./useTriggerSwitchTransition-BIUIJzc5.js";import"./useAnchoredPopupScrollLock-CafLc3Xi.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-ztlkMoof.js";import"./PreviewCardPopup-DPJzxsXJ.js";import"./use-group-length-FIqRZQxp.js";import"./ProxyLoader-DFMiWx6W.js";import"./useTranslation-DPA1bqGU.js";import"./Typography-DxTrQJjZ.js";import"./tooltip-DCMSDHgh.js";import"./x-CqWn0zpi.js";import"./chevron-down-DpFfu3K9.js";import"./check-D4i1A0sP.js";import"./DirectionProvider-ofOYKEOq.js";import"./chevron-up-DoYH1lBe.js";import"./SelectSeparator-B-9zUxxp.js";import"./ListboxSeparator-CUBpOAqp.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-D8Qkz5UH.js";import"./getPseudoElementBounds-D07crX52.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-Bqnty30V.js";import"./CompositeList-B0Df2tzC.js";import"./useCompositeListItem-DYtC15y3.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BmBkvDRh.js";import"./helpers-C3_m0RJX.js";import"./chevrons-right-7FTJYIXB.js";import"./chevron-left-DfY_4Hwv.js";import"./chevron-right-D0CJP4du.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const Ao={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
