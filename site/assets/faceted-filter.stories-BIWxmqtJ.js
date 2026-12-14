import{j as i,i as e,r as C}from"./iframe-LJEozY43.js";import{P as F}from"./constants-_pE4wszD.js";import{v as T}from"./index-BQtWxsvZ.js";import{d as O,c as U}from"./faceted-filter-CqSXJSYr.js";import{G as w}from"./globe-DoZcSYEY.js";import{B as M}from"./building-2-B_pC8zrj.js";import{c as _}from"./createLucideIcon-YTYhaGKu.js";import{L as k}from"./leaf-Bc4iAqpt.js";import"./preload-helper-PPVm8Dsz.js";import"./badge-ChMgzxEO.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./cn-a2cGjBH1.js";import"./x-fH1mAwnh.js";import"./button-puBKs0UR.js";import"./slot-wbB2Fa1C.js";import"./useRender-Df0Jv_VL.js";import"./useRenderElement-Co2KwXVL.js";import"./Indicator-pmvZgHL7.js";import"./Button-DUpvFOrb.js";import"./useButton-CASrFK9P.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-E7CHOYlp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DRQQvWzG.js";import"./checkbox-CmV-k-Za.js";import"./minus-CGnDmXtV.js";import"./check-BCI_0C7X.js";import"./CheckboxIndicator-lH9Cr4Sc.js";import"./useControlled-BeHzGl-Y.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useBaseUiId-qNGQFyYy.js";import"./reason-parts-Dk1OIPUT.js";import"./useSetFieldFocused-DSeYtrHq.js";import"./FieldItemContext-D_0XZVEj.js";import"./useAriaLabelledBy-BLGRQzZQ.js";import"./useValueChanged-lZxdCE1y.js";import"./useOpenChangeComplete-DlzS8jFy.js";import"./index-BupiwI5b.js";import"./index-fxMz_jEA.js";import"./useAnimationFrame-D5ZUIULg.js";import"./useOnMount-CY5gKTBz.js";import"./useTransitionStatus-BMdrFcf-.js";import"./dialog-HNVNOdYo.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-tfuqfaXs.js";import"./overlay-events-BLnaEGpK.js";import"./as-child-button-DB3YRV8r.js";import"./AlertDialogTrigger-DFLLWLYd.js";import"./DialogTrigger-Bg_HJe6e.js";import"./useOpenInteractionType-CwqusuH2.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-BOe9QgIO.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-3xhFi5CP.js";import"./index-gPJEHsQv.js";import"./with-selector-BLsMEFPa.js";import"./useValueAsRef-BfEoZfqo.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BKPbHniG.js";import"./store-D4tEbWxG.js";import"./composite-DrRmP47D.js";import"./inertValue-D4kbsgRb.js";import"./usePopupHandleStore-Ck5eYjaX.js";import"./DialogRoot-DpwJn3pZ.js";import"./command-parts-BzV7PScc.js";/* empty css                    */import"./field-presentation-wN1Z-j6k.js";import"./Input-KDcHAb-Z.js";import"./search-CXZTUSxO.js";import"./popover-DLCpEM-C.js";import"./overlay-anchored-CJll62vk.js";import"./numeric-defaults-Cin2B-GS.js";import"./TooltipProvider-D3N6-BU3.js";import"./safePolygon-BjOBlo91.js";import"./useFocus-DwbRY6r8.js";import"./FloatingPortalLite-BfO1Yfct.js";import"./usePositioner-Cs4eD9X2.js";import"./DirectionContext-B4w9uAJA.js";import"./PopoverPopup-pd89Q3iM.js";import"./useTriggerFocusGuards-BnxiOM9C.js";import"./useTriggerSwitchTransition-qgHJowol.js";import"./useAnchoredPopupScrollLock-DUC30x_k.js";import"./ToolbarRootContext-ZcDY0DQ-.js";import"./PreviewCardPopup-C8zkM7aW.js";import"./use-group-length-Dd1_3Dtl.js";import"./separator-DLTfY2lR.js";import"./Separator-D-_1kELI.js";import"./accordion-DE69I4ca.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-DmtYfYdf.js";import"./CompositeList-BzYF7_Fy.js";import"./useCompositeListItem-BQsQZKRZ.js";import"./useCollapsiblePanel-0TDYQml7.js";import"./active-filters-BgTgMa4f.js";import"./chevron-down-CxTyIHzq.js";import"./useTranslation-BmCmvF1T.js";import"./circle-x-DBJbiSiA.js";import"./circle-plus-agHTeCtL.js";const L=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],G=_("user",L),{fn:N}=__STORYBOOK_MODULE_TEST__;function b(t){const[f,v]=C.useState(t.selected);if(C.useEffect(()=>{v(t.selected)},[t.selected]),t.multiple){const y=Array.isArray(f)?f:[],I=x=>{v(x),t.onChange(x)};return i.jsx(O,{...t,selected:y,onChange:I})}const E=Array.isArray(f)?null:f,j=y=>{v(y),t.onChange(y)};return i.jsx(O,{...t,selected:E,onChange:j})}const h=[{label:e.t("ingredients:filters.ingredientUniverse.options.organization"),value:T},{label:e.t("ingredients:filters.ingredientUniverse.options.global"),value:F}],D=[{label:e.t("ingredients:filters.branded.options.yes"),value:"true"},{label:e.t("ingredients:filters.branded.options.no"),value:"false"}],q=[{label:e.t("equipment:filters.createdBy.options.me"),value:"me"},{label:e.t("equipment:filters.createdBy.options.organization"),value:"tenant"}],B=[{label:e.t("equipment:filters.source.options.proxy"),value:F},{label:e.t("equipment:filters.source.options.organization"),value:T}],r=[{label:e.t("specifications:filters.specType.options.template"),value:"template"},{label:e.t("specifications:filters.specType.options.formula"),value:"formula"},{label:e.t("specifications:filters.specType.options.project"),value:"project"}],S=[{label:"Proxy",value:F,icon:w},{label:"Organization",value:T,icon:M},{label:"Me",value:"me",icon:G},{label:"Plant based",value:"plant-based",icon:k}],_t={title:"Components/Data Display/Data Grid/Internals/FacetedFilter",id:"design-system-data-table-facetedfilter",component:O,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/filters/select/faceted-filter.tsx`. Its source is `src/design-system/components/data-table/components/filters/select/faceted-filter.tsx`; the usage notes below describe the original. Static-options filter chip: an outline sm Button with a PlusCircle (or an XCircle clear control), the title, a Separator and a secondary Badge summary, opening a Command list with square pseudo-checkboxes. The props are a discriminated union on `multiple`: single (closes on select, `Option | null`) or multiple (`Option[]`). Used by 8 files: list toolbars (src/modules/Equipment/EquipmentTableChildren.tsx, src/modules/Ingredients/IngredientsList/IngredientsTable/IngredientsChildren.tsx) and as a form chip (src/modules/Equipment/EquipmentForm/EquipmentFormFields.tsx). Source: src/components/proxy-reusables/table/components/filters/select/faceted-filter.tsx."}}},args:{onChange:N()},argTypes:{title:{control:"text"},multiple:{control:"boolean"},options:{control:"object"},selected:{control:"object"}},render:t=>i.jsx(b,{...t})},s={args:{title:e.t("ingredients:filters.ingredientUniverse.title"),options:h,selected:h[1],multiple:!1}},o={args:{title:e.t("ingredients:filters.branded.title"),options:D,selected:null,multiple:!1}},n={args:{title:e.t("equipment:filters.createdBy.title"),options:q,selected:q[0],multiple:!1}},a={args:{title:e.t("equipment:form.equipmentSourceFilterTitle"),options:B,selected:B[0],multiple:!1}},l={args:{title:e.t("specifications:filters.specType.title"),options:r,selected:[r[0]],multiple:!0}},p={args:{title:e.t("specifications:filters.specType.title"),options:r,selected:[r[0],r[2]],multiple:!0}},c={args:{title:e.t("specifications:filters.specType.title"),options:r,selected:[],multiple:!0}},d={args:{title:"Source",options:S,selected:[S[0],S[3]],multiple:!0}},m={args:{title:"Category",options:[{label:"Fermented dairy alternatives and plant-based cultured products",value:"fermented"},{label:"Bakery",value:"bakery"}],selected:{label:"Fermented dairy alternatives and plant-based cultured products",value:"fermented"},multiple:!1}},A="pf-story-data-grid-faceted-filter-filter-frame",u={args:{title:e.t("specifications:filters.specType.title"),options:r,selected:[],multiple:!0,layout:"sidebar"},render:t=>i.jsx("div",{className:A,children:i.jsx(U,{defaultOpen:[t.title??""],children:i.jsx(b,{...t})})})},g={args:{title:e.t("specifications:filters.specType.title"),options:r,selected:[r[0],r[2]],multiple:!0,layout:"sidebar"},render:t=>i.jsx("div",{className:A,children:i.jsxs(U,{defaultOpen:[t.title??"",e.t("ingredients:filters.ingredientUniverse.title")],children:[i.jsx(b,{...t}),i.jsx(b,{title:e.t("ingredients:filters.ingredientUniverse.title"),options:h,selected:h[1],multiple:!1,onChange:t.onChange,layout:"sidebar"})]})})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("ingredients:filters.ingredientUniverse.title"),
    options: ingredientUniverseOptions,
    selected: ingredientUniverseOptions[1],
    multiple: false
  }
}`,...s.parameters?.docs?.source},description:{story:'Ingredients toolbar "Ingredient Universe": single select, defaults to the Proxy option.',...s.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("ingredients:filters.branded.title"),
    options: brandedOptions,
    selected: null,
    multiple: false
  }
}`,...o.parameters?.docs?.source},description:{story:'Ingredients toolbar "Branded": single select with nothing chosen.',...o.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("equipment:filters.createdBy.title"),
    options: createdByOptions,
    selected: createdByOptions[0],
    multiple: false
  }
}`,...n.parameters?.docs?.source},description:{story:'Equipment toolbar "Created By": Me / Organization.',...n.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("equipment:form.equipmentSourceFilterTitle"),
    options: equipmentSourceOptions,
    selected: equipmentSourceOptions[0],
    multiple: false
  }
}`,...a.parameters?.docs?.source},description:{story:'Equipment form "Source" chip, used outside a table toolbar.',...a.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("specifications:filters.specType.title"),
    options: specTypeOptions,
    selected: [specTypeOptions[0]],
    multiple: true
  }
}`,...l.parameters?.docs?.source},description:{story:'Specifications toolbar "Associated With": `multiple` with one selection, the badge shows the option label.',...l.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("specifications:filters.specType.title"),
    options: specTypeOptions,
    selected: [specTypeOptions[0], specTypeOptions[2]],
    multiple: true
  }
}`,...p.parameters?.docs?.source},description:{story:'Multiple mode with several selections: the badge shows "N selected".',...p.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("specifications:filters.specType.title"),
    options: specTypeOptions,
    selected: [],
    multiple: true
  }
}`,...c.parameters?.docs?.source},description:{story:"Multiple mode, nothing selected yet.",...c.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Source",
    options: iconOptions,
    selected: [iconOptions[0], iconOptions[3]],
    multiple: true
  }
}`,...d.parameters?.docs?.source},description:{story:"Options can carry an icon rendered before the label.",...d.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Category",
    options: [{
      label: "Fermented dairy alternatives and plant-based cultured products",
      value: "fermented"
    }, {
      label: "Bakery",
      value: "bakery"
    }],
    selected: {
      label: "Fermented dairy alternatives and plant-based cultured products",
      value: "fermented"
    },
    multiple: false
  }
}`,...m.parameters?.docs?.source},description:{story:"A long label is truncated inside the max-w-[120px] badge (title attribute keeps the full text).",...m.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("specifications:filters.specType.title"),
    options: specTypeOptions,
    selected: [],
    multiple: true,
    layout: "sidebar"
  },
  render: args => <div className={sidebarFrame}>
      <FilterSectionGroup defaultOpen={[args.title ?? ""]}>
        <ControlledFacetedFilter {...args} />
      </FilterSectionGroup>
    </div>
}`,...u.parameters?.docs?.source},description:{story:'layout="sidebar": the same option list inline as a left filter panel section (multiple mode, nothing selected).',...u.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("specifications:filters.specType.title"),
    options: specTypeOptions,
    selected: [specTypeOptions[0], specTypeOptions[2]],
    multiple: true,
    layout: "sidebar"
  },
  render: args => <div className={sidebarFrame}>
      <FilterSectionGroup defaultOpen={[args.title ?? "", i18n.t("ingredients:filters.ingredientUniverse.title")]}>
        <ControlledFacetedFilter {...args} />
        <ControlledFacetedFilter title={i18n.t("ingredients:filters.ingredientUniverse.title")} options={ingredientUniverseOptions} selected={ingredientUniverseOptions[1]} multiple={false} onChange={args.onChange as (value: Option | null) => void} layout="sidebar" />
      </FilterSectionGroup>
    </div>
}`,...g.parameters?.docs?.source},description:{story:'Sidebar with values chosen: the header shows the count badge and the section offers "Clear". A single-mode section sits below.',...g.parameters?.docs?.description}}};const kt=["AsIngredientUniverseFilter","AsBrandedFilter","AsCreatedByFilter","AsEquipmentFormSourceChip","AsSpecificationTypeFilter","MultipleManySelected","MultipleEmpty","WithOptionIcons","LongSelectedLabel","Sidebar","SidebarWithSelection"];export{o as AsBrandedFilter,n as AsCreatedByFilter,a as AsEquipmentFormSourceChip,s as AsIngredientUniverseFilter,l as AsSpecificationTypeFilter,m as LongSelectedLabel,c as MultipleEmpty,p as MultipleManySelected,u as Sidebar,g as SidebarWithSelection,d as WithOptionIcons,kt as __namedExportsOrder,_t as default};
