import{j as w,r as g}from"./iframe-Dxr7CVIE.js";import{u as N}from"./index-C8kbIjly.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-Wg_pO65v.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BmM8jIqQ.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-D0up52cd.js";import"./useRender-DF-cvTnJ.js";import"./useRenderElement-DvoHItal.js";import"./Indicator-DM2WRmnw.js";import"./cn-a2cGjBH1.js";import"./Button-DiufFq6A.js";import"./useButton-L8v5M9ol.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CUi-MD0V.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DKeoubP4.js";import"./createLucideIcon-Cwx1vhk1.js";import"./select-B4xQXTD0.js";import"./index-BOLwkZTI.js";import"./index-CJ9iHKvi.js";import"./as-child-button-Bt70nhNj.js";import"./overlay-events-CwWKakUl.js";import"./multi-search-select-BKdaxFTG.js";import"./field-presentation-C4_N3uuW.js";/* empty css                    */import"./numeric-defaults-sbxQajHi.js";import"./command-parts-DTNDkY5v.js";import"./Input-BbRvk2Eg.js";import"./useTimeout-C7URB-Lg.js";import"./useOnMount-jO5yLTcY.js";import"./useSetFieldFocused-DuejbcXQ.js";import"./useBaseUiId-DYi_bsYB.js";import"./reason-parts-BFoQs12W.js";import"./useValueChanged-CY08bFCS.js";import"./search-q6WorKjD.js";import"./popover-C6G6wEpY.js";/* empty css                 */import"./overlay-anchored-B_Cra-G1.js";import"./TooltipProvider-DtAKS2dE.js";import"./ReactStore-Cx8VfdJV.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BLlTy3cE.js";import"./with-selector-DjFx6Pp6.js";import"./FloatingRootStore-Zf4nKGeW.js";import"./useOpenChangeComplete-BozKz8Hs.js";import"./useAnimationFrame-BVHBBlDP.js";import"./useTransitionStatus-3ZiMSfgv.js";import"./store-CaqJTLtn.js";import"./useValueAsRef-ogD5FjGB.js";import"./safePolygon-BkmjwbUA.js";import"./useFocus-CW56JPPF.js";import"./usePopupHandleStore-B6sxngwG.js";import"./FloatingPortalLite-NuidKsAp.js";import"./usePositioner-Ck2op_yL.js";import"./DirectionContext-hiIylarO.js";/* empty css                            */import"./PopoverPopup-BBbIi-Ae.js";import"./useTriggerFocusGuards-Wto24-O9.js";import"./useOpenInteractionType-CB5VPUx-.js";import"./inertValue-B1XldobL.js";import"./useTriggerSwitchTransition-DQTtC0-m.js";import"./useAnchoredPopupScrollLock-yRe6KBjU.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BIatfnJi.js";import"./PreviewCardPopup-CMb86G3t.js";import"./use-group-length-PDwzKduq.js";import"./ProxyLoader-B2HQJkMz.js";import"./useTranslation-C3Uqj-KE.js";import"./Typography-BDZ11thx.js";import"./tooltip-BMlTwKLm.js";import"./x-B_zFRhBK.js";import"./chevron-down-Dq-eTG48.js";import"./check-55kQhKNh.js";import"./DirectionProvider-Brj8VGxv.js";import"./chevron-up-CjElC6wF.js";import"./SelectSeparator-eYLyrUQ_.js";import"./ListboxSeparator-CyFaTYeR.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DHT2m9Qa.js";import"./getPseudoElementBounds-CKPY5J2R.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-etFLtPRK.js";import"./CompositeList-COE-lpMG.js";import"./useCompositeListItem-DTKjuBRj.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DziSJ9M4.js";import"./helpers-BHBM72Vn.js";import"./chevrons-right-DOWbW82X.js";import"./chevron-left-BssfSrgo.js";import"./chevron-right-DuzwYmJb.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const Ao={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
