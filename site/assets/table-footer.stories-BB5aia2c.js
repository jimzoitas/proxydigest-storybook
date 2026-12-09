import{j as b,r as u}from"./iframe-CwKsx64y.js";import{u as k}from"./index-DEmSqfXB.js";import{D as w}from"./table-footer-C4tcNIF6.js";import{a as T,g as A}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CGO5XQ52.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-_hv4aKZj.js";import"./useRender-Cr-6g2QJ.js";import"./useRenderElement-Bstbozfz.js";import"./Indicator-DaekGEWl.js";import"./cn-a2cGjBH1.js";import"./Button-rkoxqNrk.js";import"./useButton-BmKKevu_.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-KSVoQ7Kp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Ceada4JI.js";import"./createLucideIcon-s4YglMKd.js";import"./select-z2rpXqKD.js";import"./index-DedrH4ys.js";import"./index-C1DJuw5w.js";import"./as-child-button-Br02My1H.js";import"./overlay-events-YGUuXG6V.js";import"./multi-search-select-CSDglc39.js";import"./field-presentation-BICPtlOi.js";/* empty css                    */import"./numeric-defaults-CmUSL4q5.js";import"./command-parts-Cr48CIIS.js";import"./Input-CashqP61.js";import"./useTimeout-U5-re5ej.js";import"./useOnMount-Ba2wL_GR.js";import"./useLabelableId-BONpK-k_.js";import"./useBaseUiId-B8OyEu17.js";import"./reason-parts-D0Ntihjt.js";import"./useValueChanged-BScBcr0b.js";import"./search-CrG74jlN.js";import"./popover-DvhitKAX.js";/* empty css                 */import"./overlay-anchored-CJAR4mIg.js";import"./TooltipProvider-DgrUl3Z8.js";import"./ReactStore-DE7lhNKd.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-ppQT70Lx.js";import"./with-selector-DkI5xee5.js";import"./FloatingRootStore-BhjqHnbV.js";import"./useOpenChangeComplete-CZmcr7RL.js";import"./useAnimationFrame-CCIiBDtn.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DNM4X1Rg.js";import"./store-DkYLJM4R.js";import"./useValueAsRef-9myIEZ3J.js";import"./safePolygon-CoKJXpFj.js";import"./useFocus-B4IxmGdy.js";import"./usePopupHandleStore-CGcG_KNQ.js";import"./FloatingPortalLite-BMNYaj3g.js";import"./usePositioner-DdprKFAL.js";import"./DirectionContext-4vBecbXd.js";/* empty css                            */import"./PopoverPopup-DMDK50zG.js";import"./useTriggerFocusGuards-DzSTh5PB.js";import"./useOpenInteractionType-C4nMd2u9.js";import"./inertValue-NbM98Bag.js";import"./useTriggerSwitchTransition-Bx6gtYb8.js";import"./useAnchoredPopupScrollLock-CsPPKWOu.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CZxB5moY.js";import"./PreviewCardPopup-CJHrD1L0.js";import"./use-group-length-Bb7x8bvs.js";import"./ProxyLoader-0sBfxysD.js";import"./useTranslation-C0HfLu0C.js";import"./Typography-DoWoJkNH.js";import"./tooltip-AFYNtbf4.js";import"./x-D-C83bcH.js";import"./chevron-down-CL1NBhYu.js";import"./check-aCS0YYeY.js";import"./DirectionProvider-388AHv5a.js";import"./chevron-up-BTa9Q2Yu.js";import"./SelectSeparator-vTLZxPGf.js";import"./ListboxSeparator-C88Blo8g.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DwiUVWnC.js";import"./getPseudoElementBounds-NdN3_z6J.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-Oh85WKPC.js";import"./CompositeList-BRqZAfeD.js";import"./useCompositeListItem-BEEWtzb8.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-B_ttSR9Z.js";import"./helpers-BWrXf67e.js";import"./chevrons-right-DoA5LhIQ.js";import"./chevron-left-D2abba9q.js";import"./chevron-right-wrLNWyA7.js";const z=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function M({rowCount:e=50,manualPageCount:l,pageIndex:S=0,pageSize:g=10,enableRowSelection:h=!1,selectedIds:x=[],...f}){const[y]=u.useState(()=>Array.from({length:l?g:e},(c,N)=>z(N))),[P,C]=u.useState({pageIndex:S,pageSize:g}),[I,R]=u.useState(()=>Object.fromEntries(x.map(c=>[c,!0]))),v=k({data:y,columns:D,state:{pagination:P,rowSelection:I},onPaginationChange:C,onRowSelectionChange:R,getRowId:c=>c.id,getCoreRowModel:A(),enableRowSelection:h,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:T()}});return b.jsx(w,{...f,table:v})}const vo={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/table-footer.tsx`. Its source is `src/design-system/components/data-table/components/table-footer.tsx`; the usage notes below describe the original. Pagination footer rendered under every paginated DataTable: an optional 'X of Y row(s) selected' summary (only when the table has row selection, i.e. isCheckboxVisible), a 'Rows per page' Select, 'Page N of M' and outline icon buttons for first, previous, next and last page (first/last hidden below lg; the row stacks below sm). Used by 1 file, src/components/proxy-reusables/table/components/table-body.tsx. Source: src/components/proxy-reusables/table/components/table-footer.tsx."}}},args:{rowCount:50,pageIndex:0,pageSize:10,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>b.jsx(M,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:50,pageIndex:2}},a={args:{rowCount:50,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},n={args:{rowCount:6}},i={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
