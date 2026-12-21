import{j as w,r as g}from"./iframe-yIhSlcuK.js";import{u as N}from"./index-BIBvxz18.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-CMorxdpr.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-yepMtiBO.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B_od66lB.js";import"./useRender-jEz2EVWM.js";import"./useRenderElement-CwkcOV9B.js";import"./Indicator-CGWRX1cB.js";import"./cn-a2cGjBH1.js";import"./Button-CZl-10NI.js";import"./useButton-Ck2ohobw.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-rHwyMDpf.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BWutFZaI.js";import"./createLucideIcon-BSpqh-gR.js";import"./select-tLZ8_6DG.js";import"./index-Y4p19Vab.js";import"./index-kToMZJJs.js";import"./as-child-button-D4bfVOtS.js";import"./overlay-events-B59uMAwH.js";import"./multi-search-select-Cl37SODM.js";import"./field-presentation-CHmAN6Rm.js";/* empty css                    */import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-B6ltno6S.js";import"./Input-Bvv8gGtv.js";import"./useTimeout-Cdiq6E_6.js";import"./useOnMount-CvC6ii5B.js";import"./useSetFieldFocused-CAmqon_B.js";import"./useBaseUiId-B2lTwNQi.js";import"./reason-parts-DAprvRA2.js";import"./useValueChanged-Cmz4QnJD.js";import"./search-C2fSTjF4.js";import"./popover-CxXTF3KI.js";/* empty css                 */import"./overlay-anchored-Cyr7ATZ-.js";import"./TooltipProvider-CAxVy5mJ.js";import"./ReactStore-CRwvXT9T.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BlmNARWe.js";import"./with-selector-CXWnBSGX.js";import"./FloatingRootStore-BmDN3wso.js";import"./useOpenChangeComplete-CLJ5plyY.js";import"./useAnimationFrame-CEkCk-7y.js";import"./useTransitionStatus-BVi0KJTv.js";import"./store-D1KvaNz_.js";import"./useValueAsRef-Dkuvnyzj.js";import"./safePolygon-49aIUWdK.js";import"./useFocus-B2t-AtsC.js";import"./usePopupHandleStore-1nKDLnOk.js";import"./FloatingPortalLite-DOHmDiMn.js";import"./usePositioner-DgyNskIs.js";import"./DirectionContext-z7_rgODM.js";/* empty css                            */import"./PopoverPopup-BzL3wNM2.js";import"./useTriggerFocusGuards-DGNR-lPn.js";import"./useOpenInteractionType-V-VQBu4L.js";import"./inertValue-B_30nRaM.js";import"./useTriggerSwitchTransition-DnDLiSlN.js";import"./useAnchoredPopupScrollLock-CcpCJg3_.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CnruQnP1.js";import"./PreviewCardPopup-zDH9ezUn.js";import"./use-group-length-Bg9NDwB0.js";import"./ProxyLoader-BTof-h-b.js";import"./useTranslation-CNwMbm_e.js";import"./Typography-D2URlkGa.js";import"./tooltip-BxmPoGkg.js";import"./x-DVtovZRF.js";import"./chevron-down-Cu-qpiPF.js";import"./check-Cgw-vWVs.js";import"./DirectionProvider-C0X0i2HC.js";import"./chevron-up-Dvso909k.js";import"./SelectSeparator-2D_IvCyg.js";import"./ListboxSeparator-CF8eJmBL.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-a4vqhXKm.js";import"./getPseudoElementBounds-fm_Mew_w.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CsJ52X2L.js";import"./CompositeList-COJM1TcW.js";import"./useCompositeListItem-D0ti9iuv.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BolVMNpb.js";import"./helpers-2_5ksIKw.js";import"./chevrons-right-DaVm9DMs.js";import"./chevron-left-IjfLudx1.js";import"./chevron-right-CbqmN7ef.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const Ao={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
