import{j as e,i as a}from"./iframe-CWT8Fsp-.js";/* empty css                      */import{B as n}from"./button-D3ngEmW2.js";import{S as i}from"./search-field-MGnlquSy.js";import{R as l}from"./reset-filters-button-BRw_CvWA.js";import{T as p}from"./table-legend-Dx4jXrRf.js";import{P as c}from"./plus-BI4D16u5.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BEEJjsKr.js";import"./useRender-DtjCEldY.js";import"./useRenderElement-C-4xE0Tj.js";import"./Indicator-QENL9Nbm.js";import"./cn-a2cGjBH1.js";import"./Button-Br5MRwqy.js";import"./useButton-GmnsL-s4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-VsLsfPk5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BiXCc7YT.js";import"./createLucideIcon-C4HzpD4h.js";import"./input-BhAaqIPs.js";import"./field-presentation-DcgQTtcA.js";/* empty css                    */import"./index.module-bPqQb8CT.js";import"./useTranslation-CnIGzZmF.js";import"./search-DYdXk0cQ.js";import"./x-DAm-tIxv.js";const{fn:o}=__STORYBOOK_MODULE_TEST__,M={title:"Components/Data Display/Data Grid/Internals/TableLegend",id:"design-system-data-table-tablelegend",component:p,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/table-legend.tsx`. Its source is `src/design-system/components/data-table/components/table-legend.tsx`; the usage notes below describe the original. Structural passthrough (`<>{children}</>`) that TableCore uses as the toolbar slot for its children; it renders no markup of its own. Used by 1 file, src/components/proxy-reusables/table/table-core.tsx, where every module's `<Module>TableChildren` toolbar lands. Source: src/components/proxy-reusables/table/components/table-legend.tsx."}}},argTypes:{children:{control:!1}}},t={args:{children:e.jsxs("div",{className:"pf-story-data-grid-table-legend-toolbar",children:[e.jsxs("div",{className:"pf-story-toolbar",children:[e.jsx(i,{initialValue:"",onSearch:o()}),e.jsx(l,{onReset:o()})]}),e.jsxs(n,{variant:"outline",size:"sm",className:"pf-story-data-grid-table-legend-summary",children:[e.jsx(c,{}),a.t("formula:productsTable.createButton")]})]})}},r={args:{children:"Toolbar content goes here"}},s={args:{}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    children: <div className="pf-story-data-grid-table-legend-toolbar">
        <div className="pf-story-toolbar">
          <SearchInput initialValue="" onSearch={fn()} />
          <ResetFiltersButton onReset={fn()} />
        </div>
        <Button variant="outline" size="sm" className="pf-story-data-grid-table-legend-summary">
          <Plus />
          {i18n.t("formula:productsTable.createButton")}
        </Button>
      </div>
  }
}`,...t.parameters?.docs?.source},description:{story:"The toolbar row a list module passes as TableCore children: search, reset and a create button.",...t.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Toolbar content goes here"
  }
}`,...r.parameters?.docs?.source},description:{story:"Any node passes straight through.",...r.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...s.parameters?.docs?.source},description:{story:"Without children it renders nothing.",...s.parameters?.docs?.description}}};const U=["AsToolbarSlot","WithPlainText","Empty"];export{t as AsToolbarSlot,s as Empty,r as WithPlainText,U as __namedExportsOrder,M as default};
