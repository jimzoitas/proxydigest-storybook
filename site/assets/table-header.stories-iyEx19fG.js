import{j as t,r as w}from"./iframe-DPaEzrMo.js";/* empty css                      */import{u as M}from"./index-CpgfCrIY.js";import{T as U,a as W,b as A,c as Z,d as Q,e as F}from"./table-qRaAIYfy.js";import{c as H}from"./cn-a2cGjBH1.js";import{D as O}from"./table-header-Bx_GuEDy.js";import{b as G,g as Y}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./dropdown-menu-BPkYnPL7.js";import"./menu-DAOAv_rg.js";import"./numeric-defaults-Cin2B-GS.js";/* empty css                            */import"./slot-CfHifDKF.js";import"./useRender-BKBvUHTq.js";import"./useRenderElement-CzBTMrVL.js";import"./as-child-button-CBGsZRqN.js";import"./overlay-events-Dl5uW7p6.js";import"./DirectionProvider-ChgJYg2R.js";import"./DirectionContext-BKURTUlF.js";import"./MenuList-BIDJilG-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useTimeout-8HAifabT.js";import"./useOnMount-DD-hxsCY.js";import"./owner-CvMgaIeV.js";import"./ReactStore-oKRsxdVM.js";import"./index-CL9PZhoh.js";import"./index-DsHS2ARA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D0OCKYtD.js";import"./useIsoLayoutEffect-rhUGIzHj.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./index-qmJ0LJS4.js";import"./with-selector-BxC2Qqwv.js";import"./FloatingRootStore-CCrGa3Ey.js";import"./useOpenChangeComplete-CMFvBmYv.js";import"./useAnimationFrame-DW6jE8Sh.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CEjBXVWN.js";import"./MenuSubmenuTrigger-DdpQgLfi.js";import"./useControlled-Br8Ghq1M.js";import"./useCompositeListItem-DLuNV0gu.js";import"./useBaseUiId-B_fGnev6.js";import"./ToolbarRootContext-CZ0ConEe.js";import"./composite-DrRmP47D.js";import"./usePositioner-DWWCUSqB.js";import"./useValueAsRef-Bwbc20dV.js";import"./safePolygon-CPaApdWu.js";import"./useOpenInteractionType-Dx9BWY_Q.js";import"./useValueChanged-D8Fa4_kB.js";import"./inertValue-BrA86y3Z.js";import"./CompositeList-DZtzXdXC.js";import"./useTriggerSwitchTransition-B9SHfNSf.js";import"./useAnchoredPopupScrollLock-B5SqZsGx.js";import"./getHighlightReason-DgWh23US.js";import"./store-C5vfKCrK.js";import"./useTypeahead-vdo8CaHd.js";import"./useButton-BcysyLJh.js";import"./getPseudoElementBounds-4jOsKpT0.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-BW0OLjIH.js";import"./useCompositeItem-CDlLX6da.js";import"./useTriggerFocusGuards-kcY9JsI0.js";import"./useFocus-UTj37vlb.js";import"./usePopupHandleStore-BoNc2IqS.js";import"./filter-polOzQAo.js";import"./stringifyLocale-BMPUsiav.js";import"./Separator-BTdG9IyV.js";import"./input-DO6FJsiP.js";import"./field-presentation-p1BXopAB.js";/* empty css                    */import"./use-group-length-CKlCdi1s.js";import"./chevron-right-Dx1VAsde.js";import"./createLucideIcon-BUKqAUcn.js";import"./circle-DgyzZFGA.js";import"./check-DYVDknI5.js";import"./helpers-BWVOWFMn.js";import"./useTranslation-CeB10Srb.js";import"./arrow-up-CRxp7HKS.js";import"./arrow-down-Bb7qGsW_.js";import"./arrow-up-down-CCYOfv4S.js";import"./eye-off-DIsa4RVi.js";import"./panel-left-DzrS3JRP.js";import"./panel-right-B980-Csy.js";import"./pin-off-DreleqxH.js";import"./ellipsis-CQPF6zKq.js";const{expect:S,within:R}=__STORYBOOK_MODULE_TEST__,q=[{id:"prod-1",name:"Oat barista blend",description:"Foamable oat drink for coffee bars",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1,category:{id:"cat-1",name:"Beverages"}},{id:"prod-2",name:"Protein granola",description:"High protein clusters with pea crisps",createdAt:"2026-01-20T14:45:00Z",updatedAt:"2026-02-11T16:30:00Z",createdBy:"Alex Storybook",tenantId:1,category:{id:"cat-2",name:"Cereals"}}];function J({columnOptions:n,initialSorting:r=!1,initialPinning:v=!1,columnSize:P=240,title:C,...K}){const o=n?.accessorKey??"name",D=[{accessorKey:o,id:o,header:C,size:P,enableSorting:n?.enableSorting,enableHiding:n?.enableHiding,enablePinning:n?.enablePinning,meta:n?.meta}],[I,j]=w.useState(r?[{id:o,desc:r==="desc"}]:[]),[k,B]=w.useState({}),[E,z]=w.useState(v?{[v]:[o]}:{}),x=M({data:q,columns:D,state:{sorting:I,columnVisibility:k,columnPinning:E},onSortingChange:j,onColumnVisibilityChange:B,onColumnPinningChange:z,getCoreRowModel:Y(),getSortedRowModel:G()}),e=x.getColumn(o);if(!e)return null;const N=e.getSize(),_=e.columnDef.meta?.cellAlignment==="right"||!e.columnDef.meta?.cellAlignment&&e.columnDef.meta?.type==="number",V=e.columnDef.meta?.cellAlignment==="center",L=H("pf-story-data-grid-table-header-cell",_?"pf-story-align-end":V?"pf-story-align-center":"pf-story-align-start");return t.jsxs("div",{className:"pf-story-data-grid-table-header-preview",children:[t.jsxs(U,{className:"pf-story-fixed-table",style:{width:N},containerClassName:"pf-story-data-grid-table-header-table-frame",children:[t.jsx(W,{className:"pf-story-data-grid-table-header-header-surface",children:t.jsx(A,{className:"pf-story-data-grid-table-header-header-row",children:t.jsx(Z,{className:"pf-story-data-grid-table-header-header-cell",style:{width:N},children:e.getIsVisible()?t.jsx(O,{...K,column:e,title:C}):t.jsx("button",{type:"button",className:"pf-story-data-grid-table-header-header-help",onClick:()=>e.toggleVisibility(!0),children:"Column hidden. Click to show it again."})})})}),e.getIsVisible()&&t.jsx(Q,{children:x.getRowModel().rows.map(T=>t.jsx(A,{children:t.jsx(F,{className:H("pf-story-data-grid-table-header-body-cell",L),children:String(T.getValue(o)??"")})},T.id))})]}),t.jsxs("p",{className:"pf-story-data-grid-table-header-help",children:["Sorting: ",e.getIsSorted()||"none"," · Pinned:"," ",e.getIsPinned()||"no"]})]})}const It={title:"Components/Data Display/Data Grid/Internals/DataTableColumnHeader",id:"design-system-data-table-datatablecolumnheader",component:O,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/table-header.tsx`. Source: `src/design-system/components/data-table/components/table-header.tsx`. The title is plain text aligned with the cell values below it (the th provides the padding); clicking it does nothing. **At rest the title gets the whole cell width** and only truncates (with the full text as a tooltip) when the column itself is too narrow. A small sort button sits right next to the title: while the column is unsorted it takes no space until the header is hovered or focused (it may then shorten a long title); while sorted it is always shown. It cycles unsorted → ascending → descending → unsorted. The ⋯ menu is an overlay at the far edge of the cell (inside the padding, clear of the resize handle) that fades in on hover / focus and stays while open; it takes no space and its header-coloured background covers the end of a long title. When the column also sorts, room for the ⋯ is reserved on hover so it never covers the sort button. The menu offers Sort ascending / descending, Hide column (disabled when the column can't hide) and Pin to left / right / Unpin. Number columns (or `meta.cellAlignment` right) mirror the layout: ⋯ on the left, sort, then the title flush right. If the column can neither sort, hide nor pin, only the title renders. Hover the header (or Tab into it) to see the controls."}}},args:{title:"Name",initialSorting:!1,initialPinning:!1},argTypes:{title:{control:"text"},className:{control:"text"},column:{control:!1,description:"TanStack Column; built by the story harness"},initialSorting:{control:"radio",options:[!1,"asc","desc"],description:"Harness: initial sorting state of the column"},initialPinning:{control:"radio",options:[!1,"left","right"],description:"Harness: initial pinning side of the column"},columnSize:{control:{type:"number",min:40,step:8},description:"Harness: column width in px (default 240)"},columnOptions:{control:"object",description:"Harness: column definition flags (enableSorting, enableHiding, enablePinning, meta)"}},render:n=>t.jsx(J,{...n})},a={args:{title:"Name"}},s={args:{title:"Name",initialSorting:"asc"},play:async({canvasElement:n})=>{const r=R(n);await S(r.getByRole("button",{name:"Sort descending"})).not.toHaveClass("pf-table-header-slot-end-reveal")}},i={args:{title:"Created",initialSorting:"desc",columnOptions:{accessorKey:"createdAt",meta:{type:"date"}}}},l={args:{title:"Description",columnOptions:{accessorKey:"description",enableSorting:!1,enableHiding:!1,enablePinning:!1}}},c={args:{title:"Category",columnOptions:{accessorKey:"category.name",meta:{disableSorting:!0}}}},d={args:{title:"Name",columnOptions:{accessorKey:"name",enableHiding:!1,enablePinning:!1}}},m={args:{title:"Tenant",columnOptions:{accessorKey:"tenantId",meta:{type:"number"}}}},p={args:{title:"Tenant",initialSorting:"desc",columnOptions:{accessorKey:"tenantId",meta:{type:"number"}}}},g={args:{title:"Name",initialPinning:"left"}},u={args:{title:"Created by",columnOptions:{accessorKey:"createdBy",meta:{cellAlignment:"center"}}}},h={args:{title:"A very long column title that will not fit in the header cell",initialSorting:"asc"}},y={args:{title:"Cost",columnSize:96,columnOptions:{accessorKey:"tenantId"}},play:async({canvasElement:n})=>{const r=R(n);await S(r.getByTitle("Cost")).toHaveTextContent("Cost"),await S(r.getByRole("button",{name:"Sort ascending"})).toHaveClass("pf-table-header-slot-end-reveal"),await S(r.getByRole("button",{name:"Column actions for Cost"})).toBeInTheDocument()}},b={args:{title:"Qty",columnSize:96,columnOptions:{accessorKey:"tenantId",meta:{type:"number"}}}},f={args:{title:"Name",className:"pf-story-data-grid-table-header-hint"}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
