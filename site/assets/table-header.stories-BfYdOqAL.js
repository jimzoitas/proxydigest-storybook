import{j as t,r as w}from"./iframe-BWEHvRMn.js";/* empty css                      */import{u as M}from"./index-DghlLU5I.js";import{T as U,a as W,b as A,c as Z,d as Q,e as F}from"./table-BhN3GbgN.js";import{c as H}from"./cn-a2cGjBH1.js";import{D as O}from"./table-header-DM4IwIrm.js";import{b as G,g as Y}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./dropdown-menu-BqS-cV_L.js";import"./menu-ZVdx6Nej.js";import"./numeric-defaults-BpAJhb5R.js";/* empty css                            */import"./slot-Cwwm5NYS.js";import"./useRender-DNg5l4o5.js";import"./useRenderElement-CH1figYU.js";import"./as-child-button-DbJtFmfL.js";import"./overlay-events-BXVHk2XF.js";import"./DirectionProvider-Br7ZjuAZ.js";import"./DirectionContext-DK6DKkOq.js";import"./MenuList-CcBRVSE9.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useTimeout-BV-kTsk2.js";import"./useOnMount-BlNlAGPn.js";import"./owner-CvMgaIeV.js";import"./ReactStore-jukd4yAi.js";import"./index-K6pownrw.js";import"./index-CGv1dWdK.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bq4WW8h3.js";import"./useIsoLayoutEffect-CJ396Y24.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./index-CeUJD32A.js";import"./with-selector-BYls5AuS.js";import"./FloatingRootStore-hHzgE4dP.js";import"./useOpenChangeComplete-uiw7drtD.js";import"./useAnimationFrame-D5Dy8Bfw.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Bo4Ut-04.js";import"./MenuSubmenuTrigger-DtTJsnWH.js";import"./useControlled-RxGKcGVO.js";import"./useCompositeListItem-Clx2CpeE.js";import"./useBaseUiId-Bqnpak8l.js";import"./ToolbarRootContext-n1bpeDO-.js";import"./composite-DrRmP47D.js";import"./usePositioner-agdiNotM.js";import"./useValueAsRef-D9QNQooP.js";import"./safePolygon-D7suSNws.js";import"./useOpenInteractionType-CFn0DzvD.js";import"./useValueChanged-BOsXsbUw.js";import"./inertValue-he1UHufa.js";import"./CompositeList-BrpPSc00.js";import"./useTriggerSwitchTransition-D77eYa0l.js";import"./useAnchoredPopupScrollLock-bqPp27cn.js";import"./getHighlightReason-Cp7jcJk_.js";import"./store-yj3R2quq.js";import"./useTypeahead-B_ewWL3V.js";import"./useButton-CvQJ3rst.js";import"./getPseudoElementBounds-BkQEM07r.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-BgYY1MoI.js";import"./useCompositeItem-ABAoe3hn.js";import"./useTriggerFocusGuards-B4jbzdEd.js";import"./useFocus-cbfmnEbj.js";import"./usePopupHandleStore-CkAmfrP8.js";import"./filter-CQB7WOBd.js";import"./stringifyLocale-BMPUsiav.js";import"./Separator-B2-94zu5.js";import"./input-C7AYb_KF.js";import"./field-presentation-ChQzO44a.js";/* empty css                    */import"./use-group-length-VP1kHl5j.js";import"./chevron-right-wbl1IBA5.js";import"./createLucideIcon-CsZ8LYFG.js";import"./circle-Cn1zfVoa.js";import"./check-CFX2Idiv.js";import"./helpers-8fOBVBp-.js";import"./useTranslation-DgcFxiwA.js";import"./arrow-up-BclmPRL2.js";import"./arrow-down-BJkF-jaO.js";import"./arrow-up-down-CG64Agyc.js";import"./eye-off-DRwQiEP2.js";import"./panel-left-as1dCLtk.js";import"./panel-right-DaNG7XQk.js";import"./pin-off-BjUDp5K_.js";import"./ellipsis-DaxPxrDl.js";const{expect:S,within:R}=__STORYBOOK_MODULE_TEST__,q=[{id:"prod-1",name:"Oat barista blend",description:"Foamable oat drink for coffee bars",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1,category:{id:"cat-1",name:"Beverages"}},{id:"prod-2",name:"Protein granola",description:"High protein clusters with pea crisps",createdAt:"2026-01-20T14:45:00Z",updatedAt:"2026-02-11T16:30:00Z",createdBy:"Alex Storybook",tenantId:1,category:{id:"cat-2",name:"Cereals"}}];function J({columnOptions:n,initialSorting:r=!1,initialPinning:v=!1,columnSize:P=240,title:C,...K}){const o=n?.accessorKey??"name",D=[{accessorKey:o,id:o,header:C,size:P,enableSorting:n?.enableSorting,enableHiding:n?.enableHiding,enablePinning:n?.enablePinning,meta:n?.meta}],[I,j]=w.useState(r?[{id:o,desc:r==="desc"}]:[]),[k,B]=w.useState({}),[E,z]=w.useState(v?{[v]:[o]}:{}),x=M({data:q,columns:D,state:{sorting:I,columnVisibility:k,columnPinning:E},onSortingChange:j,onColumnVisibilityChange:B,onColumnPinningChange:z,getCoreRowModel:Y(),getSortedRowModel:G()}),e=x.getColumn(o);if(!e)return null;const N=e.getSize(),_=e.columnDef.meta?.cellAlignment==="right"||!e.columnDef.meta?.cellAlignment&&e.columnDef.meta?.type==="number",V=e.columnDef.meta?.cellAlignment==="center",L=H("pf-story-data-grid-table-header-cell",_?"pf-story-align-end":V?"pf-story-align-center":"pf-story-align-start");return t.jsxs("div",{className:"pf-story-data-grid-table-header-preview",children:[t.jsxs(U,{className:"pf-story-fixed-table",style:{width:N},containerClassName:"pf-story-data-grid-table-header-table-frame",children:[t.jsx(W,{className:"pf-story-data-grid-table-header-header-surface",children:t.jsx(A,{className:"pf-story-data-grid-table-header-header-row",children:t.jsx(Z,{className:"pf-story-data-grid-table-header-header-cell",style:{width:N},children:e.getIsVisible()?t.jsx(O,{...K,column:e,title:C}):t.jsx("button",{type:"button",className:"pf-story-data-grid-table-header-header-help",onClick:()=>e.toggleVisibility(!0),children:"Column hidden. Click to show it again."})})})}),e.getIsVisible()&&t.jsx(Q,{children:x.getRowModel().rows.map(T=>t.jsx(A,{children:t.jsx(F,{className:H("pf-story-data-grid-table-header-body-cell",L),children:String(T.getValue(o)??"")})},T.id))})]}),t.jsxs("p",{className:"pf-story-data-grid-table-header-help",children:["Sorting: ",e.getIsSorted()||"none"," · Pinned:"," ",e.getIsPinned()||"no"]})]})}const It={title:"Components/Data Display/Data Grid/Internals/DataTableColumnHeader",id:"design-system-data-table-datatablecolumnheader",component:O,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/table-header.tsx`. Source: `src/design-system/components/data-table/components/table-header.tsx`. The title is plain text aligned with the cell values below it (the th provides the padding); clicking it does nothing. **At rest the title gets the whole cell width** and only truncates (with the full text as a tooltip) when the column itself is too narrow. A small sort button sits right next to the title: while the column is unsorted it takes no space until the header is hovered or focused (it may then shorten a long title); while sorted it is always shown. It cycles unsorted → ascending → descending → unsorted. The ⋯ menu is an overlay at the far edge of the cell (inside the padding, clear of the resize handle) that fades in on hover / focus and stays while open; it takes no space and its header-coloured background covers the end of a long title. When the column also sorts, room for the ⋯ is reserved on hover so it never covers the sort button. The menu offers Sort ascending / descending, Hide column (disabled when the column can't hide) and Pin to left / right / Unpin. Number columns (or `meta.cellAlignment` right) mirror the layout: ⋯ on the left, sort, then the title flush right. If the column can neither sort, hide nor pin, only the title renders. Hover the header (or Tab into it) to see the controls."}}},args:{title:"Name",initialSorting:!1,initialPinning:!1},argTypes:{title:{control:"text"},className:{control:"text"},column:{control:!1,description:"TanStack Column; built by the story harness"},initialSorting:{control:"radio",options:[!1,"asc","desc"],description:"Harness: initial sorting state of the column"},initialPinning:{control:"radio",options:[!1,"left","right"],description:"Harness: initial pinning side of the column"},columnSize:{control:{type:"number",min:40,step:8},description:"Harness: column width in px (default 240)"},columnOptions:{control:"object",description:"Harness: column definition flags (enableSorting, enableHiding, enablePinning, meta)"}},render:n=>t.jsx(J,{...n})},a={args:{title:"Name"}},s={args:{title:"Name",initialSorting:"asc"},play:async({canvasElement:n})=>{const r=R(n);await S(r.getByRole("button",{name:"Sort descending"})).not.toHaveClass("pf-table-header-slot-end-reveal")}},i={args:{title:"Created",initialSorting:"desc",columnOptions:{accessorKey:"createdAt",meta:{type:"date"}}}},l={args:{title:"Description",columnOptions:{accessorKey:"description",enableSorting:!1,enableHiding:!1,enablePinning:!1}}},c={args:{title:"Category",columnOptions:{accessorKey:"category.name",meta:{disableSorting:!0}}}},d={args:{title:"Name",columnOptions:{accessorKey:"name",enableHiding:!1,enablePinning:!1}}},m={args:{title:"Tenant",columnOptions:{accessorKey:"tenantId",meta:{type:"number"}}}},p={args:{title:"Tenant",initialSorting:"desc",columnOptions:{accessorKey:"tenantId",meta:{type:"number"}}}},g={args:{title:"Name",initialPinning:"left"}},u={args:{title:"Created by",columnOptions:{accessorKey:"createdBy",meta:{cellAlignment:"center"}}}},h={args:{title:"A very long column title that will not fit in the header cell",initialSorting:"asc"}},y={args:{title:"Cost",columnSize:96,columnOptions:{accessorKey:"tenantId"}},play:async({canvasElement:n})=>{const r=R(n);await S(r.getByTitle("Cost")).toHaveTextContent("Cost"),await S(r.getByRole("button",{name:"Sort ascending"})).toHaveClass("pf-table-header-slot-end-reveal"),await S(r.getByRole("button",{name:"Column actions for Cost"})).toBeInTheDocument()}},b={args:{title:"Qty",columnSize:96,columnOptions:{accessorKey:"tenantId",meta:{type:"number"}}}},f={args:{title:"Name",className:"pf-story-data-grid-table-header-hint"}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Name"
  }
}`,...a.parameters?.docs?.source},description:{story:"A regular text column: sort and ⋯ menu appear on hover; the title lines up with the cells.",...a.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Name",
    initialSorting: "asc"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    // Sorted: the sort button keeps its space (no zero-width collapse).
    await expect(canvas.getByRole("button", {
      name: "Sort descending"
    })).not.toHaveClass("pf-table-header-slot-end-reveal");
  }
}`,...s.parameters?.docs?.source},description:{story:'Sorted ascending: the ArrowUp sort button stays visible; "Sort ascending" is checked in the menu.',...s.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Created",
    initialSorting: "desc",
    columnOptions: {
      accessorKey: "createdAt",
      meta: {
        type: "date"
      }
    }
  }
}`,...i.parameters?.docs?.source},description:{story:"Sorted descending: ArrowDown stays visible; the next click clears sorting.",...i.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Description",
    columnOptions: {
      accessorKey: "description",
      enableSorting: false,
      enableHiding: false,
      enablePinning: false
    }
  }
}`,...l.parameters?.docs?.source},description:{story:"Can neither sort, hide nor pin: just the plain title, no controls.",...l.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Category",
    columnOptions: {
      accessorKey: "category.name",
      meta: {
        disableSorting: true
      }
    }
  }
}`,...c.parameters?.docs?.source},description:{story:"Non-sortable (`meta.disableSorting`): no sort button; the menu offers Hide and Pin only.",...c.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Name",
    columnOptions: {
      accessorKey: "name",
      enableHiding: false,
      enablePinning: false
    }
  }
}`,...d.parameters?.docs?.source},description:{story:"`enableHiding: false` (the app's name/description columns): no Hide option in the menu.",...d.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Tenant",
    columnOptions: {
      accessorKey: "tenantId",
      meta: {
        type: "number"
      }
    }
  }
}`,...m.parameters?.docs?.source},description:{story:"Number columns are right-aligned: ⋯ at the far left, then sort, then the title flush right.",...m.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Tenant",
    initialSorting: "desc",
    columnOptions: {
      accessorKey: "tenantId",
      meta: {
        type: "number"
      }
    }
  }
}`,...p.parameters?.docs?.source},description:{story:"Right-aligned and sorted: the sort arrow stays visible just left of the title.",...p.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Name",
    initialPinning: "left"
  }
}`,...g.parameters?.docs?.source},description:{story:'Pinned left: the menu shows a check on "Pin to left" and offers "Unpin".',...g.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Created by",
    columnOptions: {
      accessorKey: "createdBy",
      meta: {
        cellAlignment: "center"
      }
    }
  }
}`,...u.parameters?.docs?.source},description:{story:'`meta.cellAlignment: "center"` centres the title; the ⋯ menu stays at the right edge.',...u.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    title: "A very long column title that will not fit in the header cell",
    initialSorting: "asc"
  }
}`,...h.parameters?.docs?.source},description:{story:"Long titles truncate (full text in the tooltip); the ⋯ overlay covers the end on hover and never leaves the cell.",...h.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Cost",
    columnSize: 96,
    columnOptions: {
      accessorKey: "tenantId"
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    // The full title is also the tooltip, for when the column is too narrow.
    await expect(canvas.getByTitle("Cost")).toHaveTextContent("Cost");
    // Unsorted: the sort button takes no width until hover / focus.
    await expect(canvas.getByRole("button", {
      name: "Sort ascending"
    })).toHaveClass("pf-table-header-slot-end-reveal");
    await expect(canvas.getByRole("button", {
      name: "Column actions for Cost"
    })).toBeInTheDocument();
  }
}`,...y.parameters?.docs?.source},description:{story:`A short title in a narrow column (96px) stays fully visible: the sort and ⋯
controls take no space until the header is hovered (then the title may
shorten to make room for them).`,...y.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Qty",
    columnSize: 96,
    columnOptions: {
      accessorKey: "tenantId",
      meta: {
        type: "number"
      }
    }
  }
}`,...b.parameters?.docs?.source},description:{story:"Narrow right-aligned number column: the title stays flush right and fully visible.",...b.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Name",
    className: "pf-story-data-grid-table-header-hint"
  }
}`,...f.parameters?.docs?.source},description:{story:"Extra classes reach the header root.",...f.parameters?.docs?.description}}};const jt=["SortableAndHideable","SortedAscending","SortedDescending","StaticTitle","HideOnly","SortOnly","RightAlignedNumber","RightAlignedNumberSorted","PinnedLeft","CenterAligned","LongTitle","NarrowColumn","NarrowRightAlignedNumber","WithClassName"];export{u as CenterAligned,c as HideOnly,h as LongTitle,y as NarrowColumn,b as NarrowRightAlignedNumber,g as PinnedLeft,m as RightAlignedNumber,p as RightAlignedNumberSorted,d as SortOnly,a as SortableAndHideable,s as SortedAscending,i as SortedDescending,l as StaticTitle,f as WithClassName,jt as __namedExportsOrder,It as default};
