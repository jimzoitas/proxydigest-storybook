import{j as b,r as u}from"./iframe-PRbeaco5.js";import{u as k}from"./index-CGURJVYb.js";import{D as w}from"./table-footer-DLzCFPNd.js";import{a as T,g as A}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-XOU6XfEY.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-D2cVog1q.js";import"./useRender-Bspd7swU.js";import"./useRenderElement-BiO2GhgR.js";import"./Indicator-CYXjDA7y.js";import"./cn-a2cGjBH1.js";import"./Button-CkhdXyTE.js";import"./useButton-BhexMqY1.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BY7vlNel.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DNfQmgEq.js";import"./createLucideIcon-CrJ2zuZo.js";import"./select-BFpsM6uM.js";import"./index-C4Gi-GCc.js";import"./index-jo9OeEl_.js";import"./as-child-button-Ds7F5cFm.js";import"./overlay-events-KH0AwDSw.js";import"./multi-search-select-CE9Oyxux.js";import"./field-presentation-BqZYzYh8.js";/* empty css                    */import"./numeric-defaults-CmUSL4q5.js";import"./command-parts-BHi-BPN_.js";import"./Input-nCU8tGpG.js";import"./useTimeout-CuNDBZ5I.js";import"./useOnMount-BpCq994W.js";import"./useLabelableId-BJQp-xDt.js";import"./useBaseUiId-CRbAULKe.js";import"./reason-parts-B-uZDyLN.js";import"./useValueChanged-B3CaI0hi.js";import"./search-BWSzHlvc.js";import"./popover-YKoOVY1d.js";/* empty css                 */import"./overlay-anchored-C-v508JL.js";import"./TooltipProvider-DisRIAy9.js";import"./ReactStore-DDk-dMBj.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-Brz9BwYZ.js";import"./with-selector-BDARb9YH.js";import"./FloatingRootStore-CKsMIfhq.js";import"./useOpenChangeComplete-CCuOtL1o.js";import"./useAnimationFrame-CGM7pA9k.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Bciy_NVo.js";import"./store-CavrCiL1.js";import"./useValueAsRef-Lg8kfqFO.js";import"./safePolygon-LThQOx9A.js";import"./useFocus-sTm8XJjG.js";import"./usePopupHandleStore-DWMfKEuC.js";import"./FloatingPortalLite-D5HC09Et.js";import"./usePositioner-B1OTMtp_.js";import"./DirectionContext-CvArcpet.js";/* empty css                            */import"./PopoverPopup-CE0AazCJ.js";import"./useTriggerFocusGuards-D4K1Bujo.js";import"./useOpenInteractionType-BRDdXRM2.js";import"./inertValue-DqWXrZBd.js";import"./useTriggerSwitchTransition-Aq0BiQwl.js";import"./useAnchoredPopupScrollLock-A7jtI_AM.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B5232XgZ.js";import"./PreviewCardPopup-CMSQx4zk.js";import"./use-group-length-1bVsSzZK.js";import"./ProxyLoader-Si9e7zrj.js";import"./useTranslation-VINno5yQ.js";import"./Typography-BciJ3dWJ.js";import"./tooltip-CCIq9GVD.js";import"./x-DdR3jSES.js";import"./chevron-down-G9C75pvD.js";import"./check-c87rdus_.js";import"./DirectionProvider-Dyb330z9.js";import"./chevron-up-CRjkyy1U.js";import"./SelectSeparator-ASafJZVB.js";import"./ListboxSeparator-BPHox72H.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-C-vcpVnn.js";import"./getPseudoElementBounds-BEofmEQ2.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-B-i_IRfu.js";import"./CompositeList-BF4lT9aY.js";import"./useCompositeListItem-Cah8_dwH.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-Dy8CIjXn.js";import"./helpers-BWrXf67e.js";import"./chevrons-right-BehCVKyF.js";import"./chevron-left-OBe1aADO.js";import"./chevron-right-rxMGFbI0.js";const z=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function M({rowCount:e=50,manualPageCount:l,pageIndex:S=0,pageSize:g=10,enableRowSelection:h=!1,selectedIds:x=[],...f}){const[y]=u.useState(()=>Array.from({length:l?g:e},(c,N)=>z(N))),[P,C]=u.useState({pageIndex:S,pageSize:g}),[I,R]=u.useState(()=>Object.fromEntries(x.map(c=>[c,!0]))),v=k({data:y,columns:D,state:{pagination:P,rowSelection:I},onPaginationChange:C,onRowSelectionChange:R,getRowId:c=>c.id,getCoreRowModel:A(),enableRowSelection:h,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:T()}});return b.jsx(w,{...f,table:v})}const vo={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/table-footer.tsx`. Its source is `src/design-system/components/data-table/components/table-footer.tsx`; the usage notes below describe the original. Pagination footer rendered under every paginated DataTable: an optional 'X of Y row(s) selected' summary (only when the table has row selection, i.e. isCheckboxVisible), a 'Rows per page' Select, 'Page N of M' and outline icon buttons for first, previous, next and last page (first/last hidden below lg; the row stacks below sm). Used by 1 file, src/components/proxy-reusables/table/components/table-body.tsx. Source: src/components/proxy-reusables/table/components/table-footer.tsx."}}},args:{rowCount:50,pageIndex:0,pageSize:10,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>b.jsx(M,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:50,pageIndex:2}},a={args:{rowCount:50,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},n={args:{rowCount:6}},i={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
