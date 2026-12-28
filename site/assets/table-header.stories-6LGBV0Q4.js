import{j as t,r as w}from"./iframe-DKlsR6XM.js";/* empty css                      */import{u as M}from"./index-BdRhqZQh.js";import{T as U,a as W,b as A,c as Z,d as Q,e as F}from"./table-w_Fum3co.js";import{c as H}from"./cn-a2cGjBH1.js";import{D as O}from"./table-header-BlpEiBYt.js";import{b as G,g as Y}from"./index-DRlY9EGU.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./dropdown-menu-DvpMUj95.js";import"./menu-CdIqiXyd.js";import"./numeric-defaults-Da8AK_45.js";/* empty css                            */import"./slot-Cb5GdWSl.js";import"./useRender-C5TRkSna.js";import"./useRenderElement-CLiMMVEF.js";import"./as-child-button--fCpuktF.js";import"./overlay-events-DEFZP970.js";import"./DirectionProvider-Db1sbSxO.js";import"./DirectionContext-DYvfZaQG.js";import"./MenuList-BWT8oO6v.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useTimeout-DPjM2lmj.js";import"./useOnMount-Blrq9ERs.js";import"./element-Dy7Qetp6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./constants-BPAOrX0T.js";import"./ReactStore-kZoI-mY9.js";import"./index-GGqXh_l6.js";import"./index-348cnJUU.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B8-hUmJo.js";import"./useIsoLayoutEffect-BnKAN8VM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./index-WpFMeDJC.js";import"./with-selector-ZDleHz2A.js";import"./FloatingRootStore-9Ka4LwmZ.js";import"./useOpenChangeComplete-COoYurnW.js";import"./useAnimationFrame-BrkQX-qO.js";import"./useTransitionStatus-Ccnanaop.js";import"./MenuSubmenuTrigger-BcBic9jN.js";import"./useControlled-UKjQJeGo.js";import"./useCompositeListItem-DwVNHKiE.js";import"./useBaseUiId-JUgFtSut.js";import"./ToolbarRootContext-BnikWYbh.js";import"./composite-DrRmP47D.js";import"./usePositioner-Cqb-8d5-.js";import"./useValueAsRef-C23J5UFp.js";import"./safePolygon-5ZjfpmVA.js";import"./useOpenInteractionType-eUM3wgI6.js";import"./useValueChanged-DMpA857U.js";import"./inertValue-bcI31tuJ.js";import"./CompositeList-D2FIdYmN.js";import"./useTriggerSwitchTransition-37RRZfNJ.js";import"./useAnchoredPopupScrollLock-CnQuglCw.js";import"./getHighlightReason-BYYhkdby.js";import"./store-DIkcYtr-.js";import"./useTypeahead-BI_nWCPb.js";import"./useButton-BoQA8JIE.js";import"./getPseudoElementBounds-DtBnlvKm.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-fz_mDsZy.js";import"./useCompositeItem-Drp6XWMl.js";import"./useTriggerFocusGuards-LG7Kyl9W.js";import"./useFocus--EDHH3Xx.js";import"./usePopupHandleStore-BgLJXJEX.js";import"./filter-C7_plDfw.js";import"./stringifyLocale-BMPUsiav.js";import"./Separator-DQ3I8h8e.js";import"./input-CgFrjK3l.js";import"./field-presentation-B-Fg28Bs.js";/* empty css                    */import"./use-group-length-ByiyuQWZ.js";import"./chevron-right-CCzBTHRx.js";import"./createLucideIcon-DBRTkUs4.js";import"./circle-CSYlKi54.js";import"./check-BIWe_Eha.js";import"./helpers-C3_m0RJX.js";import"./useTranslation-B_gB2kvX.js";import"./arrow-up-CPx1Djbo.js";import"./arrow-down-DwY2gNZg.js";import"./arrow-up-down-Cv-v5vH6.js";import"./eye-off-C_oIYG89.js";import"./panel-left-DZuGjiIo.js";import"./pin-off-zfkGlv0v.js";import"./ellipsis-qMyBhKQx.js";const{expect:S,within:R}=__STORYBOOK_MODULE_TEST__,q=[{id:"prod-1",name:"Oat barista blend",description:"Foamable oat drink for coffee bars",createdAt:"2026-02-03T10:15:00Z",updatedAt:"2026-03-01T08:00:00Z",createdBy:"Alex Storybook",tenantId:1,category:{id:"cat-1",name:"Beverages"}},{id:"prod-2",name:"Protein granola",description:"High protein clusters with pea crisps",createdAt:"2026-01-20T14:45:00Z",updatedAt:"2026-02-11T16:30:00Z",createdBy:"Alex Storybook",tenantId:1,category:{id:"cat-2",name:"Cereals"}}];function J({columnOptions:n,initialSorting:r=!1,initialPinning:v=!1,columnSize:P=240,title:C,...K}){const o=n?.accessorKey??"name",D=[{accessorKey:o,id:o,header:C,size:P,enableSorting:n?.enableSorting,enableHiding:n?.enableHiding,enablePinning:n?.enablePinning,meta:n?.meta}],[I,j]=w.useState(r?[{id:o,desc:r==="desc"}]:[]),[k,B]=w.useState({}),[E,z]=w.useState(v?{[v]:[o]}:{}),x=M({data:q,columns:D,state:{sorting:I,columnVisibility:k,columnPinning:E},onSortingChange:j,onColumnVisibilityChange:B,onColumnPinningChange:z,getCoreRowModel:Y(),getSortedRowModel:G()}),e=x.getColumn(o);if(!e)return null;const N=e.getSize(),_=e.columnDef.meta?.cellAlignment==="right"||!e.columnDef.meta?.cellAlignment&&e.columnDef.meta?.type==="number",V=e.columnDef.meta?.cellAlignment==="center",L=H("pf-story-data-grid-table-header-cell",_?"pf-story-align-end":V?"pf-story-align-center":"pf-story-align-start");return t.jsxs("div",{className:"pf-story-data-grid-table-header-preview",children:[t.jsxs(U,{className:"pf-story-fixed-table",style:{width:N},containerClassName:"pf-story-data-grid-table-header-table-frame",children:[t.jsx(W,{className:"pf-story-data-grid-table-header-header-surface",children:t.jsx(A,{className:"pf-story-data-grid-table-header-header-row",children:t.jsx(Z,{className:"pf-story-data-grid-table-header-header-cell",style:{width:N},children:e.getIsVisible()?t.jsx(O,{...K,column:e,title:C}):t.jsx("button",{type:"button",className:"pf-story-data-grid-table-header-header-help",onClick:()=>e.toggleVisibility(!0),children:"Column hidden. Click to show it again."})})})}),e.getIsVisible()&&t.jsx(Q,{children:x.getRowModel().rows.map(T=>t.jsx(A,{children:t.jsx(F,{className:H("pf-story-data-grid-table-header-body-cell",L),children:String(T.getValue(o)??"")})},T.id))})]}),t.jsxs("p",{className:"pf-story-data-grid-table-header-help",children:["Sorting: ",e.getIsSorted()||"none"," · Pinned:"," ",e.getIsPinned()||"no"]})]})}const Kt={title:"Components/Data Display/Data Grid/Internals/DataTableColumnHeader",id:"design-system-data-table-datatablecolumnheader",component:O,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/table-header.tsx`. Source: `src/design-system/components/data-table/components/table-header.tsx`. The title is plain text aligned with the cell values below it (the th provides the padding); clicking it does nothing. **At rest the title gets the whole cell width** and only truncates (with the full text as a tooltip) when the column itself is too narrow. A small sort button sits right next to the title: while the column is unsorted it takes no space until the header is hovered or focused (it may then shorten a long title); while sorted it is always shown. It cycles unsorted → ascending → descending → unsorted. The ⋯ menu is an overlay at the far edge of the cell (inside the padding, clear of the resize handle) that fades in on hover / focus and stays while open; it takes no space and its header-coloured background covers the end of a long title. When the column also sorts, room for the ⋯ is reserved on hover so it never covers the sort button. The menu offers Sort ascending / descending, Hide column (disabled when the column can't hide) and Pin to left / right / Unpin. Number columns (or `meta.cellAlignment` right) mirror the layout: ⋯ on the left, sort, then the title flush right. If the column can neither sort, hide nor pin, only the title renders. Hover the header (or Tab into it) to see the controls."}}},args:{title:"Name",initialSorting:!1,initialPinning:!1},argTypes:{title:{control:"text"},className:{control:"text"},column:{control:!1,description:"TanStack Column; built by the story harness"},initialSorting:{control:"radio",options:[!1,"asc","desc"],description:"Harness: initial sorting state of the column"},initialPinning:{control:"radio",options:[!1,"left","right"],description:"Harness: initial pinning side of the column"},columnSize:{control:{type:"number",min:40,step:8},description:"Harness: column width in px (default 240)"},columnOptions:{control:"object",description:"Harness: column definition flags (enableSorting, enableHiding, enablePinning, meta)"}},render:n=>t.jsx(J,{...n})},a={args:{title:"Name"}},s={args:{title:"Name",initialSorting:"asc"},play:async({canvasElement:n})=>{const r=R(n);await S(r.getByRole("button",{name:"Sort descending"})).not.toHaveClass("pf-table-header-slot-end-reveal")}},i={args:{title:"Created",initialSorting:"desc",columnOptions:{accessorKey:"createdAt",meta:{type:"date"}}}},l={args:{title:"Description",columnOptions:{accessorKey:"description",enableSorting:!1,enableHiding:!1,enablePinning:!1}}},c={args:{title:"Category",columnOptions:{accessorKey:"category.name",meta:{disableSorting:!0}}}},d={args:{title:"Name",columnOptions:{accessorKey:"name",enableHiding:!1,enablePinning:!1}}},m={args:{title:"Tenant",columnOptions:{accessorKey:"tenantId",meta:{type:"number"}}}},p={args:{title:"Tenant",initialSorting:"desc",columnOptions:{accessorKey:"tenantId",meta:{type:"number"}}}},g={args:{title:"Name",initialPinning:"left"}},u={args:{title:"Created by",columnOptions:{accessorKey:"createdBy",meta:{cellAlignment:"center"}}}},h={args:{title:"A very long column title that will not fit in the header cell",initialSorting:"asc"}},y={args:{title:"Cost",columnSize:96,columnOptions:{accessorKey:"tenantId"}},play:async({canvasElement:n})=>{const r=R(n);await S(r.getByTitle("Cost")).toHaveTextContent("Cost"),await S(r.getByRole("button",{name:"Sort ascending"})).toHaveClass("pf-table-header-slot-end-reveal"),await S(r.getByRole("button",{name:"Column actions for Cost"})).toBeInTheDocument()}},b={args:{title:"Qty",columnSize:96,columnOptions:{accessorKey:"tenantId",meta:{type:"number"}}}},f={args:{title:"Name",className:"pf-story-data-grid-table-header-hint"}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source},description:{story:"Extra classes reach the header root.",...f.parameters?.docs?.description}}};const Dt=["SortableAndHideable","SortedAscending","SortedDescending","StaticTitle","HideOnly","SortOnly","RightAlignedNumber","RightAlignedNumberSorted","PinnedLeft","CenterAligned","LongTitle","NarrowColumn","NarrowRightAlignedNumber","WithClassName"];export{u as CenterAligned,c as HideOnly,h as LongTitle,y as NarrowColumn,b as NarrowRightAlignedNumber,g as PinnedLeft,m as RightAlignedNumber,p as RightAlignedNumberSorted,d as SortOnly,a as SortableAndHideable,s as SortedAscending,i as SortedDescending,l as StaticTitle,f as WithClassName,Dt as __namedExportsOrder,Kt as default};
