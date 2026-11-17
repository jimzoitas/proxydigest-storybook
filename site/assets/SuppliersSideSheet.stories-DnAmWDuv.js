import i from"./SuppliersSideSheet-COuGz-hW.js";import{p as a,d as l,o as n,s as d}from"./suppliersStoryFixtures-UruixIZZ.js";import"./iframe-BUYvqojb.js";import"./preload-helper-PPVm8Dsz.js";import"./side-sheet-BXLb5tFq.js";import"./sheet-BjvXOhzX.js";import"./overlay-dialog-DlAH9sob.js";import"./button-E1P9U0l7.js";import"./Indicator-s8N6TCvb.js";import"./loader-circle-DGnXu8Am.js";import"./tooltip-core-B1CGP6kB.js";import"./panel-left-BBhoObVs.js";import"./external-link-CEcPZesi.js";import"./DetailHeader-COyf2QUZ.js";import"./SuppliersDetailView-1mGyXdZ8.js";import"./DetailSection-DyRQUMw_.js";import"./KeyValueList-D1rw8d4m.js";import"./collapsible-DzpN9VOt.js";import"./useCollapsiblePanel-DgktAVh1.js";import"./dot-B9vjD9ul.js";import"./separator-Dwk_2pS2.js";import"./Separator-QYl7fCgp.js";import"./parseDisplayValue-CAPt74gl.js";import"./apiUrl-BfsqMGkV.js";const o=s=>({suppliers:{isSuppliersSideSheetOpen:!0,selectedSupplier:s}}),A={title:"Product examples/Suppliers/SuppliersSideSheet",id:"modules-suppliers-supplierssidesheet",component:i,tags:["autodocs"],parameters:{layout:"fullscreen",route:"/suppliers",docs:{description:{component:"Read-only supplier detail `SideSheet` (p-0, max 800px, no footer), portalled to `#portal-root`. Its header is a `DetailHeader` with the supplier name and the formatted supplier type; the body is `SuppliersDetailView`. It renders only while `suppliers.isSuppliersSideSheetOpen` is true and a `selectedSupplier` is set, which a row click in the suppliers table does; closing clears both. Lazy-mounted by 1 file, `src/GlobalUI.tsx`, after the first open. Source: `src/modules/Suppliers/SuppliersForm/SuppliersSideSheet.tsx`."}}}},e={parameters:{store:{preloadedState:o(a)}}},r={parameters:{store:{preloadedState:o(l)}}},t={parameters:{store:{preloadedState:o(n)}}},p={parameters:{store:{preloadedState:o(d)}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: openWith(proteinSupplier)
    }
  }
}`,...e.parameters?.docs?.source},description:{story:"Opened from a row of the `/suppliers` table: name and type in the header, all three sections below.",...e.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: openWith(distributorSupplier)
    }
  }
}`,...r.parameters?.docs?.source},description:{story:'A multi-valued `supplierType` (`["Distributor", "Importer"]`) is joined in the header subtitle.',...r.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: openWith(oatSupplier)
    }
  }
}`,...t.parameters?.docs?.source},description:{story:"No description on file: the body starts with the muted footnote.",...t.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: openWith(sparseSupplier)
    }
  }
}`,...p.parameters?.docs?.source},description:{story:"No supplier type: the header shows the name only, and the body has just the Country row.",...p.parameters?.docs?.description}}};const C=["OpenedFromSuppliersTable","MultipleSupplierTypes","WithoutDescription","WithoutSupplierType"];export{r as MultipleSupplierTypes,e as OpenedFromSuppliersTable,t as WithoutDescription,p as WithoutSupplierType,C as __namedExportsOrder,A as default};
