import{j as w,r as g}from"./iframe-EhZ2EXND.js";import{u as N}from"./index-fFI5XLoz.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-g4J5_Vtj.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CVZlMf3e.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-C6BIhPQ8.js";import"./useRender-Cbky6-8l.js";import"./useRenderElement-C2ZhU_H_.js";import"./Indicator-BgJeMyn_.js";import"./cn-a2cGjBH1.js";import"./Button-Dou3fiEi.js";import"./useButton-Byj8YCa6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D2stK-Tz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C32Z0NM7.js";import"./createLucideIcon-BnKsvRgh.js";import"./select-D8EVyNmP.js";import"./index-O8OuFb0B.js";import"./index-D-Wgo6up.js";import"./as-child-button-hwne__H2.js";import"./overlay-events-BirQuKFd.js";import"./multi-search-select-DOeP6eUH.js";import"./field-presentation-CkxpjlFH.js";/* empty css                    */import"./numeric-defaults-C8oNDY07.js";import"./command-parts-D89hKXDl.js";import"./Input-FKLQhsD9.js";import"./useTimeout-DtXaRXCc.js";import"./useOnMount-DXWZEn5k.js";import"./useSetFieldFocused-BY2Xg4Tp.js";import"./useBaseUiId-DOk-gDSu.js";import"./reason-parts-d16WPuxj.js";import"./useValueChanged-CfK0CWse.js";import"./search-BAzh9K2J.js";import"./popover-D7QQS3gC.js";/* empty css                 */import"./overlay-anchored-Bl3Yh8mX.js";import"./TooltipProvider-Ba5BdzhN.js";import"./ReactStore-BuSrID_r.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D7Kdv4yB.js";import"./with-selector-CmkYO6pU.js";import"./FloatingRootStore-DnMDPQp2.js";import"./useOpenChangeComplete-DaYkeSFx.js";import"./useAnimationFrame-eh4myq2r.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BqHFLrUV.js";import"./store-9LquNHEg.js";import"./useValueAsRef-DOE9wSPE.js";import"./safePolygon-CAjSLD8X.js";import"./useFocus-CPF4HUeF.js";import"./usePopupHandleStore-MHNftCxu.js";import"./FloatingPortalLite-Dc9zwNOI.js";import"./usePositioner-DNgDPqw6.js";import"./DirectionContext-DuKD887B.js";/* empty css                            */import"./PopoverPopup-6gs_ueDk.js";import"./useTriggerFocusGuards-C5KvvuOD.js";import"./useOpenInteractionType-B810tntv.js";import"./inertValue-jxTtwpYZ.js";import"./useTriggerSwitchTransition-Cx_ghXrh.js";import"./useAnchoredPopupScrollLock-CmVoEnv1.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CD_qaQOa.js";import"./PreviewCardPopup-ELSK_byG.js";import"./use-group-length-CDuq0dd6.js";import"./ProxyLoader-B34TeR4F.js";import"./useTranslation-Ma9IPgW6.js";import"./Typography-BBraJxQW.js";import"./tooltip-DG1bx2Et.js";import"./x-dDt71hxu.js";import"./chevron-down-C-ESw2xx.js";import"./check-CcoHfIvb.js";import"./DirectionProvider-ByKY1NHb.js";import"./chevron-up-C-KVUAEU.js";import"./SelectSeparator-H1SYGySV.js";import"./ListboxSeparator-CbTCNJ3i.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CeOk_cwI.js";import"./getPseudoElementBounds-BJmF0DRm.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BPL76ihc.js";import"./CompositeList-DNnlCa87.js";import"./useCompositeListItem-Bdf36Wjn.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BTPpIItq.js";import"./helpers-BYIQ9S3t.js";import"./chevrons-right-Bpurqp87.js";import"./chevron-left-CelyGx29.js";import"./chevron-right-ClKw2Lxc.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const zo={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};const No=["AsServerSideListFooter","FirstPage","MiddlePage","LastPage","WithRowSelection","SinglePage","CustomPageSizes","WithClassName","UnknownTotal","UnknownTotalFinalPage"];export{o as AsServerSideListFooter,n as CustomPageSizes,t as FirstPage,a as LastPage,r as MiddlePage,i as SinglePage,m as UnknownTotal,d as UnknownTotalFinalPage,p as WithClassName,s as WithRowSelection,No as __namedExportsOrder,zo as default};
