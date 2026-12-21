import{j as w,r as g}from"./iframe-e4GkndCw.js";import{u as N}from"./index-CykHhE_a.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-CV7URqeV.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DGQPXtWm.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B1wocYn3.js";import"./useRender-Dcr7145s.js";import"./useRenderElement-CIorEerc.js";import"./Indicator-C-qM3-py.js";import"./cn-a2cGjBH1.js";import"./Button-Caiqi9EH.js";import"./useButton-Cu4NxQw5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-eQlzcyxz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DKYHTCU-.js";import"./createLucideIcon-Zgh6Z72Q.js";import"./select-QXaDKXHM.js";import"./index-BrUW40lK.js";import"./index-y0pqZEJY.js";import"./as-child-button-BeWgBCUP.js";import"./overlay-events-BK8Y_NnK.js";import"./multi-search-select-CdofQnkK.js";import"./field-presentation-DCzw0O0B.js";/* empty css                    */import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-E3kUIarj.js";import"./Input-B5TImH9f.js";import"./useTimeout-D1mTJjOu.js";import"./useOnMount-B1gzZUP7.js";import"./useSetFieldFocused-DbcHdtq0.js";import"./useBaseUiId-CL5lvkCs.js";import"./reason-parts-CdR_ojJS.js";import"./useValueChanged-kH9dhgK5.js";import"./search-DDxKU0qW.js";import"./popover-Ds_ekoUv.js";/* empty css                 */import"./overlay-anchored-Cv9Yy-5a.js";import"./TooltipProvider-DuF8dQDr.js";import"./ReactStore-CqRh0BzA.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-44864n22.js";import"./with-selector-DhD6NOJ8.js";import"./FloatingRootStore-BT8ANM8k.js";import"./useOpenChangeComplete-Dew7RMG-.js";import"./useAnimationFrame-CcxU5xID.js";import"./useTransitionStatus-ACFbRIoP.js";import"./store-BNKNej4X.js";import"./useValueAsRef-5aIXhhS9.js";import"./safePolygon-CLyXM2LM.js";import"./useFocus-Cpp3CRHv.js";import"./usePopupHandleStore-Og020DOz.js";import"./FloatingPortalLite-DnJhP3_o.js";import"./usePositioner-DhGL-nnj.js";import"./DirectionContext-BjWJHpT0.js";/* empty css                            */import"./PopoverPopup-VwmVCUxG.js";import"./useTriggerFocusGuards-UYIZoHsx.js";import"./useOpenInteractionType-CmqERKIh.js";import"./inertValue-BjTa_FpR.js";import"./useTriggerSwitchTransition-DH04dQ7t.js";import"./useAnchoredPopupScrollLock-CULL6EoY.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Cvb1KjoM.js";import"./PreviewCardPopup-BIFWVAds.js";import"./use-group-length-Ded0gxNf.js";import"./ProxyLoader-CyK6AFWm.js";import"./useTranslation-CI8gkVlD.js";import"./Typography-BhrQ5rKz.js";import"./tooltip-V44I-02F.js";import"./x-Bq5xXUQV.js";import"./chevron-down-DKId3sxL.js";import"./check--0k_saeu.js";import"./DirectionProvider-BqdpCZbm.js";import"./chevron-up-CS-L7FP9.js";import"./SelectSeparator-C9c2DcGp.js";import"./ListboxSeparator-DIXrbim8.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-0Olj_Yfb.js";import"./getPseudoElementBounds-BCwzD5ad.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-jrsWKUn4.js";import"./CompositeList-CB1qCOGs.js";import"./useCompositeListItem-BCg0Z4Vw.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-B47OFtia.js";import"./helpers-2_5ksIKw.js";import"./chevrons-right-CjwrzpAu.js";import"./chevron-left-DjaiKVIr.js";import"./chevron-right-j_SJ2vCn.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const Ao={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
