import{j as w,r as g}from"./iframe-i6MhiFmr.js";import{u as N}from"./index-CQvfPiXc.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-Oa8UI2c1.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-dzeQZHm3.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DrluBz35.js";import"./useRender-CryY0McL.js";import"./useRenderElement-DEUxJ01l.js";import"./Indicator-Dir_0xgS.js";import"./cn-a2cGjBH1.js";import"./Button-BefzQ3lt.js";import"./useButton-I8cm330z.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-qt-2j0HM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CXdxXfFv.js";import"./createLucideIcon-B0jLMITO.js";import"./select-BEiLi02N.js";import"./index-BAMbBy-A.js";import"./index-C-_TaBGm.js";import"./as-child-button-imGat_Ga.js";import"./overlay-events-D4KwljgR.js";import"./multi-search-select-CoxYwG73.js";import"./field-presentation-n0hIP6AC.js";/* empty css                    */import"./numeric-defaults-Cin2B-GS.js";import"./command-parts-CjTyYKU7.js";import"./Input-CT_D6bN8.js";import"./useTimeout-COJ1QIy3.js";import"./useOnMount-B3WsoRBk.js";import"./useSetFieldFocused-C_pAfgA5.js";import"./useBaseUiId-CQxdFwWv.js";import"./reason-parts-SzwBIZPd.js";import"./useValueChanged-C9B2t9SU.js";import"./search-H9DJvZSx.js";import"./popover-B7_eroSe.js";/* empty css                 */import"./overlay-anchored-DMHKYXJY.js";import"./TooltipProvider-BeSksmg8.js";import"./ReactStore-n0eYyWf3.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BofqVeyE.js";import"./with-selector-CUMX5_9m.js";import"./FloatingRootStore-CwOAcSS5.js";import"./useOpenChangeComplete-DODbWNlg.js";import"./useAnimationFrame-BbYp5k4A.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BNVEEc9Q.js";import"./store-D7AvrXKW.js";import"./useValueAsRef-BWz2dVya.js";import"./safePolygon-I8aT1HhO.js";import"./useFocus-C80RStvH.js";import"./usePopupHandleStore-CNF1s_tK.js";import"./FloatingPortalLite-CHGyyRED.js";import"./usePositioner-BWPf2C92.js";import"./DirectionContext-DA4HGf3-.js";/* empty css                            */import"./PopoverPopup-4CjT94h2.js";import"./useTriggerFocusGuards-QgB_khAp.js";import"./useOpenInteractionType-D5Ip4UbL.js";import"./inertValue-B9C81SgQ.js";import"./useTriggerSwitchTransition-CpbNz1ZG.js";import"./useAnchoredPopupScrollLock-IQmdn-T0.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Citmf9SN.js";import"./PreviewCardPopup-Dfz2Fhpo.js";import"./use-group-length-adssTbQP.js";import"./ProxyLoader-ZkKsCu6p.js";import"./useTranslation-CZ6RVEXY.js";import"./Typography-BxpSwpCJ.js";import"./tooltip-D9tDevAd.js";import"./x-CCNNFnel.js";import"./chevron-down-1_G9d_wZ.js";import"./check-4Wya3u96.js";import"./DirectionProvider-CwkOA0ZR.js";import"./chevron-up-DTuwdgm1.js";import"./SelectSeparator-F4zS07oA.js";import"./ListboxSeparator-CQpWOaqb.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DS_YlGlY.js";import"./getPseudoElementBounds-Cuc3VwNT.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CZBjwCPz.js";import"./CompositeList-DetBHp-D.js";import"./useCompositeListItem-D3F5zxWy.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-Dg7R9UNL.js";import"./helpers-BWVOWFMn.js";import"./chevrons-right-CHiZOXHt.js";import"./chevron-left-CjSFPIO7.js";import"./chevron-right-BR61BI1Y.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const zo={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
