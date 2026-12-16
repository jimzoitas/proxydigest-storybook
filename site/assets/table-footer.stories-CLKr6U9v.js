import{j as w,r as g}from"./iframe-CBFBASTT.js";import{u as N}from"./index-CTKL64JD.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-DKOZpXaf.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CGZBP7Ks.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CpcNcIR8.js";import"./useRender-Dl2fNLBo.js";import"./useRenderElement-D0RNHffh.js";import"./Indicator-BShSLZyX.js";import"./cn-a2cGjBH1.js";import"./Button-7ZP8TOii.js";import"./useButton-C7LhZ1wn.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Coo2ZGp-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DaAvVsAs.js";import"./createLucideIcon-CLSovulM.js";import"./select-u4VjT8SR.js";import"./index-DkjV9x0V.js";import"./index-C0LP1Lar.js";import"./as-child-button-DEnazYjz.js";import"./overlay-events-BdxYU0Rt.js";import"./multi-search-select-C7x9o2AO.js";import"./field-presentation-D4V_DdlC.js";/* empty css                    */import"./numeric-defaults-Vreoz46H.js";import"./command-parts-BOrzzLQp.js";import"./Input-dEjfK_65.js";import"./useTimeout-7RhhU_wR.js";import"./useOnMount-sxZUuf2z.js";import"./useSetFieldFocused-B2lpmqMl.js";import"./useBaseUiId-WLWqp5mb.js";import"./reason-parts-Db9EcnzK.js";import"./useValueChanged-BLDkH38B.js";import"./search-wXNqB2Ns.js";import"./popover-CMZP2ThT.js";/* empty css                 */import"./overlay-anchored-B1IehC2u.js";import"./TooltipProvider-CcigYuOh.js";import"./ReactStore-ByXrNI9n.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DX_AmNoy.js";import"./with-selector-DRq93-o4.js";import"./FloatingRootStore-B_lrpcYk.js";import"./useOpenChangeComplete-D7HkGxRA.js";import"./useAnimationFrame-CI5C8O8l.js";import"./useTransitionStatus-BlrcH0f8.js";import"./store-eSj2gryD.js";import"./useValueAsRef-O51JXI4l.js";import"./safePolygon-jC_8czbS.js";import"./useFocus-egyOfxpG.js";import"./usePopupHandleStore-DZSTibqD.js";import"./FloatingPortalLite-cQ3o8bat.js";import"./usePositioner-DS4RpLp3.js";import"./DirectionContext-GW0Lu9Zd.js";/* empty css                            */import"./PopoverPopup-B2CX1NIa.js";import"./useTriggerFocusGuards-OA6r1LJc.js";import"./useOpenInteractionType-CAj_N_Zk.js";import"./inertValue-DYqCGM5y.js";import"./useTriggerSwitchTransition-CncJfZgm.js";import"./useAnchoredPopupScrollLock-ZkkGPjVM.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B8ycHO8G.js";import"./PreviewCardPopup-LW2l0G0C.js";import"./use-group-length-CmefRxpw.js";import"./ProxyLoader-DJMBHhHX.js";import"./useTranslation-Bfb2UJ9U.js";import"./Typography-DZltLkoe.js";import"./tooltip-BHcDuFHo.js";import"./x-ClNCIP4W.js";import"./chevron-down-BkhA2iKK.js";import"./check-4P9KRppw.js";import"./DirectionProvider-mqzW67EB.js";import"./chevron-up-YrGG1Z5b.js";import"./SelectSeparator-CAu93p4W.js";import"./ListboxSeparator-BDWVNo_S.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-u-ZUXr4o.js";import"./getPseudoElementBounds-B_C2hL3Y.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CT5oRpwc.js";import"./CompositeList-sua_wDc8.js";import"./useCompositeListItem-n_Ttc3gs.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-yuux5l3f.js";import"./helpers-BWU8KO_2.js";import"./chevrons-right-Cq7ZGtYT.js";import"./chevron-left-BFnZZMbW.js";import"./chevron-right-BexHbsSY.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const Ao={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
