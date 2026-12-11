import{j as n,i as t,r as C}from"./iframe-D5_-_7b-.js";import{c as I}from"./faceted-filter-BKyUTlvI.js";import{N as w}from"./numeric-range-filter-PcyWCNXo.js";import"./preload-helper-PPVm8Dsz.js";import"./badge-DQNed9pE.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./cn-a2cGjBH1.js";import"./x-cXOneqUd.js";import"./createLucideIcon-DnJSehmv.js";import"./button-B-1Y6ZFU.js";import"./slot-Dql3YBFn.js";import"./useRender-BjZLshrO.js";import"./useRenderElement-DizQH-lk.js";import"./Indicator-DFdfAGib.js";import"./Button-DtSPK8_9.js";import"./useButton-N2ogYsly.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DW-Qtnzg.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C_xMNBxc.js";import"./checkbox-xNT6GbB-.js";import"./minus-CDw-W_sK.js";import"./check-Bfa3kCNZ.js";import"./CheckboxIndicator-46dWEV5J.js";import"./useControlled-q42S5S1s.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useBaseUiId-CAAr7KqR.js";import"./reason-parts-BcpASX9V.js";import"./useSetFieldFocused-Bq5qke83.js";import"./FieldItemContext-DjaUW6TN.js";import"./useAriaLabelledBy-B6DfzjGZ.js";import"./useValueChanged-Bi4jDh3J.js";import"./useOpenChangeComplete-B-z6Gomc.js";import"./index-j_raf0my.js";import"./index-Cg44na39.js";import"./useAnimationFrame-CAmTLbA9.js";import"./useOnMount-BiORA3HB.js";import"./useTransitionStatus-Cz3AhB68.js";import"./dialog-CsOL3_-H.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BhFm_Bhh.js";import"./overlay-events-vfO38btz.js";import"./as-child-button-CePUMDm1.js";import"./AlertDialogTrigger-BCVfUTcn.js";import"./DialogTrigger-CU1Ot4zS.js";import"./useOpenInteractionType-DchFalSb.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CtmQKy2y.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BDTZwqMU.js";import"./index-fRw4DeQi.js";import"./with-selector-DLC24Vbx.js";import"./useValueAsRef-BPmmDdZL.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DOIRT6zv.js";import"./store-B9dN9T5m.js";import"./composite-DrRmP47D.js";import"./inertValue-DswLe6_6.js";import"./usePopupHandleStore-DBihsyNl.js";import"./DialogRoot-O5fx52bt.js";import"./command-parts-CfXtA78r.js";/* empty css                    */import"./field-presentation-CA7gg4Ey.js";import"./Input-ChhkNYQe.js";import"./search-BMIVLY2c.js";import"./popover-BjSDArMr.js";import"./overlay-anchored-BOaodx3O.js";import"./numeric-defaults-ob1_9KxY.js";import"./TooltipProvider-CjncBO0w.js";import"./safePolygon-BDDBi4Sz.js";import"./useFocus-BUeUSxEy.js";import"./FloatingPortalLite-BBTWPUQP.js";import"./usePositioner-Cr8c7bYn.js";import"./DirectionContext-BYwSUOap.js";import"./PopoverPopup-BemlRi5S.js";import"./useTriggerFocusGuards-Lbowv5wb.js";import"./useTriggerSwitchTransition-DLVWkHe0.js";import"./useAnchoredPopupScrollLock-CAwcmW03.js";import"./ToolbarRootContext-UiahR-x0.js";import"./PreviewCardPopup-Dd_UA0gO.js";import"./use-group-length-BjgmojyH.js";import"./separator-CaXj6V7R.js";import"./Separator-ZjjAxwwu.js";import"./accordion-ZI6DVR0q.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-CqVgQC4D.js";import"./CompositeList-DWi2p4Z3.js";import"./useCompositeListItem-BiyfPf-S.js";import"./useCollapsiblePanel-BPYzpmJp.js";import"./active-filters-BetRwEPV.js";import"./chevron-down-CxM88dz6.js";import"./useTranslation-Cf8GsIiW.js";import"./circle-x-D37EOAe_.js";import"./circle-plus-DJOeBdsM.js";import"./input-CknK3x1Q.js";const{expect:v,fn:R,userEvent:f,within:U}=__STORYBOOK_MODULE_TEST__;function x({value:e,onChange:r,...i}){const[y,a]=C.useState(e);C.useEffect(()=>{a(e)},[e]);const E=S=>{a(S),r(S)},h=n.jsx(w,{...i,value:y,onChange:E});return i.layout==="sidebar"?n.jsx(F,{title:i.sectionValue??i.title??"",children:h}):h}function F({title:e,children:r}){return n.jsx("div",{className:"pf-story-data-grid-numeric-range-filter-filter-frame",children:n.jsx(I,{defaultOpen:[e],children:r})})}const he={title:"Components/Data Display/Data Grid/Internals/NumericRangeFilter",id:"design-system-data-table-numericrangefilter",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx`. Its source is `src/design-system/components/data-table/components/filters/numeric/numeric-range-filter.tsx`; the usage notes below describe the original. Numeric range filter chip for table toolbars. The trigger shows a '≥ min', '≤ max' or 'min - max' Badge and an XCircle clear control once active; the Popover holds Min and Max number Inputs (step 0.01) with Reset and Apply buttons. An inverted range marks Max invalid and blocks submission until corrected. Used by 2 files, twice per Ingredients toolbar for the USD and EUR cost ranges (src/modules/Ingredients/IngredientsList/IngredientsTable/IngredientsChildren.tsx). Source: src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx."}}},args:{onChange:R()},argTypes:{title:{control:"text"},value:{control:"object",description:"{ min?: string; max?: string }"},layout:{control:"inline-radio",options:["toolbar","sidebar"],description:"`toolbar` (default): chip + popover. `sidebar`: inline section of the left filter panel."},sectionValue:{control:"text",description:"Accordion item value of the sidebar section; defaults to the title."}},render:e=>n.jsx(x,{...e})},o={args:{title:t.t("ingredients:filters.costUS.title"),value:{}}},s={args:{title:t.t("ingredients:filters.costEU.title"),value:{}}},m={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}}},l={args:{title:t.t("ingredients:filters.costUS.title"),value:{max:"10"}}},c={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"}}},p={args:{title:void 0,value:{min:"1",max:"5"}}},d={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}},render:e=>n.jsxs("div",{className:"pf-story-data-grid-numeric-range-filter-actions",children:[n.jsx(x,{...e}),n.jsx(x,{title:t.t("ingredients:filters.costEU.title"),value:{},onChange:e.onChange})]})},u={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"}},g={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e);await f.click(i.getByRole("button",{name:t.t("common:table.filter.clearFilter",{title:r.title})})),await v(r.onChange).toHaveBeenCalledWith({min:void 0,max:void 0})}},b={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e),y=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.minLabel")}),a=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.maxLabel")});await f.type(y,"20"),await f.type(a,"10{Enter}"),await v(a).toHaveAttribute("aria-invalid","true"),await v(a).toHaveAccessibleDescription(t.t("common:table.numericFilter.rangeInvalid")),await v(i.getByRole("button",{name:t.t("common:buttons.apply")})).toBeDisabled(),await v(r.onChange).not.toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source},description:{story:"An invalid draft stays open for correction in either layout.",...b.parameters?.docs?.description}}};const Se=["AsIngredientsCostUsFilter","AsIngredientsCostEuFilter","MinOnly","MaxOnly","MinAndMax","WithoutTitle","InIngredientsToolbar","Sidebar","SidebarWithValue","InvalidRange"];export{s as AsIngredientsCostEuFilter,o as AsIngredientsCostUsFilter,d as InIngredientsToolbar,b as InvalidRange,l as MaxOnly,c as MinAndMax,m as MinOnly,u as Sidebar,g as SidebarWithValue,p as WithoutTitle,Se as __namedExportsOrder,he as default};
