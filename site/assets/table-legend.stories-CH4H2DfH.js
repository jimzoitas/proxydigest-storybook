import{j as e,i as a}from"./iframe-C0FoCR23.js";/* empty css                      */import{B as n}from"./button-CpRHoWvN.js";import{S as i}from"./search-field-pkL5SjQv.js";import{R as l}from"./reset-filters-button-Bv6lUlm2.js";import{T as p}from"./table-legend-D4T-5aoO.js";import{P as c}from"./plus-DLVmCXkZ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-qEagNQNu.js";import"./useRender-CHekLByJ.js";import"./useRenderElement-LdMBvxG8.js";import"./Indicator-BXLSYbXG.js";import"./cn-a2cGjBH1.js";import"./Button-CB3pVdVx.js";import"./useButton-B8ldOkwA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-9Cz8U2Jd.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-B7E07ZtJ.js";import"./createLucideIcon-BP6UKf71.js";import"./input-OXizZoBD.js";import"./field-presentation-DU98w2y4.js";/* empty css                    */import"./index.module-gaGDLu-S.js";import"./useTranslation-C0DSir4d.js";import"./search-DxCY78fT.js";import"./x-CZxCILb6.js";const{fn:o}=__STORYBOOK_MODULE_TEST__,M={title:"Components/Data Display/Data Grid/Internals/TableLegend",id:"design-system-data-table-tablelegend",component:p,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/table-legend.tsx`. Its source is `src/design-system/components/data-table/components/table-legend.tsx`; the usage notes below describe the original. Structural passthrough (`<>{children}</>`) that TableCore uses as the toolbar slot for its children; it renders no markup of its own. Used by 1 file, src/components/proxy-reusables/table/table-core.tsx, where every module's `<Module>TableChildren` toolbar lands. Source: src/components/proxy-reusables/table/components/table-legend.tsx."}}},argTypes:{children:{control:!1}}},t={args:{children:e.jsxs("div",{className:"pf-story-data-grid-table-legend-toolbar",children:[e.jsxs("div",{className:"pf-story-toolbar",children:[e.jsx(i,{initialValue:"",onSearch:o()}),e.jsx(l,{onReset:o()})]}),e.jsxs(n,{variant:"outline",size:"sm",className:"pf-story-data-grid-table-legend-summary",children:[e.jsx(c,{}),a.t("formula:productsTable.createButton")]})]})}},r={args:{children:"Toolbar content goes here"}},s={args:{}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
