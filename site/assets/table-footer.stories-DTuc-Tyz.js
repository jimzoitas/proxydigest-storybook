import{j as g,r as w}from"./iframe-B69oMrzx.js";import{u as k}from"./index-DaLIDsAq.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-Dn-WNN24.js";import{a as E,g as D}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Cb6gaVmX.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DgyURsWo.js";import"./useRender-Qc0Dfvpw.js";import"./useRenderElement-uvKygCrS.js";import"./Indicator-Di03uPg_.js";import"./cn-a2cGjBH1.js";import"./Button-BZqgqhiP.js";import"./useButton-08JcNsG2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BGD7jfQk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BQjRs12D.js";import"./createLucideIcon-Bff3bk32.js";import"./select-uUx1MgbT.js";import"./index-CV5fMyIf.js";import"./index-D94Nps8l.js";import"./as-child-button-BmgPW-mM.js";import"./overlay-events-DTKLzTV-.js";import"./multi-search-select-BGKP_u-D.js";import"./field-presentation-XYtQNy54.js";/* empty css                    */import"./numeric-defaults-Da8AK_45.js";import"./command-parts-BGru95fm.js";import"./Input-cg_3FPH_.js";import"./useTimeout-B20nLTnV.js";import"./useOnMount-BWVFDxbU.js";import"./useSetFieldFocused-DwMgINNK.js";import"./useBaseUiId-Bo7VP1IA.js";import"./reason-parts-B_hpkUhN.js";import"./useValueChanged-CLMU9x5I.js";import"./search-DlTpzO2_.js";import"./popover-s8ug6qnc.js";/* empty css                 */import"./overlay-anchored-CJAlW3VO.js";import"./TooltipProvider-Bx6lSdQg.js";import"./ReactStore-A4ypEhQa.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-w8fUjcte.js";import"./with-selector-BPxRF2t4.js";import"./FloatingRootStore-DXyprZmF.js";import"./useOpenChangeComplete-DbTTZdbb.js";import"./useAnimationFrame-Co37yyfz.js";import"./useTransitionStatus-D1q0CDS-.js";import"./store-DrVHfd9m.js";import"./useValueAsRef-riDCYBAW.js";import"./safePolygon-Btba_pLt.js";import"./useFocus-B_bJ5HqB.js";import"./usePopupHandleStore-ByYxxVIc.js";import"./FloatingPortalLite-DOF1UVy0.js";import"./usePositioner-C0vLmpO8.js";import"./DirectionContext-BjzoifhI.js";/* empty css                            */import"./PopoverPopup-CzZx-7ld.js";import"./useTriggerFocusGuards-BhLJjPbb.js";import"./useOpenInteractionType-BhLFdyP-.js";import"./inertValue-C0eGclUW.js";import"./useTriggerSwitchTransition-tLorG-vq.js";import"./useAnchoredPopupScrollLock-BsXchED2.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CvYvSEgM.js";import"./PreviewCardPopup-GIJ8J4b6.js";import"./use-group-length-BuoQpfZu.js";import"./ProxyLoader-_0Vnz0Yf.js";import"./useTranslation-D9wtnHAe.js";import"./Typography-DAvGZiuT.js";import"./tooltip-CxdpJb3C.js";import"./x-Dxv7nZqv.js";import"./chevron-down-qZqOVk1G.js";import"./check-CceFVmvx.js";import"./DirectionProvider-C4xnvohX.js";import"./chevron-up-C63uL4n1.js";import"./SelectSeparator-DzU-4rwn.js";import"./ListboxSeparator-ClK29WIm.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BeNW-lKu.js";import"./getPseudoElementBounds-UTsUhIhk.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CeXOoOuV.js";import"./CompositeList-BajVZj_6.js";import"./useCompositeListItem-DUdxRL-f.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-AxKh1dpu.js";import"./helpers-C3_m0RJX.js";import"./chevrons-right-BFdrBOp0.js";import"./chevron-left-DT1qiPHH.js";import"./chevron-right-CwAIh9st.js";const j=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),F=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function f({rowCount:e=50,manualPageCount:u,pageIndex:P=0,pageSize:h=b,enableRowSelection:x=!1,selectedIds:C=[],...y}){const[I]=w.useState(()=>Array.from({length:u?h:e},(d,z)=>j(z))),[R,T]=w.useState({pageIndex:P,pageSize:h}),[v,A]=w.useState(()=>Object.fromEntries(C.map(d=>[d,!0]))),N=k({data:I,columns:F,state:{pagination:R,rowSelection:v},onPaginationChange:T,onRowSelectionChange:A,getRowId:d=>d.id,getCoreRowModel:D(),enableRowSelection:x,enableMultiRowSelection:!0,...u?{manualPagination:!0,pageCount:u}:{getPaginationRowModel:E()}});return g.jsx(S,{...y,table:N})}const Ao={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>g.jsx(f,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},n={args:{rowCount:6}},i={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},c={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},l={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}},m={args:{rowCount:6,enableRowSelection:!0},render:e=>g.jsx("div",{className:"pf-story-pagination-sheet",children:g.jsx(f,{...e})})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source},description:{story:"With row selection enabled (isCheckboxVisible tables) the left summary appears.",...s.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    rowCount: 6
  }
}`,...n.parameters?.docs?.source},description:{story:"Everything fits on one page: all four buttons disabled.",...n.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    pageSizeOptions: [5, 25, 100],
    rowCount: 120,
    pageSize: 25
  }
}`,...i.parameters?.docs?.source},description:{story:"Custom `pageSizeOptions` (the supplied choices are shown in order).",...i.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    className: "pf-story-data-grid-table-footer-footer-surface",
    rowCount: 30
  }
}`,...p.parameters?.docs?.source},description:{story:"Extra classes reach the wrapper.",...p.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    manualPageCount: -1,
    hasNextPage: true,
    enableRowSelection: true
  }
}`,...c.parameters?.docs?.source},description:{story:"APIs without a total expose only whether a next page exists.",...c.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    manualPageCount: -1,
    pageIndex: 2,
    hasNextPage: false
  }
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    rowCount: 6,
    enableRowSelection: true
  },
  render: args => <div className="pf-story-pagination-sheet">
      <PaginationHarness {...args} />
    </div>
}`,...m.parameters?.docs?.source},description:{story:"On a desktop viewport, the footer still uses the available sheet width.",...m.parameters?.docs?.description}}};const No=["AsServerSideListFooter","FirstPage","MiddlePage","LastPage","WithRowSelection","SinglePage","CustomPageSizes","WithClassName","UnknownTotal","UnknownTotalFinalPage","InsideSheet"];export{o as AsServerSideListFooter,i as CustomPageSizes,t as FirstPage,m as InsideSheet,a as LastPage,r as MiddlePage,n as SinglePage,c as UnknownTotal,l as UnknownTotalFinalPage,p as WithClassName,s as WithRowSelection,No as __namedExportsOrder,Ao as default};
