import{j as n,i as t,r as C}from"./iframe-B0U7VDM3.js";import{c as I}from"./faceted-filter-HAcbWinY.js";import{N as w}from"./numeric-range-filter-Dl7tmHbW.js";import"./preload-helper-PPVm8Dsz.js";import"./badge-CI_xlBpY.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./cn-a2cGjBH1.js";import"./x-xdYwOnrx.js";import"./createLucideIcon-Dl6ToLoB.js";import"./button-MzWgYscp.js";import"./slot-CBedx7aD.js";import"./useRender-CXtNnCwu.js";import"./useRenderElement-B7KeiO5H.js";import"./Indicator-Be0yf4uI.js";import"./Button-DqX1GPOh.js";import"./useButton-C8kSGF5t.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-7LM6NWe1.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BzIpY3eb.js";import"./checkbox-D5p6gtlo.js";import"./minus-BWzXFfvx.js";import"./check-BYLPdD2K.js";import"./CheckboxIndicator-PHHuIU9G.js";import"./useControlled-Uq-dWIr6.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useBaseUiId-CgR1faIP.js";import"./reason-parts-B5D2EHzm.js";import"./useSetFieldFocused-7nc_2NUo.js";import"./FieldItemContext-C3FtEn4d.js";import"./useAriaLabelledBy-CE8_idOW.js";import"./useValueChanged-CGVyTQZE.js";import"./useOpenChangeComplete-DYy7dPvv.js";import"./index-DwrNXSD_.js";import"./index-CODxXjWr.js";import"./useAnimationFrame-BxVclzRw.js";import"./useOnMount-DYhbhnNG.js";import"./useTransitionStatus-AapAxqlv.js";import"./dialog-CC5cBQzu.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DFu7SPNL.js";import"./overlay-events-EQrj8SN6.js";import"./as-child-button-MAMbrrx0.js";import"./AlertDialogTrigger-CYhEsHaL.js";import"./DialogTrigger-DholxEq-.js";import"./useOpenInteractionType-OLHVevLc.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-c9EwMmcQ.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-CYLuF_4S.js";import"./index-yIfbcfRr.js";import"./with-selector-BzXJIVck.js";import"./useValueAsRef-D7KRNm58.js";import"./FloatingRootStore-Cqtob5Eh.js";import"./store-DpcLbiO-.js";import"./composite-DrRmP47D.js";import"./inertValue-NFPePxha.js";import"./usePopupHandleStore-D8cjlEEe.js";import"./DialogRoot-kfNrAjPm.js";import"./command-parts-BSnA5GOK.js";/* empty css                    */import"./field-presentation-oujLIjej.js";import"./Input-DEiA6Hef.js";import"./search-B4OP2i4U.js";import"./popover-C1h5nbJc.js";import"./overlay-anchored-j5MCR6BF.js";import"./numeric-defaults-DSEJjs7i.js";import"./TooltipProvider-CT0WnOVp.js";import"./safePolygon-DhsLfB6Z.js";import"./useFocus-Dt-yo6ri.js";import"./FloatingPortalLite-7jnK36NE.js";import"./usePositioner-D8meXAyN.js";import"./DirectionContext-B-33kExt.js";import"./PopoverPopup-BTYUQWd0.js";import"./useTriggerFocusGuards-BCikQVMW.js";import"./useTriggerSwitchTransition-BYwE2rvf.js";import"./useAnchoredPopupScrollLock-C1hNdZdG.js";import"./ToolbarRootContext-C5uWBjTA.js";import"./PreviewCardPopup-l1_TSE-b.js";import"./use-group-length-DbfgGzqU.js";import"./separator-3cuzI-Rq.js";import"./Separator-BL1St-0m.js";import"./accordion-D5Lymnse.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-IR6q4Nqi.js";import"./CompositeList-uqE8kar2.js";import"./useCompositeListItem-Wfsc2anJ.js";import"./useCollapsiblePanel-D68rRj6t.js";import"./active-filters-Br4kl2M-.js";import"./chevron-down-CES8LEqv.js";import"./useTranslation-_i870O2S.js";import"./circle-x-820B1kqx.js";import"./circle-plus-CtvpvEW9.js";import"./input-CdKMeQW_.js";const{expect:v,fn:R,userEvent:f,within:U}=__STORYBOOK_MODULE_TEST__;function x({value:e,onChange:r,...i}){const[y,a]=C.useState(e);C.useEffect(()=>{a(e)},[e]);const E=S=>{a(S),r(S)},h=n.jsx(w,{...i,value:y,onChange:E});return i.layout==="sidebar"?n.jsx(F,{title:i.sectionValue??i.title??"",children:h}):h}function F({title:e,children:r}){return n.jsx("div",{className:"pf-story-data-grid-numeric-range-filter-filter-frame",children:n.jsx(I,{defaultOpen:[e],children:r})})}const xe={title:"Components/Data Display/Data Grid/Internals/NumericRangeFilter",id:"design-system-data-table-numericrangefilter",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx`. Its source is `src/design-system/components/data-table/components/filters/numeric/numeric-range-filter.tsx`; the usage notes below describe the original. Numeric range filter chip for table toolbars. The trigger shows a '≥ min', '≤ max' or 'min - max' Badge and an XCircle clear control once active; the Popover holds Min and Max number Inputs (step 0.01) with Reset and Apply buttons. An inverted range marks Max invalid and blocks submission until corrected. Used by 2 files, twice per Ingredients toolbar for the USD and EUR cost ranges (src/modules/Ingredients/IngredientsList/IngredientsTable/IngredientsChildren.tsx). Source: src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx."}}},args:{onChange:R()},argTypes:{title:{control:"text"},value:{control:"object",description:"{ min?: string; max?: string }"},layout:{control:"inline-radio",options:["toolbar","sidebar"],description:"`toolbar` (default): chip + popover. `sidebar`: inline section of the left filter panel."},sectionValue:{control:"text",description:"Accordion item value of the sidebar section; defaults to the title."}},render:e=>n.jsx(x,{...e})},o={args:{title:t.t("ingredients:filters.costUS.title"),value:{}}},s={args:{title:t.t("ingredients:filters.costEU.title"),value:{}}},m={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}}},l={args:{title:t.t("ingredients:filters.costUS.title"),value:{max:"10"}}},c={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"}}},p={args:{title:void 0,value:{min:"1",max:"5"}}},d={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}},render:e=>n.jsxs("div",{className:"pf-story-data-grid-numeric-range-filter-actions",children:[n.jsx(x,{...e}),n.jsx(x,{title:t.t("ingredients:filters.costEU.title"),value:{},onChange:e.onChange})]})},u={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"}},g={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e);await f.click(i.getByRole("button",{name:t.t("common:table.filter.clearFilter",{title:r.title})})),await v(r.onChange).toHaveBeenCalledWith({min:void 0,max:void 0})}},b={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e),y=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.minLabel")}),a=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.maxLabel")});await f.type(y,"20"),await f.type(a,"10{Enter}"),await v(a).toHaveAttribute("aria-invalid","true"),await v(a).toHaveAccessibleDescription(t.t("common:table.numericFilter.rangeInvalid")),await v(i.getByRole("button",{name:t.t("common:buttons.apply")})).toBeDisabled(),await v(r.onChange).not.toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("ingredients:filters.costUS.title"),
    value: {}
  }
}`,...o.parameters?.docs?.source},description:{story:'Ingredients toolbar, "Cost US" with nothing applied.',...o.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("ingredients:filters.costEU.title"),
    value: {}
  }
}`,...s.parameters?.docs?.source},description:{story:'Ingredients toolbar, "Cost EU" with nothing applied.',...s.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("ingredients:filters.costUS.title"),
    value: {
      min: "2.5"
    }
  }
}`,...m.parameters?.docs?.source},description:{story:'Only a minimum applied: the badge reads "≥ min".',...m.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("ingredients:filters.costUS.title"),
    value: {
      max: "10"
    }
  }
}`,...l.parameters?.docs?.source},description:{story:'Only a maximum applied: the badge reads "≤ max".',...l.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("ingredients:filters.costUS.title"),
    value: {
      min: "2.5",
      max: "10"
    }
  }
}`,...c.parameters?.docs?.source},description:{story:'Both bounds applied: the badge reads "min - max".',...c.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    title: undefined,
    value: {
      min: "1",
      max: "5"
    }
  }
}`,...p.parameters?.docs?.source},description:{story:"No title: only the icon and, once active, the range badge.",...p.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("ingredients:filters.costUS.title"),
    value: {
      min: "2.5"
    }
  },
  render: args => <div className="pf-story-data-grid-numeric-range-filter-actions">
      <ControlledNumericRangeFilter {...args} />
      <ControlledNumericRangeFilter title={i18n.t("ingredients:filters.costEU.title")} value={{}} onChange={args.onChange} />
    </div>
}`,...d.parameters?.docs?.source},description:{story:"Two instances side by side, as the Ingredients toolbar renders them.",...d.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("ingredients:filters.costUS.title"),
    value: {},
    layout: "sidebar"
  }
}`,...u.parameters?.docs?.source},description:{story:'layout="sidebar": Min/Max inputs with Reset/Apply inline in a filter-panel section.',...u.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("ingredients:filters.costUS.title"),
    value: {
      min: "2.5",
      max: "10"
    },
    layout: "sidebar"
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: i18n.t("common:table.filter.clearFilter", {
        title: args.title
      })
    }));
    await expect(args.onChange).toHaveBeenCalledWith({
      min: undefined,
      max: undefined
    });
  }
}`,...g.parameters?.docs?.source},description:{story:'Sidebar section with both bounds applied; "Clear" emits the same empty range as Reset.',...g.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("ingredients:filters.costUS.title"),
    value: {},
    layout: "sidebar"
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const min = canvas.getByRole("spinbutton", {
      name: i18n.t("common:table.numericFilter.minLabel")
    });
    const max = canvas.getByRole("spinbutton", {
      name: i18n.t("common:table.numericFilter.maxLabel")
    });
    await userEvent.type(min, "20");
    await userEvent.type(max, "10{Enter}");
    await expect(max).toHaveAttribute("aria-invalid", "true");
    await expect(max).toHaveAccessibleDescription(i18n.t("common:table.numericFilter.rangeInvalid"));
    await expect(canvas.getByRole("button", {
      name: i18n.t("common:buttons.apply")
    })).toBeDisabled();
    await expect(args.onChange).not.toHaveBeenCalled();
  }
}`,...b.parameters?.docs?.source},description:{story:"An invalid draft stays open for correction in either layout.",...b.parameters?.docs?.description}}};const he=["AsIngredientsCostUsFilter","AsIngredientsCostEuFilter","MinOnly","MaxOnly","MinAndMax","WithoutTitle","InIngredientsToolbar","Sidebar","SidebarWithValue","InvalidRange"];export{s as AsIngredientsCostEuFilter,o as AsIngredientsCostUsFilter,d as InIngredientsToolbar,b as InvalidRange,l as MaxOnly,c as MinAndMax,m as MinOnly,u as Sidebar,g as SidebarWithValue,p as WithoutTitle,he as __namedExportsOrder,xe as default};
