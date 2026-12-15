import{j as e,i as a}from"./iframe-BsAl6Sa_.js";/* empty css                      */import{B as n}from"./button-DJ6wEnKt.js";import{S as i}from"./search-field-BQD3virn.js";import{R as l}from"./reset-filters-button-Fg9Q1nJj.js";import{T as p}from"./table-legend-BbuxxPZC.js";import{P as c}from"./plus-BfjQh1lV.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-s0FdWE8w.js";import"./useRender-LQO7Jkv8.js";import"./useRenderElement-gHkvd7fG.js";import"./Indicator-Vj8jR3jh.js";import"./cn-a2cGjBH1.js";import"./Button-BzUGCNZ4.js";import"./useButton-x1zgUIn0.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-M-4Wpauv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-0Cnn71lR.js";import"./createLucideIcon-EFLhlGgX.js";import"./input-CWKxru3V.js";import"./field-presentation-B2VHsrG3.js";/* empty css                    */import"./index.module-B7IxpmgF.js";import"./useTranslation-C4sXb2kR.js";import"./search-C9T-S8DA.js";import"./x-BX3e9e0i.js";const{fn:o}=__STORYBOOK_MODULE_TEST__,M={title:"Components/Data Display/Data Grid/Internals/TableLegend",id:"design-system-data-table-tablelegend",component:p,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/table-legend.tsx`. Its source is `src/design-system/components/data-table/components/table-legend.tsx`; the usage notes below describe the original. Structural passthrough (`<>{children}</>`) that TableCore uses as the toolbar slot for its children; it renders no markup of its own. Used by 1 file, src/components/proxy-reusables/table/table-core.tsx, where every module's `<Module>TableChildren` toolbar lands. Source: src/components/proxy-reusables/table/components/table-legend.tsx."}}},argTypes:{children:{control:!1}}},t={args:{children:e.jsxs("div",{className:"pf-story-data-grid-table-legend-toolbar",children:[e.jsxs("div",{className:"pf-story-toolbar",children:[e.jsx(i,{initialValue:"",onSearch:o()}),e.jsx(l,{onReset:o()})]}),e.jsxs(n,{variant:"outline",size:"sm",className:"pf-story-data-grid-table-legend-summary",children:[e.jsx(c,{}),a.t("formula:productsTable.createButton")]})]})}},r={args:{children:"Toolbar content goes here"}},s={args:{}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
