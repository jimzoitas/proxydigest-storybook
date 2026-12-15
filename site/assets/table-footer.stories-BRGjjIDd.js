import{j as w,r as g}from"./iframe-Cld12ChX.js";import{u as N}from"./index-CnKu9RYq.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-DVp6l68y.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BxGyxNa1.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Cqg-IdmC.js";import"./useRender-C1ARz6q1.js";import"./useRenderElement-CA0pG72-.js";import"./Indicator-BpMmTexQ.js";import"./cn-a2cGjBH1.js";import"./Button-C-eGulrZ.js";import"./useButton-VEsODvxV.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-eNE6ThSY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-XTfbM9Ix.js";import"./createLucideIcon-ChrHQaGe.js";import"./select-BeJ6kIQ3.js";import"./index-CTIHwEJZ.js";import"./index-xXXtggAi.js";import"./as-child-button-DBdZBv-u.js";import"./overlay-events-BLLZIMQ0.js";import"./multi-search-select-CGKaw374.js";import"./field-presentation-DH5BYzxv.js";/* empty css                    */import"./numeric-defaults-C8oNDY07.js";import"./command-parts-KQR2dFLP.js";import"./Input-CvXmFGf3.js";import"./useTimeout-Bh7zSkQk.js";import"./useOnMount-C008nIH9.js";import"./useSetFieldFocused-izFj-wcS.js";import"./useBaseUiId-DduRU168.js";import"./reason-parts-0aWmHeVY.js";import"./useValueChanged-C8B-Glfo.js";import"./search-TJ6dO2NW.js";import"./popover-Uw8LrKdz.js";/* empty css                 */import"./overlay-anchored-92VTekWl.js";import"./TooltipProvider-sRBsvznR.js";import"./ReactStore-FdTYNa1-.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BesMRCxc.js";import"./with-selector-HdoWamaY.js";import"./FloatingRootStore-BTuKOXGQ.js";import"./useOpenChangeComplete-D9YItNp8.js";import"./useAnimationFrame-B8bjdPx4.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-B5qULjK_.js";import"./store-DcQ0zbxC.js";import"./useValueAsRef-DEt09udl.js";import"./safePolygon-BR2RNxO8.js";import"./useFocus-D0_fBjL2.js";import"./usePopupHandleStore-DIgwCRXp.js";import"./FloatingPortalLite-DvhTN7d6.js";import"./usePositioner-DH2etGhW.js";import"./DirectionContext-SVD5npQi.js";/* empty css                            */import"./PopoverPopup-Bmf_6syI.js";import"./useTriggerFocusGuards-CbNBaHob.js";import"./useOpenInteractionType-ClBDmOPK.js";import"./inertValue-DRFX7EUF.js";import"./useTriggerSwitchTransition-CBjluOkb.js";import"./useAnchoredPopupScrollLock-Cap4zIaJ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CrTcDCIP.js";import"./PreviewCardPopup-DZg1_tc2.js";import"./use-group-length-BNgrw7aQ.js";import"./ProxyLoader-D_cKrEYZ.js";import"./useTranslation-D25ZWRB_.js";import"./Typography-DSJGEKjJ.js";import"./tooltip-DDvqROqW.js";import"./x-BxYtBuah.js";import"./chevron-down-Z9r7I_CX.js";import"./check-OWeWabbt.js";import"./DirectionProvider-DPP_hnAe.js";import"./chevron-up-CS0jZiEH.js";import"./SelectSeparator-Dg8G2edx.js";import"./ListboxSeparator-BsC9TaaZ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CMwMkUOg.js";import"./getPseudoElementBounds-C4KjCCuE.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BzjgQbmQ.js";import"./CompositeList-C0Uj_fel.js";import"./useCompositeListItem-ar4PHvXG.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BnrEz3-7.js";import"./helpers-BYIQ9S3t.js";import"./chevrons-right-A_TzzHET.js";import"./chevron-left-WWmd197n.js";import"./chevron-right-CXRBAX9k.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const zo={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
