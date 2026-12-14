import{j as w,r as g}from"./iframe-jve9Pu0q.js";import{u as N}from"./index-BMTjTeck.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-magxskxt.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-oQUC5Jag.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BSc4bHms.js";import"./useRender-CDs6biXw.js";import"./useRenderElement-BHqAHJjv.js";import"./Indicator-B8bVZcyY.js";import"./cn-a2cGjBH1.js";import"./Button-C_TQobuz.js";import"./useButton-CwYGBINW.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BC9DXgka.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-ZXwGFQQ3.js";import"./createLucideIcon-Cj2Mynct.js";import"./select-DfrcWDGj.js";import"./index-BYSaBFPD.js";import"./index-CyBWtUNN.js";import"./as-child-button-CSmvNT-R.js";import"./overlay-events-GaC67qQs.js";import"./multi-search-select-BCzxeNGL.js";import"./field-presentation-CdJuTz3J.js";/* empty css                    */import"./numeric-defaults-Cin2B-GS.js";import"./command-parts-CxZqPzs3.js";import"./Input-DrFG4Bf8.js";import"./useTimeout-Dhkz-kFp.js";import"./useOnMount-BoXfpqZb.js";import"./useSetFieldFocused-CTAWoeSY.js";import"./useBaseUiId-BJYiMLHG.js";import"./reason-parts-Do_YNQBx.js";import"./useValueChanged-Dc5u8lvz.js";import"./search-BuS1PNde.js";import"./popover-NKaGtqHk.js";/* empty css                 */import"./overlay-anchored-Bszo6j9S.js";import"./TooltipProvider-D6q1fI9o.js";import"./ReactStore-BCHqcUOL.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DisDdoHF.js";import"./with-selector-CLO-AeN0.js";import"./FloatingRootStore-CijrHbog.js";import"./useOpenChangeComplete-FENgqsuh.js";import"./useAnimationFrame-vrLphIRF.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CiOv9yrS.js";import"./store-Dty84b5r.js";import"./useValueAsRef-DAVg6rp-.js";import"./safePolygon-CQpRGe3N.js";import"./useFocus-BZ1_W_sC.js";import"./usePopupHandleStore-IapgAn3m.js";import"./FloatingPortalLite-Cjo-1t97.js";import"./usePositioner-CCNY3WPH.js";import"./DirectionContext-Dudq5Cuf.js";/* empty css                            */import"./PopoverPopup-Dim7S2UJ.js";import"./useTriggerFocusGuards-DqBwBvBz.js";import"./useOpenInteractionType-Dxw2WJ0V.js";import"./inertValue-CR8WLlFh.js";import"./useTriggerSwitchTransition-C1Z8yMk_.js";import"./useAnchoredPopupScrollLock-0Oj-tybl.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-PmCTvg9Z.js";import"./PreviewCardPopup-bKYoXd0F.js";import"./use-group-length-DYSJ5k4B.js";import"./ProxyLoader-D8AMYhTN.js";import"./useTranslation-DVKForU0.js";import"./Typography-CPPyUeP-.js";import"./tooltip-CQdl0IRI.js";import"./x-DDQa0fzY.js";import"./chevron-down-CymaWh6P.js";import"./check-3yK5wlgK.js";import"./DirectionProvider-BmHzrstc.js";import"./chevron-up-PQkqilWY.js";import"./SelectSeparator-D3pyVtB8.js";import"./ListboxSeparator-D01Jz_CN.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-4nOObUje.js";import"./getPseudoElementBounds-BRqbsz38.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-Czj8nxqZ.js";import"./CompositeList-M0WaDVyz.js";import"./useCompositeListItem-CcuCRzAL.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CmNxrw7r.js";import"./helpers-BlGt2vrg.js";import"./chevrons-right-B1k4dBre.js";import"./chevron-left-CARi2jDg.js";import"./chevron-right-vI6hJHa7.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const zo={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
