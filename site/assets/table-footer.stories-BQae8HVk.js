import{j as b,r as u}from"./iframe-BPeajDLF.js";import{u as k}from"./index-COP7wvJ2.js";import{D as w}from"./table-footer-DzKtjT1I.js";import{a as T,g as A}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-cdMVW2MV.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Dwg1s8vz.js";import"./useRender-fAgiKdFq.js";import"./useRenderElement-D7Hz2IRQ.js";import"./Indicator-BLISJSGm.js";import"./cn-a2cGjBH1.js";import"./Button-CFFvQ2Ym.js";import"./useButton-CskMvgoJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DgIeVCz7.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-LDK-Erxn.js";import"./createLucideIcon-CYtyuvSx.js";import"./select-iIs5QFVq.js";import"./index-CD7VrWgK.js";import"./index-DuvcFJ_V.js";import"./as-child-button-BZbsgavX.js";import"./overlay-events-BPgvZCUn.js";import"./multi-search-select-CgrA_383.js";import"./field-presentation-DslYEaJv.js";/* empty css                    */import"./numeric-defaults-BpAJhb5R.js";import"./command-parts-BjE1AGRT.js";import"./Input-Uukp5jKj.js";import"./useTimeout-1N53RFpS.js";import"./useOnMount-BJMNwSX5.js";import"./useLabelableId-CTjl-fkh.js";import"./useBaseUiId-BfLjVErn.js";import"./reason-parts-duFsaxk3.js";import"./useValueChanged-BYZon5JU.js";import"./search-B08OtWdM.js";import"./popover-CVkIRntL.js";/* empty css                 */import"./overlay-anchored-9ZarZm2z.js";import"./TooltipProvider-Dle0k0A_.js";import"./ReactStore-BCN7IvD0.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-iqALJC9V.js";import"./with-selector-BVNEvIi4.js";import"./FloatingRootStore-D0xu3179.js";import"./useOpenChangeComplete-C2mRIGpK.js";import"./useAnimationFrame--53RfyRP.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BB3V8fNI.js";import"./store-BQJGcbXi.js";import"./useValueAsRef-GF1bH2Yx.js";import"./safePolygon-C4_pyVsx.js";import"./useFocus-Bk7ZxzqV.js";import"./usePopupHandleStore-NRkMwCFw.js";import"./FloatingPortalLite-DnZjr2my.js";import"./usePositioner-BnfYURNs.js";import"./DirectionContext-CbveLoDu.js";/* empty css                            */import"./PopoverPopup-YFO1e-sZ.js";import"./useTriggerFocusGuards-BkWIhZef.js";import"./useOpenInteractionType-eh_fdkT1.js";import"./inertValue-B6DEv2Aa.js";import"./useTriggerSwitchTransition-DBuVu8O_.js";import"./useAnchoredPopupScrollLock-DRiBcorH.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-KXf-Q7SB.js";import"./PreviewCardPopup-CcuBfvyj.js";import"./use-group-length-_dguMu89.js";import"./ProxyLoader-CIGrSH4V.js";import"./useTranslation-CEtTCaPf.js";import"./Typography-C_Gsa9FR.js";import"./tooltip-DckIoRgs.js";import"./x-cpB0CoeQ.js";import"./chevron-down-yg6KthW3.js";import"./check-yZpLvehf.js";import"./DirectionProvider-C3xdl8p3.js";import"./chevron-up-Ch4Sdl4E.js";import"./SelectSeparator-BefuvboJ.js";import"./ListboxSeparator-BrfwKjeL.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Bfizce93.js";import"./getPseudoElementBounds-LF_xcdx7.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CA53AC6b.js";import"./CompositeList-Cf9ihhyj.js";import"./useCompositeListItem-CmOLvwx4.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CFKcJt2Q.js";import"./helpers-8fOBVBp-.js";import"./chevrons-right-CsAkdRIJ.js";import"./chevron-left-oyztuq2U.js";import"./chevron-right-rrmOsX87.js";const z=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function M({rowCount:e=50,manualPageCount:l,pageIndex:S=0,pageSize:g=10,enableRowSelection:h=!1,selectedIds:x=[],...f}){const[y]=u.useState(()=>Array.from({length:l?g:e},(c,N)=>z(N))),[P,C]=u.useState({pageIndex:S,pageSize:g}),[I,R]=u.useState(()=>Object.fromEntries(x.map(c=>[c,!0]))),v=k({data:y,columns:D,state:{pagination:P,rowSelection:I},onPaginationChange:C,onRowSelectionChange:R,getRowId:c=>c.id,getCoreRowModel:A(),enableRowSelection:h,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:T()}});return b.jsx(w,{...f,table:v})}const vo={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/table-footer.tsx`. Its source is `src/design-system/components/data-table/components/table-footer.tsx`; the usage notes below describe the original. Pagination footer rendered under every paginated DataTable: an optional 'X of Y row(s) selected' summary (only when the table has row selection, i.e. isCheckboxVisible), a 'Rows per page' Select, 'Page N of M' and outline icon buttons for first, previous, next and last page (first/last hidden below lg; the row stacks below sm). Used by 1 file, src/components/proxy-reusables/table/components/table-body.tsx. Source: src/components/proxy-reusables/table/components/table-footer.tsx."}}},args:{rowCount:50,pageIndex:0,pageSize:10,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>b.jsx(M,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:50,pageIndex:2}},a={args:{rowCount:50,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},n={args:{rowCount:6}},i={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
    rowCount: 50,
    pageIndex: 2
  }
}`,...r.parameters?.docs?.source},description:{story:"A middle page: every button enabled.",...r.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    rowCount: 50,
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
}`,...i.parameters?.docs?.source},description:{story:"Custom `pageSizeOptions` (the app never overrides the default [10, 20, 30, 40, 50]).",...i.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};const No=["AsServerSideListFooter","FirstPage","MiddlePage","LastPage","WithRowSelection","SinglePage","CustomPageSizes","WithClassName","UnknownTotal","UnknownTotalFinalPage"];export{o as AsServerSideListFooter,i as CustomPageSizes,t as FirstPage,a as LastPage,r as MiddlePage,n as SinglePage,m as UnknownTotal,d as UnknownTotalFinalPage,p as WithClassName,s as WithRowSelection,No as __namedExportsOrder,vo as default};
