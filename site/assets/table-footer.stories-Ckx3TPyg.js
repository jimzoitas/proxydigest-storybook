import{j as g,r as w}from"./iframe-n_ScVHF3.js";import{u as k}from"./index-CuA--7-F.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-Dgpb8dkn.js";import{a as E,g as D}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BV0-3Q2I.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-4DYAcWoG.js";import"./useRender-BZ3-OvAK.js";import"./useRenderElement-C7hcBxpO.js";import"./Indicator-B7FwMLOQ.js";import"./cn-a2cGjBH1.js";import"./Button-DuZvbNUZ.js";import"./useButton-DDFxKfLq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BZKGYXe5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BMU5EpOp.js";import"./createLucideIcon-D1HmzuNl.js";import"./select-DAvAvDCC.js";import"./index-DD8GbDvT.js";import"./index-DsqXYM8e.js";import"./as-child-button-NOib7ehm.js";import"./overlay-events-dstkmn7W.js";import"./multi-search-select-B8jU61FE.js";import"./field-presentation-DbzsY3kL.js";/* empty css                    */import"./numeric-defaults-Da8AK_45.js";import"./command-parts-AUd937Uz.js";import"./Input-CCW-8SoO.js";import"./useTimeout-BBcPGpJf.js";import"./useOnMount-Cw4jf3FR.js";import"./useSetFieldFocused-D8bygEfC.js";import"./useBaseUiId-Dpnpus15.js";import"./reason-parts-CNCo8mYi.js";import"./useValueChanged-BKYJljo9.js";import"./search-DoQgQ21h.js";import"./popover-B2Us1aS3.js";/* empty css                 */import"./overlay-anchored-C9ZL9W_n.js";import"./TooltipProvider-ygT3PXNb.js";import"./ReactStore-Emwdxf2x.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-De-Ox9GT.js";import"./with-selector-BFSFTC8l.js";import"./FloatingRootStore-Cv85cgfB.js";import"./useOpenChangeComplete-D6-gflYs.js";import"./useAnimationFrame-D4Nu98MX.js";import"./useTransitionStatus-q_lChy1m.js";import"./store-C-uiUAqD.js";import"./useValueAsRef-HRq-obav.js";import"./safePolygon-BPzDueYI.js";import"./useFocus-B-_Q8PL8.js";import"./usePopupHandleStore-Dj-ePxuT.js";import"./FloatingPortalLite-CJu7IfXl.js";import"./usePositioner-BcXTW_Yl.js";import"./DirectionContext-IP5nSCl9.js";/* empty css                            */import"./PopoverPopup-C5EJwWEh.js";import"./useTriggerFocusGuards-qEAvnnB7.js";import"./useOpenInteractionType-Dx8Q7pf6.js";import"./inertValue-BMQK3D6v.js";import"./useTriggerSwitchTransition-D8DVCOUO.js";import"./useAnchoredPopupScrollLock-BoyVnyAk.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CNFrXcR5.js";import"./PreviewCardPopup-CEy6Vk43.js";import"./use-group-length-COr15W1t.js";import"./ProxyLoader-DbVR5REh.js";import"./useTranslation-DH7P2AVx.js";import"./Typography-i3GGS_l1.js";import"./tooltip-BcytRwcL.js";import"./x-BSDMqESt.js";import"./chevron-down-DZxOWalT.js";import"./check-CUiC3xyw.js";import"./DirectionProvider-XyZQk_CM.js";import"./chevron-up-CuD5K3jw.js";import"./SelectSeparator-C2aWLP9k.js";import"./ListboxSeparator-CZZhS3YN.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DzNxQxrt.js";import"./getPseudoElementBounds-C2eOWTug.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CX4hE-kk.js";import"./CompositeList-DdlzO2sn.js";import"./useCompositeListItem-CgFo8bk9.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DgWL0R8P.js";import"./helpers-C3_m0RJX.js";import"./chevrons-right-BF_JfngW.js";import"./chevron-left-BpsELMc2.js";import"./chevron-right-BoVoiPr0.js";const j=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),F=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function f({rowCount:e=50,manualPageCount:u,pageIndex:P=0,pageSize:h=b,enableRowSelection:x=!1,selectedIds:C=[],...y}){const[I]=w.useState(()=>Array.from({length:u?h:e},(d,z)=>j(z))),[R,T]=w.useState({pageIndex:P,pageSize:h}),[v,A]=w.useState(()=>Object.fromEntries(C.map(d=>[d,!0]))),N=k({data:I,columns:F,state:{pagination:R,rowSelection:v},onPaginationChange:T,onRowSelectionChange:A,getRowId:d=>d.id,getCoreRowModel:D(),enableRowSelection:x,enableMultiRowSelection:!0,...u?{manualPagination:!0,pageCount:u}:{getPaginationRowModel:E()}});return g.jsx(S,{...y,table:N})}const Ao={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>g.jsx(f,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},n={args:{rowCount:6}},i={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},c={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},l={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}},m={args:{rowCount:6,enableRowSelection:!0},render:e=>g.jsx("div",{className:"pf-story-pagination-sheet",children:g.jsx(f,{...e})})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source},description:{story:"With row selection enabled (isCheckboxVisible tables) the left summary appears.",...s.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    rowCount: 6
  }
}`,...n.parameters?.docs?.source},description:{story:"Everything fits on one page: all four buttons disabled.",...n.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    pageSizeOptions: [5, 25, 100],
    rowCount: 120,
    pageSize: 25
  }
}`,...i.parameters?.docs?.source},description:{story:"Custom `pageSizeOptions` (the supplied choices are shown in order).",...i.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    className: "pf-story-data-grid-table-footer-footer-surface",
    rowCount: 30
  }
}`,...p.parameters?.docs?.source},description:{story:"Extra classes reach the wrapper.",...p.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    manualPageCount: -1,
    hasNextPage: true,
    enableRowSelection: true
  }
}`,...c.parameters?.docs?.source},description:{story:"APIs without a total expose only whether a next page exists.",...c.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    manualPageCount: -1,
    pageIndex: 2,
    hasNextPage: false
  }
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    rowCount: 6,
    enableRowSelection: true
  },
  render: args => <div className="pf-story-pagination-sheet">
      <PaginationHarness {...args} />
    </div>
}`,...m.parameters?.docs?.source},description:{story:"On a desktop viewport, the footer still uses the available sheet width.",...m.parameters?.docs?.description}}};const No=["AsServerSideListFooter","FirstPage","MiddlePage","LastPage","WithRowSelection","SinglePage","CustomPageSizes","WithClassName","UnknownTotal","UnknownTotalFinalPage","InsideSheet"];export{o as AsServerSideListFooter,i as CustomPageSizes,t as FirstPage,m as InsideSheet,a as LastPage,r as MiddlePage,n as SinglePage,c as UnknownTotal,l as UnknownTotalFinalPage,p as WithClassName,s as WithRowSelection,No as __namedExportsOrder,Ao as default};
