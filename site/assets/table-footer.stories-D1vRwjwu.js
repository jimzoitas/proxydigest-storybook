import{j as w,r as g}from"./iframe-Sl9476fi.js";import{u as N}from"./index-CVbmOX4r.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-D2kbLaFV.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-B24zqb9a.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DImzEioU.js";import"./useRender-DUuI_Ni7.js";import"./useRenderElement-iv3Q1r-a.js";import"./Indicator-kGl4Exg2.js";import"./cn-a2cGjBH1.js";import"./Button-hFmAV1bL.js";import"./useButton-CZCHCmN7.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CGYThbgP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BTc7HcIg.js";import"./createLucideIcon-csgJm7aA.js";import"./select-Cjl3xiv7.js";import"./index-DVjkwZ4X.js";import"./index-BEXdnYXz.js";import"./as-child-button-BKUn6EJw.js";import"./overlay-events-DX0noCzG.js";import"./multi-search-select-AvbUssiW.js";import"./field-presentation-_H_wDc1Z.js";/* empty css                    */import"./numeric-defaults-RYMSUR0g.js";import"./command-parts-C9v8djA3.js";import"./Input-DuTjONMS.js";import"./useTimeout-DUX0OJzL.js";import"./useOnMount-CAwUTtqz.js";import"./useSetFieldFocused-BiPr7spn.js";import"./useBaseUiId-BxhNJ_sG.js";import"./reason-parts-B9pCebBR.js";import"./useValueChanged-BbeQgevO.js";import"./search-IWCeWMhA.js";import"./popover-CTNz8QVP.js";/* empty css                 */import"./overlay-anchored-C-JsXkOG.js";import"./TooltipProvider-DU5QkViz.js";import"./ReactStore-SnKmFjS4.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CGOeHwKr.js";import"./with-selector-DGzTtunV.js";import"./FloatingRootStore-CtjfhZcI.js";import"./useOpenChangeComplete-BZ6dLph7.js";import"./useAnimationFrame-B9gPQ5y8.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DKCQbbjj.js";import"./store-CC9ZXDn6.js";import"./useValueAsRef-CPUJB09u.js";import"./safePolygon-DRzr7PIX.js";import"./useFocus-Ci1pRaMB.js";import"./usePopupHandleStore-Ci7fu452.js";import"./FloatingPortalLite-DZ_Bg_XR.js";import"./usePositioner-BbABe8oX.js";import"./DirectionContext-CwW_PyxB.js";/* empty css                            */import"./PopoverPopup-B3TLphEr.js";import"./useTriggerFocusGuards-PrOldCol.js";import"./useOpenInteractionType-BgqBYdhZ.js";import"./inertValue-CwZijkGi.js";import"./useTriggerSwitchTransition-CkVSMAoa.js";import"./useAnchoredPopupScrollLock-D1DMd1Va.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Cdlxx5gu.js";import"./PreviewCardPopup-BuzQIZnm.js";import"./use-group-length-Bp4KG1-y.js";import"./ProxyLoader-pFYe7lMZ.js";import"./useTranslation-l_eHui49.js";import"./Typography-CAZ04hh4.js";import"./tooltip-Bpyxjhh6.js";import"./x-D0pGc9Lf.js";import"./chevron-down-DcEMTeIS.js";import"./check-DGN7QU5k.js";import"./DirectionProvider-B28uGp1d.js";import"./chevron-up-C7AzT8M_.js";import"./SelectSeparator-CPBjClSR.js";import"./ListboxSeparator-D0LKMpu_.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-C24RHiaF.js";import"./getPseudoElementBounds-DQ9elmuN.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-heWo3q_E.js";import"./CompositeList-Dn9Gt_M-.js";import"./useCompositeListItem-BgRL93eK.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BAEcfd2L.js";import"./helpers-hdzutEfv.js";import"./chevrons-right-DnBFSaL3.js";import"./chevron-left-6PZQT5fb.js";import"./chevron-right-Cm-mmOG6.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const zo={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
