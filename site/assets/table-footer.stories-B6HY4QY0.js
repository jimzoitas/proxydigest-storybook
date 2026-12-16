import{j as w,r as g}from"./iframe-QUvk1J-y.js";import{u as N}from"./index-Bw-bhiS5.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-BW1tT7Oz.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-vnl-lEZG.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DfsqxI6R.js";import"./useRender-DyIZ7xFJ.js";import"./useRenderElement-CRX8oxAU.js";import"./Indicator-DPhbW36A.js";import"./cn-a2cGjBH1.js";import"./Button-D4qPD4l8.js";import"./useButton-CClzPK5S.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CZsRifZk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-OBjavmMF.js";import"./createLucideIcon-Bk1c8ymN.js";import"./select-0BvkWOGp.js";import"./index-CxYDJD0a.js";import"./index-CQYJ0UXn.js";import"./as-child-button-BzBVCkUh.js";import"./overlay-events-4IjXu9HN.js";import"./multi-search-select-6PpGEyo9.js";import"./field-presentation-C-AwVjxg.js";/* empty css                    */import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-ZH1cHY7g.js";import"./Input-CH7ItC9S.js";import"./useTimeout-BPPeNrDf.js";import"./useOnMount-CFgvkH7l.js";import"./useSetFieldFocused-EFQg664H.js";import"./useBaseUiId-CM5o64cH.js";import"./reason-parts-BxgCihJN.js";import"./useValueChanged-DI8RPoqw.js";import"./search-_eGmHS3A.js";import"./popover-sYpl1z4W.js";/* empty css                 */import"./overlay-anchored-COfIi0li.js";import"./TooltipProvider-DmVhlNMV.js";import"./ReactStore-CpaCtWyb.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ClqUzC0d.js";import"./with-selector-BYaYN9q0.js";import"./FloatingRootStore-kYGUzRHl.js";import"./useOpenChangeComplete-B3rr1_PZ.js";import"./useAnimationFrame-B9Z1ifI0.js";import"./useTransitionStatus-Ct5Q0H2F.js";import"./store-C5JzEmyp.js";import"./useValueAsRef-Cihm1ZR2.js";import"./safePolygon-twb1Jcu-.js";import"./useFocus-CN0xr-U6.js";import"./usePopupHandleStore-Dc2hHNNo.js";import"./FloatingPortalLite-CueuB1NV.js";import"./usePositioner-bxa2JPuY.js";import"./DirectionContext-aL7iqEds.js";/* empty css                            */import"./PopoverPopup-DoRGXOMn.js";import"./useTriggerFocusGuards-br7xTSlL.js";import"./useOpenInteractionType-DfICchlw.js";import"./inertValue-DON9VXWD.js";import"./useTriggerSwitchTransition-CpG5v5YU.js";import"./useAnchoredPopupScrollLock-CyhpdFt5.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BDE7rWx0.js";import"./PreviewCardPopup-DpcIfGlb.js";import"./use-group-length-BVPz8LXr.js";import"./ProxyLoader-Cki0jvct.js";import"./useTranslation-1R_KcnfX.js";import"./Typography-CHd7kg2n.js";import"./tooltip-PUcsfmsE.js";import"./x-DdYHvl4E.js";import"./chevron-down-DDZs5xZ_.js";import"./check-8AcTvveD.js";import"./DirectionProvider-CTnPN3hX.js";import"./chevron-up-DNMTdCVz.js";import"./SelectSeparator-DZ41EiW2.js";import"./ListboxSeparator-BCnp-BnS.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BDdhqu0F.js";import"./getPseudoElementBounds-kC5WPOvR.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CPZ7o8wj.js";import"./CompositeList-iMtwJEZ-.js";import"./useCompositeListItem-KGUwMz7S.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-MFzI2vzI.js";import"./helpers-DaKI9FqT.js";import"./chevrons-right-DbbatykU.js";import"./chevron-left-D49ZIDBF.js";import"./chevron-right-BwfUWK2T.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const Ao={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
