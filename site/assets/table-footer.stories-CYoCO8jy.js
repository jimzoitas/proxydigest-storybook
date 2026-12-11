import{j as b,r as u}from"./iframe-BaHxLDyn.js";import{u as k}from"./index-DiBZwwPU.js";import{D as w}from"./table-footer-cuDBjke7.js";import{a as T,g as A}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-ClamT55_.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-5t_2OfwS.js";import"./useRender-BgpRJlMI.js";import"./useRenderElement-hxtVL_gF.js";import"./Indicator-BcHb2QKX.js";import"./cn-a2cGjBH1.js";import"./Button-4a-wU9PJ.js";import"./useButton-DuY-3va6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Btq2XAFZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-B8cPouG_.js";import"./createLucideIcon-D025h-zU.js";import"./select-CrNVEV1Q.js";import"./index-CgrjELQy.js";import"./index-7y2eobVw.js";import"./as-child-button-DWFnPTin.js";import"./overlay-events-Ddgh0Zyk.js";import"./multi-search-select-BFznfDum.js";import"./field-presentation-7ha8wp2f.js";/* empty css                    */import"./numeric-defaults-ob1_9KxY.js";import"./command-parts-Cm1gnUpV.js";import"./Input-pDI5fEMb.js";import"./useTimeout-BwWqXscp.js";import"./useOnMount-SNFFyrO6.js";import"./useSetFieldFocused-xLvVKXvX.js";import"./useBaseUiId-BGsVXsQm.js";import"./reason-parts-B-TgRDaL.js";import"./useValueChanged-028Mc-Gg.js";import"./search-tEsF93TV.js";import"./popover-ZKwUZ3Ql.js";/* empty css                 */import"./overlay-anchored-D0gv_vUE.js";import"./TooltipProvider-m0deauc7.js";import"./ReactStore-CquZl_lo.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-9JMMWinK.js";import"./with-selector-CkzY2M-7.js";import"./FloatingRootStore-DArZkkog.js";import"./useOpenChangeComplete-DmfzNaV9.js";import"./useAnimationFrame-BKGXsTmX.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CoVTcmVX.js";import"./store-B80gjRQ5.js";import"./useValueAsRef-lMeEonKZ.js";import"./safePolygon-Ct41Azj1.js";import"./useFocus-T1VGmixJ.js";import"./usePopupHandleStore-DFXdpWZG.js";import"./FloatingPortalLite-3PIOQS37.js";import"./usePositioner-BJv2kAkx.js";import"./DirectionContext-BDdsvN_Z.js";/* empty css                            */import"./PopoverPopup-D31mLZ4Q.js";import"./useTriggerFocusGuards-Bu8M8shN.js";import"./useOpenInteractionType-C6a26OTB.js";import"./inertValue-rAut5wia.js";import"./useTriggerSwitchTransition-DRU8nOn7.js";import"./useAnchoredPopupScrollLock-Cws42siW.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Do3-SGEV.js";import"./PreviewCardPopup-BpBgZ1eg.js";import"./use-group-length-C1y-osTe.js";import"./ProxyLoader-ww25vZbN.js";import"./useTranslation-Ox-Yv7me.js";import"./Typography-BiRruH6Z.js";import"./tooltip-DM4l-qSa.js";import"./x-mRFUA-0z.js";import"./chevron-down-D-E33XJL.js";import"./check-BiSRIR4i.js";import"./DirectionProvider-AmAIP9j8.js";import"./chevron-up-ii2fR2fm.js";import"./SelectSeparator-D-WCXqZ2.js";import"./ListboxSeparator-BUVdzi-g.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BLUQjI9N.js";import"./getPseudoElementBounds-CD9vpD6U.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BRCPqKxz.js";import"./CompositeList-B2jRSNs-.js";import"./useCompositeListItem-DxNLOO7c.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-B0OtpqRb.js";import"./helpers-C-nUPJZJ.js";import"./chevrons-right-DUG3DK0J.js";import"./chevron-left-DPF8RUDy.js";import"./chevron-right-BYi3gWva.js";const z=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function M({rowCount:e=50,manualPageCount:l,pageIndex:S=0,pageSize:g=10,enableRowSelection:h=!1,selectedIds:x=[],...f}){const[y]=u.useState(()=>Array.from({length:l?g:e},(c,N)=>z(N))),[P,C]=u.useState({pageIndex:S,pageSize:g}),[I,R]=u.useState(()=>Object.fromEntries(x.map(c=>[c,!0]))),v=k({data:y,columns:D,state:{pagination:P,rowSelection:I},onPaginationChange:C,onRowSelectionChange:R,getRowId:c=>c.id,getCoreRowModel:A(),enableRowSelection:h,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:T()}});return b.jsx(w,{...f,table:v})}const vo={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/table-footer.tsx`. Its source is `src/design-system/components/data-table/components/table-footer.tsx`; the usage notes below describe the original. Pagination footer rendered under every paginated DataTable: an optional 'X of Y row(s) selected' summary (only when the table has row selection, i.e. isCheckboxVisible), a 'Rows per page' Select, 'Page N of M' and outline icon buttons for first, previous, next and last page (first/last hidden below lg; the row stacks below sm). Used by 1 file, src/components/proxy-reusables/table/components/table-body.tsx. Source: src/components/proxy-reusables/table/components/table-footer.tsx."}}},args:{rowCount:50,pageIndex:0,pageSize:10,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>b.jsx(M,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:50,pageIndex:2}},a={args:{rowCount:50,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},n={args:{rowCount:6}},i={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
