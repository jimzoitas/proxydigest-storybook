import{j as w,r as g}from"./iframe-snrmB4nh.js";import{u as N}from"./index-BMuhw0IY.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-Ds6PbJoU.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DqK0lhm2.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CyUd_LR4.js";import"./useRender-oz-3--eE.js";import"./useRenderElement-BMqBeobL.js";import"./Indicator-oosZYB5g.js";import"./cn-a2cGjBH1.js";import"./Button-D4un3TI7.js";import"./useButton-DmX1Tacp.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BFc0fVzT.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DayO175s.js";import"./createLucideIcon-DuQp4mt0.js";import"./select-Daz80LmQ.js";import"./index-CRwRjB5t.js";import"./index-BoHotjR1.js";import"./as-child-button-CMqh-22x.js";import"./overlay-events-kmsJrsmx.js";import"./multi-search-select-BNVYBNOa.js";import"./field-presentation-BmzICopI.js";/* empty css                    */import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-GRBnADeV.js";import"./Input-BWpe4M_c.js";import"./useTimeout-BBQymEmj.js";import"./useOnMount-DDNdZcNC.js";import"./useSetFieldFocused-vpQ6DKhP.js";import"./useBaseUiId-DGqih4xV.js";import"./reason-parts-DZjOfIx7.js";import"./useValueChanged-B-WYrg0W.js";import"./search-c9SV0nhc.js";import"./popover-DYBQnZAO.js";/* empty css                 */import"./overlay-anchored-T5MBsLUs.js";import"./TooltipProvider-C5_60GmH.js";import"./ReactStore-CoYVv9W-.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-vjcbC3Vq.js";import"./with-selector-D4gKcW_y.js";import"./FloatingRootStore-ev8v7zzF.js";import"./useOpenChangeComplete-8_2FpptF.js";import"./useAnimationFrame-D51Dap7G.js";import"./useTransitionStatus-BVZuZOle.js";import"./store-CTYNcLWf.js";import"./useValueAsRef-xzBFxz3Q.js";import"./safePolygon-D1J0rEKB.js";import"./useFocus-BmOpTAs9.js";import"./usePopupHandleStore-D53L32OC.js";import"./FloatingPortalLite-DTH5wfu0.js";import"./usePositioner-BiH-K8TK.js";import"./DirectionContext-DfNlpfU_.js";/* empty css                            */import"./PopoverPopup-CLaAloVf.js";import"./useTriggerFocusGuards-bRWcsg0W.js";import"./useOpenInteractionType-Djpn7YY9.js";import"./inertValue-CcXPAfmw.js";import"./useTriggerSwitchTransition-raJ-L0-N.js";import"./useAnchoredPopupScrollLock-DC-M0TC3.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CANSYYyI.js";import"./PreviewCardPopup-BTMwitND.js";import"./use-group-length-DfMnM0fO.js";import"./ProxyLoader-d4nwgTaz.js";import"./useTranslation-lcwFJqn8.js";import"./Typography-BM4Vkh-T.js";import"./tooltip-B5fO3Ezj.js";import"./x-DYBW5svR.js";import"./chevron-down-BdzXuVy3.js";import"./check-CS1AiAnR.js";import"./DirectionProvider-DN6tYJuO.js";import"./chevron-up-C0D1CiLW.js";import"./SelectSeparator-kl_xUC3f.js";import"./ListboxSeparator-CE2aFZ04.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-B-V1rsjm.js";import"./getPseudoElementBounds-Dr9GjRJ9.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-ByBplbD1.js";import"./CompositeList-CqRHrgo3.js";import"./useCompositeListItem-az_r8ML9.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DowS8cV1.js";import"./helpers-DiLYsdc9.js";import"./chevrons-right-BXbVLcxd.js";import"./chevron-left-Dp533h0z.js";import"./chevron-right-DcM9ILPi.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const Ao={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
