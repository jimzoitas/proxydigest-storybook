import{j as w,r as g}from"./iframe-LJEozY43.js";import{u as N}from"./index-Cx8zpQNU.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-DIZ8_CfG.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-puBKs0UR.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-wbB2Fa1C.js";import"./useRender-Df0Jv_VL.js";import"./useRenderElement-Co2KwXVL.js";import"./Indicator-pmvZgHL7.js";import"./cn-a2cGjBH1.js";import"./Button-DUpvFOrb.js";import"./useButton-CASrFK9P.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-E7CHOYlp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DRQQvWzG.js";import"./createLucideIcon-YTYhaGKu.js";import"./select-DM6MghEx.js";import"./index-BupiwI5b.js";import"./index-fxMz_jEA.js";import"./as-child-button-DB3YRV8r.js";import"./overlay-events-BLnaEGpK.js";import"./multi-search-select-BP61f1IL.js";import"./field-presentation-wN1Z-j6k.js";/* empty css                    */import"./numeric-defaults-Cin2B-GS.js";import"./command-parts-BzV7PScc.js";import"./Input-KDcHAb-Z.js";import"./useTimeout-BOe9QgIO.js";import"./useOnMount-CY5gKTBz.js";import"./useSetFieldFocused-DSeYtrHq.js";import"./useBaseUiId-qNGQFyYy.js";import"./reason-parts-Dk1OIPUT.js";import"./useValueChanged-lZxdCE1y.js";import"./search-CXZTUSxO.js";import"./popover-DLCpEM-C.js";/* empty css                 */import"./overlay-anchored-CJll62vk.js";import"./TooltipProvider-D3N6-BU3.js";import"./ReactStore-3xhFi5CP.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-gPJEHsQv.js";import"./with-selector-BLsMEFPa.js";import"./FloatingRootStore-BKPbHniG.js";import"./useOpenChangeComplete-DlzS8jFy.js";import"./useAnimationFrame-D5ZUIULg.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BMdrFcf-.js";import"./store-D4tEbWxG.js";import"./useValueAsRef-BfEoZfqo.js";import"./safePolygon-BjOBlo91.js";import"./useFocus-DwbRY6r8.js";import"./usePopupHandleStore-Ck5eYjaX.js";import"./FloatingPortalLite-BfO1Yfct.js";import"./usePositioner-Cs4eD9X2.js";import"./DirectionContext-B4w9uAJA.js";/* empty css                            */import"./PopoverPopup-pd89Q3iM.js";import"./useTriggerFocusGuards-BnxiOM9C.js";import"./useOpenInteractionType-CwqusuH2.js";import"./inertValue-D4kbsgRb.js";import"./useTriggerSwitchTransition-qgHJowol.js";import"./useAnchoredPopupScrollLock-DUC30x_k.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-ZcDY0DQ-.js";import"./PreviewCardPopup-C8zkM7aW.js";import"./use-group-length-Dd1_3Dtl.js";import"./ProxyLoader-Ihgr8PPn.js";import"./useTranslation-BmCmvF1T.js";import"./Typography-Bikk4qH0.js";import"./tooltip-DBHARqn8.js";import"./x-fH1mAwnh.js";import"./chevron-down-CxTyIHzq.js";import"./check-BCI_0C7X.js";import"./DirectionProvider-M7In0JQj.js";import"./chevron-up-BINz0Z-c.js";import"./SelectSeparator-onadz1Yv.js";import"./ListboxSeparator-B459ru5_.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BeHzGl-Y.js";import"./getPseudoElementBounds-D0in98U_.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CQipz2d6.js";import"./CompositeList-BzYF7_Fy.js";import"./useCompositeListItem-BQsQZKRZ.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BK1uTE-J.js";import"./helpers-BWVOWFMn.js";import"./chevrons-right-C8oUeJzF.js";import"./chevron-left-Cmse4XDT.js";import"./chevron-right-Bnu-6YXD.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const zo={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
