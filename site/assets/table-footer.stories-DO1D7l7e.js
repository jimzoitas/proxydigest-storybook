import{j as b,r as u}from"./iframe-5IYIHtNU.js";import{u as k}from"./index-BS9vZG2N.js";import{D as w}from"./table-footer-Bj25CmAM.js";import{a as T,g as A}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CJxfPcnc.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DaCJbMgb.js";import"./useRender-AcY_QFhU.js";import"./useRenderElement-C-dllOPF.js";import"./Indicator-ClBpBjzM.js";import"./cn-a2cGjBH1.js";import"./Button-C-4AC3yG.js";import"./useButton-DOJY57Jv.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CX8mjKUd.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CyxEi9BL.js";import"./createLucideIcon-t7kCE7r_.js";import"./select-muBvuoU2.js";import"./index-BXbg8b4M.js";import"./index-Vpo3tMQB.js";import"./as-child-button-BesUrLVe.js";import"./overlay-events-CfBfE_sY.js";import"./multi-search-select-D17pS-mR.js";import"./field-presentation-D7nLcugj.js";/* empty css                    */import"./numeric-defaults-CEb0hA8-.js";import"./command-parts-SoJIKZfd.js";import"./Input-CzDqBb9_.js";import"./useTimeout-eEcWc5Tu.js";import"./useOnMount-BTNjBBHR.js";import"./useLabelableId-DcmhS0IQ.js";import"./useBaseUiId-Bv8Qdtrh.js";import"./reason-parts-EkVY7cXm.js";import"./useValueChanged-DMSoerqt.js";import"./search-D6qZVzsD.js";import"./popover-eee4wqEo.js";/* empty css                 */import"./overlay-anchored-p5lP2tfx.js";import"./TooltipProvider-DhVhMRi3.js";import"./ReactStore-CfoSCCcH.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D3cncxMi.js";import"./with-selector-Dvjg9qvS.js";import"./FloatingRootStore-D_Rm1To1.js";import"./useOpenChangeComplete-D9EMEy8Y.js";import"./useAnimationFrame-QpD_WMCt.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CV_rUu7j.js";import"./store-CnHKYqFE.js";import"./useValueAsRef-7m00vDeO.js";import"./safePolygon-B_XUb4fj.js";import"./useFocus-B2NdjEDA.js";import"./usePopupHandleStore-DK5uOq25.js";import"./FloatingPortalLite-oKHfZ1Kk.js";import"./usePositioner-CGuB5EDq.js";import"./DirectionContext-CxSFyTcA.js";/* empty css                            */import"./PopoverPopup-C-jKPXk3.js";import"./useTriggerFocusGuards-BKAQJSSD.js";import"./useOpenInteractionType-CIXqar07.js";import"./inertValue-CskU5aEM.js";import"./useTriggerSwitchTransition-Bu9X7aY5.js";import"./useAnchoredPopupScrollLock-Ds8hvZAS.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-YBRMCMbK.js";import"./PreviewCardPopup-DX2fWEnN.js";import"./use-group-length-JX_19Woy.js";import"./ProxyLoader-B23ApEbb.js";import"./useTranslation-DFyiy7od.js";import"./Typography-BqtFAFIX.js";import"./tooltip-BJ9tQr-5.js";import"./x-D-u_1Q_a.js";import"./chevron-down-CyRV678C.js";import"./check-CaXQ6y1x.js";import"./DirectionProvider-B3G6pvzY.js";import"./chevron-up-tlxKRgjo.js";import"./SelectSeparator-BTy7fsFc.js";import"./ListboxSeparator-TsMP4wkQ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CmBIKPYi.js";import"./getPseudoElementBounds-3eSYRkH6.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DsKcqCY2.js";import"./CompositeList-DH-t8RDt.js";import"./useCompositeListItem-Cktf4lbL.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-1JpiCqm0.js";import"./helpers-BF2MrtGQ.js";import"./chevrons-right-CTSAYzJf.js";import"./chevron-left-2nB_F5tz.js";import"./chevron-right-DMe1tKh_.js";const z=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function M({rowCount:e=50,manualPageCount:l,pageIndex:S=0,pageSize:g=10,enableRowSelection:h=!1,selectedIds:x=[],...f}){const[y]=u.useState(()=>Array.from({length:l?g:e},(c,N)=>z(N))),[P,C]=u.useState({pageIndex:S,pageSize:g}),[I,R]=u.useState(()=>Object.fromEntries(x.map(c=>[c,!0]))),v=k({data:y,columns:D,state:{pagination:P,rowSelection:I},onPaginationChange:C,onRowSelectionChange:R,getRowId:c=>c.id,getCoreRowModel:A(),enableRowSelection:h,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:T()}});return b.jsx(w,{...f,table:v})}const vo={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/table-footer.tsx`. Its source is `src/design-system/components/data-table/components/table-footer.tsx`; the usage notes below describe the original. Pagination footer rendered under every paginated DataTable: an optional 'X of Y row(s) selected' summary (only when the table has row selection, i.e. isCheckboxVisible), a 'Rows per page' Select, 'Page N of M' and outline icon buttons for first, previous, next and last page (first/last hidden below lg; the row stacks below sm). Used by 1 file, src/components/proxy-reusables/table/components/table-body.tsx. Source: src/components/proxy-reusables/table/components/table-footer.tsx."}}},args:{rowCount:50,pageIndex:0,pageSize:10,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>b.jsx(M,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:50,pageIndex:2}},a={args:{rowCount:50,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},n={args:{rowCount:6}},i={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
