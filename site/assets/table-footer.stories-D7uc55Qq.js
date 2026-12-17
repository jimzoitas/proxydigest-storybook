import{j as w,r as g}from"./iframe-Blf-cEp-.js";import{u as N}from"./index-DASF3DQx.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-ADq2W67V.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-C-6Rp4IT.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CfSgMZzs.js";import"./useRender-CE8ZORXh.js";import"./useRenderElement-CQd3PZbv.js";import"./Indicator-NCe8WeTw.js";import"./cn-a2cGjBH1.js";import"./Button-DXZzjlQI.js";import"./useButton-CCJSIU5B.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CwJrE09h.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Ci7V4FIY.js";import"./createLucideIcon-5dgP6OuR.js";import"./select-DCAPUOLj.js";import"./index-JBymQhh4.js";import"./index-DqamgHyc.js";import"./as-child-button-CfNiv5I8.js";import"./overlay-events-CcP95SN8.js";import"./multi-search-select-TgtpAcIk.js";import"./field-presentation-D2JwzNSh.js";/* empty css                    */import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-CFIw4IeY.js";import"./Input-DfglQDkR.js";import"./useTimeout-Cwm6XW9G.js";import"./useOnMount-C5xyuiY5.js";import"./useSetFieldFocused-CX-2MhhT.js";import"./useBaseUiId-BaWnTrzW.js";import"./reason-parts-CR61N-gO.js";import"./useValueChanged-C1qhQNW9.js";import"./search-DxhUgcgf.js";import"./popover-cLKO_dW1.js";/* empty css                 */import"./overlay-anchored-vf7tCROp.js";import"./TooltipProvider-Cw0V9ocF.js";import"./ReactStore-XSHAMq9d.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BOHIkS-p.js";import"./with-selector-bf6RWJFN.js";import"./FloatingRootStore-DRphEEWf.js";import"./useOpenChangeComplete-BGYdVCkW.js";import"./useAnimationFrame-q9AP3YRu.js";import"./useTransitionStatus-AkBvtA2m.js";import"./store-ugduJlKs.js";import"./useValueAsRef-DJk93XNf.js";import"./safePolygon-3YVxjLYD.js";import"./useFocus-BcXkcGc8.js";import"./usePopupHandleStore-yJLk-NZ7.js";import"./FloatingPortalLite-CxqWKoHH.js";import"./usePositioner-Bqo68RpP.js";import"./DirectionContext-Cncw-KbL.js";/* empty css                            */import"./PopoverPopup-Bv7Kqldw.js";import"./useTriggerFocusGuards-S1FbjzzD.js";import"./useOpenInteractionType-NQ3p7KY2.js";import"./inertValue-Su958yIv.js";import"./useTriggerSwitchTransition-C1og-MK0.js";import"./useAnchoredPopupScrollLock-8TlPz8WF.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CHRtuMWW.js";import"./PreviewCardPopup-DkAh8Nws.js";import"./use-group-length-DWFx32Wk.js";import"./ProxyLoader-B0Y0U8YK.js";import"./useTranslation-CjoAHMlG.js";import"./Typography-Ce-vBA1W.js";import"./tooltip-Tw_fz2Df.js";import"./x-BYEDN4yQ.js";import"./chevron-down-Bl60HOGg.js";import"./check-Cy6XBxTh.js";import"./DirectionProvider-BwK2HBCR.js";import"./chevron-up-DewXfVYc.js";import"./SelectSeparator-ClSnuML8.js";import"./ListboxSeparator-DVGKWktr.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-gU60HVvW.js";import"./getPseudoElementBounds-Cgmf97mS.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DVSReKUj.js";import"./CompositeList-qLvBxTxf.js";import"./useCompositeListItem-ClDIF2rf.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DFJpMVD5.js";import"./helpers-DiLYsdc9.js";import"./chevrons-right-DqfgwjYG.js";import"./chevron-left-CTmzfD7a.js";import"./chevron-right-B8e3VT_E.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const Ao={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
