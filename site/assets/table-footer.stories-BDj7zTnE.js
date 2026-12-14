import{j as w,r as g}from"./iframe-Cp_sHRq3.js";import{u as N}from"./index-FgYOVHcs.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-C48vQN2-.js";import{a as E,g as k}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-B-HdopbU.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BFyHU8sF.js";import"./useRender-DTSzhKjJ.js";import"./useRenderElement-BLf1H7vI.js";import"./Indicator-DZmk1Qhn.js";import"./cn-a2cGjBH1.js";import"./Button-ByVFBI5d.js";import"./useButton-BJyDTRDn.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BrSAgmqV.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CWXd41I_.js";import"./createLucideIcon-DLHfsfLR.js";import"./select-DhysohK4.js";import"./index-DzAoa-A8.js";import"./index-BEIb6dEt.js";import"./as-child-button-BEl8YwZX.js";import"./overlay-events-VGQeK2Be.js";import"./multi-search-select-C9jM8-0o.js";import"./field-presentation-PHIbecxR.js";/* empty css                    */import"./numeric-defaults-Cin2B-GS.js";import"./command-parts-CfXlE9gn.js";import"./Input-DEO7yH8B.js";import"./useTimeout-CDglJLiK.js";import"./useOnMount-Co2MH6RN.js";import"./useSetFieldFocused-DQcTkZW7.js";import"./useBaseUiId-I7iAphPN.js";import"./reason-parts-OyOrnHTE.js";import"./useValueChanged-c_6qHEap.js";import"./search-DPipLT9i.js";import"./popover-BPpnKiBq.js";/* empty css                 */import"./overlay-anchored-D7oeUJrp.js";import"./TooltipProvider-DvSNB9kd.js";import"./ReactStore-ppjwMVST.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CbN2exqg.js";import"./with-selector-CTJvd00K.js";import"./FloatingRootStore-C5AEVfDp.js";import"./useOpenChangeComplete-D-P_4xD7.js";import"./useAnimationFrame-Bvg3N5kf.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CwLH58ti.js";import"./store-DV-dZYOu.js";import"./useValueAsRef-BI9jorix.js";import"./safePolygon-BJNTA7eB.js";import"./useFocus-CxGRqt1L.js";import"./usePopupHandleStore-JlAm-gD5.js";import"./FloatingPortalLite-BVdTHKrU.js";import"./usePositioner-BtZo0w7u.js";import"./DirectionContext-BVLYhRB5.js";/* empty css                            */import"./PopoverPopup-D_RyxegR.js";import"./useTriggerFocusGuards-BoflbTy-.js";import"./useOpenInteractionType-DINnVki6.js";import"./inertValue-fJAo3mFH.js";import"./useTriggerSwitchTransition-BP7jll65.js";import"./useAnchoredPopupScrollLock-0MrDCFrk.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CNb_3ac-.js";import"./PreviewCardPopup-B2J-nJ4R.js";import"./use-group-length-Dj36liTo.js";import"./ProxyLoader-BPp3JIqq.js";import"./useTranslation-bJ8zCvy9.js";import"./Typography-B78ukZiK.js";import"./tooltip-CY5ujJso.js";import"./x-7opR1ftB.js";import"./chevron-down-d3xmwFG8.js";import"./check-BWd6wJCs.js";import"./DirectionProvider-BmPxEFVJ.js";import"./chevron-up-DcSlFqh4.js";import"./SelectSeparator-C90_2EIu.js";import"./ListboxSeparator-DHJZcT95.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BNdYV6BB.js";import"./getPseudoElementBounds-DqspS2nn.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BrkbU1ZP.js";import"./CompositeList-BqjA8Yy1.js";import"./useCompositeListItem-BUHTgY36.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CKTSVwDE.js";import"./helpers-B0NzCO3T.js";import"./chevrons-right-DfZyAncF.js";import"./chevron-left-C0Zp5U6r.js";import"./chevron-right-BmsPwwp0.js";const v=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),D=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function F({rowCount:e=50,manualPageCount:l,pageIndex:h=0,pageSize:u=b,enableRowSelection:P=!1,selectedIds:f=[],...x}){const[C]=g.useState(()=>Array.from({length:l?u:e},(c,z)=>v(z))),[y,I]=g.useState({pageIndex:h,pageSize:u}),[R,T]=g.useState(()=>Object.fromEntries(f.map(c=>[c,!0]))),A=N({data:C,columns:D,state:{pagination:y,rowSelection:R},onPaginationChange:I,onRowSelectionChange:T,getRowId:c=>c.id,getCoreRowModel:k(),enableRowSelection:P,enableMultiRowSelection:!0,...l?{manualPagination:!0,pageCount:l}:{getPaginationRowModel:E()}});return w.jsx(S,{...x,table:A})}const zo={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>w.jsx(F,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},i={args:{rowCount:6}},n={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},m={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},d={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
