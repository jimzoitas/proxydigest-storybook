import{j as i,i as r,r as w}from"./iframe--lUCpGgJ.js";import{S as x}from"./server-side-faceted-filter-b-jBb9hx.js";import{c as C}from"./faceted-filter-C3tjSXne.js";import"./preload-helper-PPVm8Dsz.js";import"./index.module-Dgn1BX_c.js";import"./popover-CV9WLiHo.js";/* empty css                 */import"./overlay-anchored-DcYlw5Sq.js";import"./numeric-defaults-Da8AK_45.js";import"./slot-ChNmCH-Q.js";import"./useRender-aRmiq9Wg.js";import"./useRenderElement-p3KQMu65.js";import"./TooltipProvider-DSWoVgs1.js";import"./ReactStore-D7AccLJt.js";import"./index-DF6pDMWZ.js";import"./index-yd6ni-bC.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DcNCdtyY.js";import"./useIsoLayoutEffect-bOg3ttA8.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BtBE2jrx.js";import"./with-selector-DACimwEk.js";import"./FloatingRootStore-LyiEKf0l.js";import"./useOpenChangeComplete-BwGWjLw_.js";import"./useAnimationFrame-DJlJwFVj.js";import"./useOnMount-CKiozzbL.js";import"./useTimeout-BnJoqPgA.js";import"./useTransitionStatus-DUmdn6aK.js";import"./store-DdxhJapr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BSBUC7yl.js";import"./useBaseUiId-CmvV9zgr.js";import"./safePolygon-DoXoHDdo.js";import"./useFocus-CshBwE5w.js";import"./usePopupHandleStore-B0W7BehM.js";import"./FloatingPortalLite-D-UzxCMj.js";import"./usePositioner-AN-MOvSR.js";import"./DirectionContext-CKSJ0XQW.js";import"./as-child-button-Cy5e64nk.js";import"./overlay-events-CnX-QLoA.js";/* empty css                            */import"./PopoverPopup-BkD-V6PE.js";import"./useButton-CLntik08.js";import"./useTriggerFocusGuards-BUuOI8Jq.js";import"./useOpenInteractionType-C7ga23Y7.js";import"./useValueChanged-B9-UOONt.js";import"./inertValue-TlfOUCXb.js";import"./useTriggerSwitchTransition--I-mR-dS.js";import"./useAnchoredPopupScrollLock-DLoSyIyZ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DhlZ8_28.js";import"./PreviewCardPopup-DEF-maZd.js";import"./use-group-length-DpqH5hbr.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./button-BAmOVQeg.js";import"./index-B8k91cqS.js";import"./Indicator-BQThlt87.js";import"./Button-V4mRU_4t.js";import"./loader-circle-D4CmQA_B.js";import"./createLucideIcon-C5mvLbmv.js";import"./checkbox-DA0s0D9y.js";import"./minus-iP896LlP.js";import"./check-DeM7WbxY.js";import"./CheckboxIndicator-CgfoGOpt.js";import"./useControlled-CtK9112n.js";import"./useSetFieldFocused-WlS383F-.js";import"./FieldItemContext-De6p-tkx.js";import"./useAriaLabelledBy-BBo-BAJ7.js";import"./separator-DprnmMRx.js";import"./Separator-CEOJGRLU.js";import"./badge-CVC-dng_.js";import"./x-B_IGVZT9.js";import"./dialog-WqPuKiQk.js";import"./overlay-dialog-CDr3ggf8.js";import"./AlertDialogTrigger-jXuhMTTN.js";import"./DialogTrigger-CQBZrf8p.js";import"./DialogRoot-tFnms6QZ.js";import"./command-parts-dBtDcsbZ.js";/* empty css                    */import"./field-presentation-Cv92jW53.js";import"./Input-Cq3G3ehn.js";import"./search-D4rL3bfb.js";import"./useTranslation-B3C77Uty.js";import"./circle-x-CKlHeNtn.js";import"./circle-plus-DD4gVBjo.js";import"./accordion-BtJUoOcY.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-DFl6z1H5.js";import"./CompositeList-CEWjbYfm.js";import"./useCompositeListItem-CT3YTGHT.js";import"./useCollapsiblePanel-e1gh21lc.js";import"./active-filters-D5Gn-rM4.js";import"./chevron-down-DSLFFfBO.js";const{fn:N}=__STORYBOOK_MODULE_TEST__;function y({selected:e,onChange:o,...v}){const[S,b]=w.useState(e);w.useEffect(()=>{b(e)},[e]);const j=I=>{b(I),o(I)};return i.jsx(x,{...v,selected:S,onChange:j})}const q=e=>new Promise(o=>{setTimeout(o,e)}),T=[{id:1,name:"Lab"},{id:2,name:"Pilot plant"},{id:3,name:"Small batch"},{id:4,name:"Industrial"},{id:5,name:"Continuous line"}],O=T.map(e=>({label:e.name,value:e.id.toString()})),t=[{label:"Vegan",value:"fc-201"},{label:"Vegetarian",value:"fc-202"},{label:"Gluten free",value:"fc-203"},{label:"Lactose free",value:"fc-204"},{label:"Low sugar",value:"fc-205"},{label:"High protein",value:"fc-206"},{label:"Keto friendly",value:"fc-207"}],F=[{label:"Netherlands",value:"NL",count:42},{label:"Germany",value:"DE",count:17},{label:"France",value:"FR",count:9},{label:"Spain",value:"ES",count:4},{label:"Italy",value:"IT",count:1}],s=(e,o=350)=>async v=>{await q(o);const S=v.trim().toLowerCase();return S?e.filter(b=>b.label.toLowerCase().includes(S)):e},Ot={title:"Components/Data Display/Data Grid/Internals/ServerSideFacetedFilter",id:"design-system-data-table-serversidefacetedfilter",component:x,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/filters/select/server-side-faceted-filter.tsx`. Its source is `src/design-system/components/data-table/components/filters/select/server-side-faceted-filter.tsx`; the usage notes below describe the original. Async-search filter chip. Opening it calls `searchFn('')`, typing re-queries after a 300ms debounce (Command shouldFilter=false), selected options are pinned in a 'Selected' group above 'Results' and each option may show a count. On lg the trigger shows removable per-option badges (up to 2) or 'N selected'; below lg it shows a count badge. Used by list toolbars such as src/modules/Equipment/EquipmentTableChildren.tsx, src/modules/Ingredients/IngredientsList/IngredientsTable/IngredientsChildren.tsx and src/modules/Facilities/FacilitiesTableChildren.tsx. Source: src/components/proxy-reusables/table/components/filters/select/server-side-faceted-filter.tsx."}}},args:{onChange:N(),searchFn:s(O)},argTypes:{title:{control:"text"},multiple:{control:"boolean"},debounceMs:{control:"number"},selected:{control:"object"},initialOptions:{control:"object"},searchFn:{control:!1}},render:e=>i.jsx(y,{...e})},n={args:{title:r.t("equipment:filters.productionScales.title"),selected:[]}},a={args:{title:r.t("ingredients:filters.dietaryPreferences.title"),searchFn:s(t),selected:[t[0],t[2]]}},l={args:{title:r.t("ingredients:filters.dietaryPreferences.title"),searchFn:s(t),selected:[t[0],t[1],t[2],t[3]]}},c={args:{title:r.t("suppliers:filters.location"),multiple:!1,searchFn:s(F),selected:[F[0]]}},p={args:{title:r.t("suppliers:filters.location"),searchFn:s(F),initialOptions:F,selected:[]}},d={args:{title:r.t("equipment:filters.productionScales.title"),initialOptions:O,selected:[]}},m={args:{title:r.t("equipment:filters.productionScales.title"),searchFn:s(O,3e3),selected:[]}},u={args:{title:r.t("equipment:filters.productionScales.title"),searchFn:s([]),selected:[]}},g={args:{title:r.t("ingredients:filters.dietaryPreferences.title"),searchFn:s(t),selected:[t[0]]},render:e=>i.jsxs("div",{className:"pf-story-data-grid-server-side-faceted-filter-actions",children:[i.jsx(y,{...e}),i.jsx(y,{title:r.t("ingredients:filters.religion.title"),searchFn:s([{label:"Halal",value:"fc-301"},{label:"Kosher",value:"fc-302"}]),selected:[],onChange:e.onChange})]})},P="pf-story-data-grid-server-side-faceted-filter-filter-frame",h={args:{title:r.t("ingredients:filters.dietaryPreferences.title"),searchFn:s(t),selected:[],layout:"sidebar"},render:e=>i.jsx("div",{className:P,children:i.jsx(C,{defaultOpen:[e.title??""],children:i.jsx(y,{...e})})})},f={args:{title:r.t("ingredients:filters.dietaryPreferences.title"),searchFn:s(t),selected:[t[0],t[1]],layout:"sidebar"},render:e=>i.jsx("div",{className:P,children:i.jsx(C,{defaultOpen:[e.title??""],children:i.jsx(y,{...e})})})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("equipment:filters.productionScales.title"),
    selected: []
  }
}`,...n.parameters?.docs?.source},description:{story:'Equipment toolbar "Production Scales" with nothing selected; open it to load the options.',...n.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("ingredients:filters.dietaryPreferences.title"),
    searchFn: searchIn(dietaryOptions),
    selected: [dietaryOptions[0], dietaryOptions[2]]
  }
}`,...a.parameters?.docs?.source},description:{story:'Ingredients toolbar "Dietary Preferences" with two selections: per-option badges on lg, a count below.',...a.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("ingredients:filters.dietaryPreferences.title"),
    searchFn: searchIn(dietaryOptions),
    selected: [dietaryOptions[0], dietaryOptions[1], dietaryOptions[2], dietaryOptions[3]]
  }
}`,...l.parameters?.docs?.source},description:{story:'More than two selections collapse into an "N selected" badge on lg.',...l.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("suppliers:filters.location"),
    multiple: false,
    searchFn: searchIn(countryOptions),
    selected: [countryOptions[0]]
  }
}`,...c.parameters?.docs?.source},description:{story:"`multiple={false}`: picking an option replaces the selection and closes the popover.",...c.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("suppliers:filters.location"),
    searchFn: searchIn(countryOptions),
    initialOptions: countryOptions,
    selected: []
  }
}`,...p.parameters?.docs?.source},description:{story:"Options carrying a `count` show it right-aligned in mono.",...p.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("equipment:filters.productionScales.title"),
    initialOptions: productionScaleOptions,
    selected: []
  }
}`,...d.parameters?.docs?.source},description:{story:"`initialOptions` are listed immediately while the first fetch runs.",...d.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("equipment:filters.productionScales.title"),
    searchFn: searchIn(productionScaleOptions, 3000),
    selected: []
  }
}`,...m.parameters?.docs?.source},description:{story:"A slow searchFn (3s): the list shows the ProxyLoader while it resolves.",...m.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("equipment:filters.productionScales.title"),
    searchFn: searchIn([]),
    selected: []
  }
}`,...u.parameters?.docs?.source},description:{story:'searchFn resolves to nothing: the list shows "No results found.".',...u.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("ingredients:filters.dietaryPreferences.title"),
    searchFn: searchIn(dietaryOptions),
    selected: [dietaryOptions[0]]
  },
  render: args => <div className="pf-story-data-grid-server-side-faceted-filter-actions">
      <ControlledServerSideFacetedFilter {...args} />
      <ControlledServerSideFacetedFilter title={i18n.t("ingredients:filters.religion.title")} searchFn={searchIn([{
      label: "Halal",
      value: "fc-301"
    }, {
      label: "Kosher",
      value: "fc-302"
    }])} selected={[]} onChange={args.onChange} />
    </div>
}`,...g.parameters?.docs?.source},description:{story:"Two chips side by side, as the Ingredients toolbar renders Dietary Preferences and Religion.",...g.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("ingredients:filters.dietaryPreferences.title"),
    searchFn: searchIn(dietaryOptions),
    selected: [],
    layout: "sidebar"
  },
  render: args => <div className={sidebarFrame}>
      <FilterSectionGroup defaultOpen={[args.title ?? ""]}>
        <ControlledServerSideFacetedFilter {...args} />
      </FilterSectionGroup>
    </div>
}`,...h.parameters?.docs?.source},description:{story:'layout="sidebar": search input and results inline as a left filter panel section; options load on mount.',...h.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("ingredients:filters.dietaryPreferences.title"),
    searchFn: searchIn(dietaryOptions),
    selected: [dietaryOptions[0], dietaryOptions[1]],
    layout: "sidebar"
  },
  render: args => <div className={sidebarFrame}>
      <FilterSectionGroup defaultOpen={[args.title ?? ""]}>
        <ControlledServerSideFacetedFilter {...args} />
      </FilterSectionGroup>
    </div>
}`,...f.parameters?.docs?.source},description:{story:'Sidebar with values chosen: they are pinned under "Selected" above the results, with a count badge and "Clear".',...f.parameters?.docs?.description}}};const It=["AsProductionScalesFilter","AsDietaryPreferencesFilter","ManySelected","SingleSelect","WithOptionCounts","WithInitialOptions","SlowSearch","NoResults","InIngredientsToolbar","Sidebar","SidebarWithSelection"];export{a as AsDietaryPreferencesFilter,n as AsProductionScalesFilter,g as InIngredientsToolbar,l as ManySelected,u as NoResults,h as Sidebar,f as SidebarWithSelection,c as SingleSelect,m as SlowSearch,d as WithInitialOptions,p as WithOptionCounts,It as __namedExportsOrder,Ot as default};
