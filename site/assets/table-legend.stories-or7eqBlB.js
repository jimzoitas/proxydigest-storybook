import{j as e,i as a}from"./iframe-DS38tlwA.js";/* empty css                      */import{B as n}from"./button-C78Rqnnj.js";import{S as i}from"./search-field-DBrHTp8U.js";import{R as l}from"./reset-filters-button-BouLM8SE.js";import{T as p}from"./table-legend-C5NcOtCL.js";import{P as c}from"./plus-DJE7y1po.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-GiT_7ipc.js";import"./useRender-CqMLDYTE.js";import"./useRenderElement-DhT0WgEh.js";import"./Indicator-BdA9YJG4.js";import"./cn-a2cGjBH1.js";import"./Button-Dl31Z0Ob.js";import"./useButton-92HJYP5o.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D3-usqtk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Cn1P_sLs.js";import"./createLucideIcon-B5f6it8c.js";import"./input-N-rqrL_F.js";import"./field-presentation-BMJhbCsc.js";/* empty css                    */import"./index.module-BdKrQ5cK.js";import"./useTranslation-DZXuPg8t.js";import"./search-BDJrS-oB.js";import"./x-DomQn2ce.js";const{fn:o}=__STORYBOOK_MODULE_TEST__,M={title:"Components/Data Display/Data Grid/Internals/TableLegend",id:"design-system-data-table-tablelegend",component:p,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/table-legend.tsx`. Its source is `src/design-system/components/data-table/components/table-legend.tsx`; the usage notes below describe the original. Structural passthrough (`<>{children}</>`) that TableCore uses as the toolbar slot for its children; it renders no markup of its own. Used by 1 file, src/components/proxy-reusables/table/table-core.tsx, where every module's `<Module>TableChildren` toolbar lands. Source: src/components/proxy-reusables/table/components/table-legend.tsx."}}},argTypes:{children:{control:!1}}},t={args:{children:e.jsxs("div",{className:"pf-story-data-grid-table-legend-toolbar",children:[e.jsxs("div",{className:"pf-story-toolbar",children:[e.jsx(i,{initialValue:"",onSearch:o()}),e.jsx(l,{onReset:o()})]}),e.jsxs(n,{variant:"outline",size:"sm",className:"pf-story-data-grid-table-legend-summary",children:[e.jsx(c,{}),a.t("formula:productsTable.createButton")]})]})}},r={args:{children:"Toolbar content goes here"}},s={args:{}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
