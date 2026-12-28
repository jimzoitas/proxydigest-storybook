import{j as g,r as w}from"./iframe-BUjDPVnK.js";import{u as k}from"./index-B_ovgmZk.js";import{D as b}from"./pagination-defaults-C2n2DB6-.js";import{D as S}from"./table-footer-CO_thXJk.js";import{a as E,g as D}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./button-D4SmM3YR.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DpkT6ifJ.js";import"./useRender-CWNTzKgy.js";import"./useRenderElement-BB_tIBlD.js";import"./Indicator-CHM6rzpa.js";import"./cn-a2cGjBH1.js";import"./Button-DJewK78r.js";import"./useButton-CR1MAiBA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DkcCDjby.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C1Kr90Z2.js";import"./createLucideIcon-rKKatfk3.js";import"./select-CiC0FrCu.js";import"./index-CBr4ytjA.js";import"./index-Dc6qZ_wj.js";import"./as-child-button-B6IwVaoY.js";import"./overlay-events-DmfayLJo.js";import"./multi-search-select-_AZjXzCu.js";import"./field-presentation-CLY3jT1T.js";/* empty css                    */import"./numeric-defaults-Da8AK_45.js";import"./command-parts-Dghbk1qG.js";import"./Input-CxAK-8k1.js";import"./useTimeout-BKyPMRSh.js";import"./useOnMount-BbywSjt7.js";import"./useSetFieldFocused-CwO9jAP6.js";import"./useBaseUiId-Bq6FeMr2.js";import"./reason-parts-YkHRL53g.js";import"./useValueChanged-BT8uE3ku.js";import"./search-CRfbql3V.js";import"./popover-BOU_bw0y.js";/* empty css                 */import"./overlay-anchored-5fpInxec.js";import"./TooltipProvider-C5eAhcoS.js";import"./ReactStore-Do30a4Gy.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DM0QuNKW.js";import"./with-selector-Buwrg5K6.js";import"./FloatingRootStore-DZcnCl8-.js";import"./useOpenChangeComplete-D1Jtw7Xz.js";import"./useAnimationFrame-DiudNHzI.js";import"./useTransitionStatus-CoTFTGoj.js";import"./store-BHFolFGe.js";import"./useValueAsRef-DRMg7m6a.js";import"./safePolygon-DexWUnN8.js";import"./useFocus-DVzhC-26.js";import"./usePopupHandleStore-RfhXtxBW.js";import"./FloatingPortalLite-AxHvSPi9.js";import"./usePositioner-DlhPI6rv.js";import"./DirectionContext-D1GEGLmD.js";/* empty css                            */import"./PopoverPopup-CsMHLuRh.js";import"./useTriggerFocusGuards-DrMWHsAs.js";import"./useOpenInteractionType-BbVGPtXk.js";import"./inertValue-CkFsCWGA.js";import"./useTriggerSwitchTransition-dwNFpyQB.js";import"./useAnchoredPopupScrollLock-DhF7MsaU.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CTbeMm_D.js";import"./PreviewCardPopup-DMotLWpq.js";import"./use-group-length-Ctzy0Vbg.js";import"./ProxyLoader-DL68PAaL.js";import"./useTranslation-Duj3daH3.js";import"./Typography-BgxXKutp.js";import"./tooltip-B49g0CaE.js";import"./x-CzkDEWqY.js";import"./chevron-down-DG6LN1B3.js";import"./check-DjZ69D-s.js";import"./DirectionProvider-r_XSviGQ.js";import"./chevron-up-EsB14jFR.js";import"./SelectSeparator-vEYDEy4n.js";import"./ListboxSeparator-DdsIZLBP.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-l-1TLGTc.js";import"./getPseudoElementBounds-BjHb1VlB.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BOqT2s9Z.js";import"./CompositeList-CzjNiKgg.js";import"./useCompositeListItem-Czkd5YAx.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CP8AclYI.js";import"./helpers-C3_m0RJX.js";import"./chevrons-right-hriZV93j.js";import"./chevron-left-BWALHuHm.js";import"./chevron-right-gq23cTpx.js";const j=e=>({id:`prod-${e+1}`,name:`Product ${e+1}`,description:"Storybook fixture",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1}),F=[{accessorKey:"name",header:"Name"},{accessorKey:"description",header:"Description"}];function f({rowCount:e=50,manualPageCount:u,pageIndex:P=0,pageSize:h=b,enableRowSelection:x=!1,selectedIds:C=[],...y}){const[I]=w.useState(()=>Array.from({length:u?h:e},(d,z)=>j(z))),[R,T]=w.useState({pageIndex:P,pageSize:h}),[v,A]=w.useState(()=>Object.fromEntries(C.map(d=>[d,!0]))),N=k({data:I,columns:F,state:{pagination:R,rowSelection:v},onPaginationChange:T,onRowSelectionChange:A,getRowId:d=>d.id,getCoreRowModel:D(),enableRowSelection:x,enableMultiRowSelection:!0,...u?{manualPagination:!0,pageCount:u}:{getPaginationRowModel:E()}});return g.jsx(S,{...y,table:N})}const Ao={title:"Components/Data Display/Data Grid/Internals/DataTablePagination",id:"design-system-data-table-datatablepagination",component:S,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"The fixed and resizable Data Grid share this footer. A new paginated grid starts at 25 rows. The size selector offers 10, 20, 25, 30, 40 and 50 rows, and accepts an explicit set of choices. Existing page sizes stay selected. The footer shows the selected-row count when applicable and provides first, previous, next and last page controls."}}},args:{rowCount:50,pageIndex:0,pageSize:b,enableRowSelection:!1},argTypes:{table:{control:!1,description:"TanStack table; built by the story harness"},pageSizeOptions:{control:"object"},hasNextPage:{control:"boolean",description:"Actual next-page availability when manualPageCount is -1; Last stays disabled and the footer shows Page N without a total."},className:{control:"text"},rowCount:{control:"number",description:"Harness: rows paginated client-side"},manualPageCount:{control:"number",description:"Harness: server-side page count (manualPagination)"},pageIndex:{control:"number",description:"Harness: initial page index"},pageSize:{control:"number",description:"Harness: initial page size"},enableRowSelection:{control:"boolean",description:"Harness: enables the selection summary"},selectedIds:{control:"object",description:"Harness: row ids selected on mount"}},render:e=>g.jsx(f,{...e})},o={args:{manualPageCount:12}},t={args:{rowCount:50,pageIndex:0}},r={args:{rowCount:125,pageIndex:2}},a={args:{rowCount:125,pageIndex:4}},s={args:{rowCount:25,enableRowSelection:!0,selectedIds:["prod-2","prod-5","prod-7"]}},n={args:{rowCount:6}},i={args:{pageSizeOptions:[5,25,100],rowCount:120,pageSize:25}},p={args:{className:"pf-story-data-grid-table-footer-footer-surface",rowCount:30}},c={args:{manualPageCount:-1,hasNextPage:!0,enableRowSelection:!0}},l={args:{manualPageCount:-1,pageIndex:2,hasNextPage:!1}},m={args:{rowCount:6,enableRowSelection:!0},render:e=>g.jsx("div",{className:"pf-story-pagination-sheet",children:g.jsx(f,{...e})})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
