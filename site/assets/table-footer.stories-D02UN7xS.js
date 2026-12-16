import{j as w,r as g}from"./iframe-D8FNQgxf.js";import{u as N}from"./index-DBaWMml9.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-S2CLrHJi.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Do2un5RK.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-D1PW86bV.js";import"./useRender-m0vEKkkW.js";import"./useRenderElement-BO4PJQui.js";import"./Indicator-BlFwV9fb.js";import"./cn-a2cGjBH1.js";import"./Button-CmEbQeKU.js";import"./useButton-C2XSa-da.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D1RB0dzU.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-pQEcPhxN.js";import"./createLucideIcon-CGR1Q9zB.js";import"./select-CgJ0JZxJ.js";import"./index-CJH8hT2g.js";import"./index-Pi21pPNA.js";import"./as-child-button-CRrBQKxX.js";import"./overlay-events-D378ggrC.js";import"./multi-search-select-DSONLE9H.js";import"./field-presentation-RHD3Uj5t.js";/* empty css                    */import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-CPzX1mJK.js";import"./Input-B6rovOLh.js";import"./useTimeout-CosnqtH5.js";import"./useOnMount-CJNdQ3_g.js";import"./useSetFieldFocused-C-2g2SIa.js";import"./useBaseUiId-8-y_KJNT.js";import"./reason-parts-CVoeFi1e.js";import"./useValueChanged-Sr4wmEQV.js";import"./search-Bj5ySLRZ.js";import"./popover-DKUTAFQW.js";/* empty css                 */import"./overlay-anchored-czMaAPe6.js";import"./TooltipProvider-BXz3v6JZ.js";import"./ReactStore-DvAR2Iu1.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ClJkr2Fz.js";import"./with-selector-B2FOxClz.js";import"./FloatingRootStore-DscUMh4G.js";import"./useOpenChangeComplete-G4mCNxQT.js";import"./useAnimationFrame-E7kvnAU4.js";import"./useTransitionStatus-Dk4sKdCE.js";import"./store-CMZ042Xx.js";import"./useValueAsRef-Ba0i8lPe.js";import"./safePolygon-C51KduxO.js";import"./useFocus-BHfZJB_Q.js";import"./usePopupHandleStore-BMlT8C6J.js";import"./FloatingPortalLite-z2Bnv2Yp.js";import"./usePositioner-ZqYVIsRV.js";import"./DirectionContext-CQsR29Ip.js";/* empty css                            */import"./PopoverPopup-B_Un6Mqe.js";import"./useTriggerFocusGuards-CgbmiY9v.js";import"./useOpenInteractionType-CbSndmAW.js";import"./inertValue-pZGyyqyA.js";import"./useTriggerSwitchTransition-DZJaOhB6.js";import"./useAnchoredPopupScrollLock-BaJ6l-z1.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BSxkwgb5.js";import"./PreviewCardPopup-CgiQYZNP.js";import"./use-group-length-Duc1X_RK.js";import"./ProxyLoader-CwRC36tA.js";import"./useTranslation-CiX1zNw0.js";import"./Typography-Cl6Dpmjl.js";import"./tooltip-Dxiif8p3.js";import"./x-BA6DPkGP.js";import"./chevron-down-BENjvgwq.js";import"./check-BeK-hmrH.js";import"./DirectionProvider-1yQJ7dUm.js";import"./chevron-up-CY94m8kP.js";import"./SelectSeparator-DFVuLPlA.js";import"./ListboxSeparator-qURaSOF6.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CsnQJeCf.js";import"./getPseudoElementBounds-CmPZYiyG.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CIoNj2-s.js";import"./CompositeList-ClU7f7rB.js";import"./useCompositeListItem-CU3_54sk.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-mSra--W9.js";import"./helpers-DaKI9FqT.js";import"./chevrons-right-CvEj3zAb.js";import"./chevron-left-C0FaBORW.js";import"./chevron-right-DGNsUwcg.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const Ao={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
