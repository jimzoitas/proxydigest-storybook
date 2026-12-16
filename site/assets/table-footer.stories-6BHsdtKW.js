import{j as w,r as g}from"./iframe-BrubTaL8.js";import{u as N}from"./index-Dr7R8Vd2.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-Cfdk3wty.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CFUSI4Kq.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BSicZg6k.js";import"./useRender-QVDTRp8E.js";import"./useRenderElement-CeePj39s.js";import"./Indicator-Tg1aAKFA.js";import"./cn-a2cGjBH1.js";import"./Button-0Z12Q3xW.js";import"./useButton-BaD7nFHk.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BNl-ed6I.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DLgwbxwD.js";import"./createLucideIcon-Bu2x5cpl.js";import"./select-r9mXLgls.js";import"./index-BYOGT22U.js";import"./index-B7xg0Png.js";import"./as-child-button-D4x-axm-.js";import"./overlay-events-gxUIUOTz.js";import"./multi-search-select-BBVjMKCz.js";import"./field-presentation-d7YrYjj0.js";/* empty css                    */import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-BKeobKVC.js";import"./Input-BfqPeUfE.js";import"./useTimeout-DuJySYIr.js";import"./useOnMount-Btkzxq5S.js";import"./useSetFieldFocused-DKi_v96G.js";import"./useBaseUiId-HimflKzK.js";import"./reason-parts-C9jRm6d3.js";import"./useValueChanged-BddzW3hZ.js";import"./search-Dhfi2mhu.js";import"./popover-DH9-oYyr.js";/* empty css                 */import"./overlay-anchored-Cze_N25I.js";import"./TooltipProvider-91QuEQOr.js";import"./ReactStore-Ps-UWKrB.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B9rFqith.js";import"./with-selector-DFqxk3FR.js";import"./FloatingRootStore-BbG_-Eiv.js";import"./useOpenChangeComplete-BFw_zrFx.js";import"./useAnimationFrame-Jz9wGPNK.js";import"./useTransitionStatus-DEyCjyk1.js";import"./store-DaWY83ZS.js";import"./useValueAsRef-DbIyIU0g.js";import"./safePolygon-kry6DhSZ.js";import"./useFocus-DePNnZcw.js";import"./usePopupHandleStore-B_mji-eE.js";import"./FloatingPortalLite-Dkk4UGAI.js";import"./usePositioner-CDWxFGvk.js";import"./DirectionContext-Bz-5iaJO.js";/* empty css                            */import"./PopoverPopup-NlVIkbvN.js";import"./useTriggerFocusGuards-C6e1WF-a.js";import"./useOpenInteractionType-D6RuaDa9.js";import"./inertValue-CUrIKAU6.js";import"./useTriggerSwitchTransition-D83xfk-p.js";import"./useAnchoredPopupScrollLock-DeJc0s-Y.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Crlr-Vub.js";import"./PreviewCardPopup-CTUpw3u4.js";import"./use-group-length-RMtMK-XH.js";import"./ProxyLoader-Cge4cdnJ.js";import"./useTranslation-BtSfbbd6.js";import"./Typography-DOqZRhVK.js";import"./tooltip-C9G5RguV.js";import"./x-BShuFO6g.js";import"./chevron-down-Dddocy1H.js";import"./check-DMny3qXd.js";import"./DirectionProvider-Dt48X_pE.js";import"./chevron-up-CBLnx_KO.js";import"./SelectSeparator-BiicpZFc.js";import"./ListboxSeparator-Dd61IsTV.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Djm1dHNd.js";import"./getPseudoElementBounds-D0mm8hGs.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CUsXm0yg.js";import"./CompositeList-Cc7TE_52.js";import"./useCompositeListItem-DBP0bstR.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DhNMydpf.js";import"./helpers-DaKI9FqT.js";import"./chevrons-right-B3y4Hb7Y.js";import"./chevron-left-C58r0Zqp.js";import"./chevron-right-GCE3adWI.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const Ao={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
