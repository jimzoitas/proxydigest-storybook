import{j as w,r as g}from"./iframe-C4V9yRnO.js";import{u as N}from"./index-DLEXDYz7.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-B2mJ2TDD.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Bk7aW7NX.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CKFn18-b.js";import"./useRender-DWUVDDdM.js";import"./useRenderElement-FEQBGL5D.js";import"./Indicator-GsKEfGIn.js";import"./cn-a2cGjBH1.js";import"./Button-B7PYrla4.js";import"./useButton-f5UCe-Ac.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-B28sS3cI.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DzBu7xcs.js";import"./createLucideIcon-DZwQi5_d.js";import"./select-4N0Jvt0N.js";import"./index-CFIP3LCa.js";import"./index-Cx6cGbhr.js";import"./as-child-button-DVIT3tda.js";import"./overlay-events-BVxotUJd.js";import"./multi-search-select-Bvaq438T.js";import"./field-presentation-B_j4X3Mp.js";/* empty css                    */import"./numeric-defaults-C4vUe1JI.js";import"./command-parts-B44oetiN.js";import"./Input-BC7nCQLp.js";import"./useTimeout-2Dq8fKRL.js";import"./useOnMount-DvDvUKAs.js";import"./useSetFieldFocused-BvFEaapl.js";import"./useBaseUiId-Dezkdn4m.js";import"./reason-parts-BkO3B60O.js";import"./useValueChanged-C4xodncD.js";import"./search-XsRMEfWH.js";import"./popover-IsOb4G7B.js";/* empty css                 */import"./overlay-anchored-CaJTdsl6.js";import"./TooltipProvider-u40Ki0PR.js";import"./ReactStore-Dzi2Supb.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-52KSVElc.js";import"./with-selector-XGnYtpro.js";import"./FloatingRootStore-JnUW8WPs.js";import"./useOpenChangeComplete-BeQb96bu.js";import"./useAnimationFrame-o2qo8exw.js";import"./useTransitionStatus-DTQV8O5s.js";import"./store-Dzn1r6Cz.js";import"./useValueAsRef-GnOBNLFW.js";import"./safePolygon-CeRbI8po.js";import"./useFocus-nX8G6yHI.js";import"./usePopupHandleStore-9j5dnaMP.js";import"./FloatingPortalLite-7vfjWydI.js";import"./usePositioner-BZg9rt6R.js";import"./DirectionContext-BfpfRhh6.js";/* empty css                            */import"./PopoverPopup-DBXkSHV7.js";import"./useTriggerFocusGuards-ydBEGwxs.js";import"./useOpenInteractionType-P-H-hwIo.js";import"./inertValue-BR4sSMBf.js";import"./useTriggerSwitchTransition-CFFAqNNO.js";import"./useAnchoredPopupScrollLock-B3dZpOlk.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DwtZHv33.js";import"./PreviewCardPopup-B7VEynL2.js";import"./use-group-length-ERSUCEWr.js";import"./ProxyLoader-RUOHX6tE.js";import"./useTranslation-hO19uZ_D.js";import"./Typography-DU8bl7gH.js";import"./tooltip-Bh9rxmIc.js";import"./x-D5SnrpmM.js";import"./chevron-down-DViyBw_E.js";import"./check-B4JW2pEm.js";import"./DirectionProvider-VjmzoYtq.js";import"./chevron-up-Q17oFznk.js";import"./SelectSeparator-DCOc0Ek9.js";import"./ListboxSeparator-D6D9xkPJ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DzVvfyrM.js";import"./getPseudoElementBounds-CJu0uYM1.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-0KF9KJc3.js";import"./CompositeList-BsVcxIBo.js";import"./useCompositeListItem-Cb09FeGg.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-ZaOzx_tR.js";import"./helpers-BPC-vD4G.js";import"./chevrons-right-8mY4CWOq.js";import"./chevron-left-BDymLSIh.js";import"./chevron-right-DPRwrraS.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const Ao={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
