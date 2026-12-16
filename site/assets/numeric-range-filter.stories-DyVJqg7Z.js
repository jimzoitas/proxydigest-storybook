import{j as n,i as t,r as C}from"./iframe-LvhQ-Ljz.js";import{c as I}from"./faceted-filter-BHVQp3JR.js";import{N as w}from"./numeric-range-filter-CULdHfzO.js";import"./preload-helper-PPVm8Dsz.js";import"./badge-B8cLPKgQ.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./cn-a2cGjBH1.js";import"./x-flZ6eQvQ.js";import"./createLucideIcon-C_HGOirT.js";import"./button-yun9_Yvu.js";import"./slot-Mi23Mh03.js";import"./useRender-DAlI6t-g.js";import"./useRenderElement-DWUvH-Wq.js";import"./Indicator-CNLkJPXN.js";import"./Button-CX2AsAut.js";import"./useButton-CdWcE-8X.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CdD0lDKr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-HQOAWOwb.js";import"./checkbox-D5ekz7rv.js";import"./minus-DX627Ykx.js";import"./check-CfCEo9-4.js";import"./CheckboxIndicator-03wnhBz5.js";import"./useControlled-BkIqgEsf.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useBaseUiId-BjE6VLrH.js";import"./reason-parts-DjyAcbdF.js";import"./useSetFieldFocused-CRl26_sa.js";import"./FieldItemContext-jcC1LbDN.js";import"./useAriaLabelledBy-BC4tj-L_.js";import"./useValueChanged-BBBvr8R_.js";import"./useOpenChangeComplete-33QetNxe.js";import"./index-BVSZ3BIk.js";import"./index-BmX17Zaj.js";import"./useAnimationFrame-Dxj_AVRJ.js";import"./useOnMount-Dbjru2o-.js";import"./useTransitionStatus-DXd6SBNQ.js";import"./dialog-CFbKF6q4.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Dn7rHJ2l.js";import"./overlay-events-DVIPtNex.js";import"./as-child-button-C-kke3X6.js";import"./AlertDialogTrigger-Cl_YkP9v.js";import"./DialogTrigger-C8ldn9o6.js";import"./useOpenInteractionType-DZQsHJ1I.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-Csaq6gQA.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-BamzmmU8.js";import"./index-s0iSb3EB.js";import"./with-selector-TaRwhdYY.js";import"./useValueAsRef-CkF8og6z.js";import"./FloatingRootStore-DjIRDxQS.js";import"./store-Cb8Jm9dM.js";import"./composite-DrRmP47D.js";import"./inertValue-CfV4F-mQ.js";import"./usePopupHandleStore-Bm8BgKB-.js";import"./DialogRoot-BZXhVX23.js";import"./command-parts-BvghzPcS.js";/* empty css                    */import"./field-presentation-BYegcnIQ.js";import"./Input-B0n6ugF_.js";import"./search-BkotpWbs.js";import"./popover-BJ9tWM0T.js";import"./overlay-anchored-Cr94Jp0Q.js";import"./numeric-defaults-Vreoz46H.js";import"./TooltipProvider-D9Y8hDAG.js";import"./safePolygon-DF_QhJsj.js";import"./useFocus-DfnBcW_L.js";import"./FloatingPortalLite-CLX1gsVW.js";import"./usePositioner-BnvtDyD_.js";import"./DirectionContext-DLF9lphr.js";import"./PopoverPopup-B4mlPbeO.js";import"./useTriggerFocusGuards-BT9TwDJV.js";import"./useTriggerSwitchTransition-Bi_1jayG.js";import"./useAnchoredPopupScrollLock-BiT16Cwq.js";import"./ToolbarRootContext-ByS932Y6.js";import"./PreviewCardPopup-CzOTEyx-.js";import"./use-group-length-CD6lUEj-.js";import"./separator-BjX9hWcX.js";import"./Separator-Ce-PYjg4.js";import"./accordion-DdBqqm2_.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-DWrQKCWB.js";import"./CompositeList-Dm_fYSD7.js";import"./useCompositeListItem-wY00cq67.js";import"./useCollapsiblePanel-w9oBGVKv.js";import"./active-filters-DscEMWV0.js";import"./chevron-down-DnZEeDmU.js";import"./useTranslation-BCK_z8A8.js";import"./circle-x-B6wIxbQY.js";import"./circle-plus-yijQwyxz.js";import"./input-CoACd0RV.js";const{expect:v,fn:R,userEvent:f,within:U}=__STORYBOOK_MODULE_TEST__;function x({value:e,onChange:r,...i}){const[y,a]=C.useState(e);C.useEffect(()=>{a(e)},[e]);const E=S=>{a(S),r(S)},h=n.jsx(w,{...i,value:y,onChange:E});return i.layout==="sidebar"?n.jsx(F,{title:i.sectionValue??i.title??"",children:h}):h}function F({title:e,children:r}){return n.jsx("div",{className:"pf-story-data-grid-numeric-range-filter-filter-frame",children:n.jsx(I,{defaultOpen:[e],children:r})})}const xe={title:"Components/Data Display/Data Grid/Internals/NumericRangeFilter",id:"design-system-data-table-numericrangefilter",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx`. Its source is `src/design-system/components/data-table/components/filters/numeric/numeric-range-filter.tsx`; the usage notes below describe the original. Numeric range filter chip for table toolbars. The trigger shows a '≥ min', '≤ max' or 'min - max' Badge and an XCircle clear control once active; the Popover holds Min and Max number Inputs (step 0.01) with Reset and Apply buttons. An inverted range marks Max invalid and blocks submission until corrected. Used by 2 files, twice per Ingredients toolbar for the USD and EUR cost ranges (src/modules/Ingredients/IngredientsList/IngredientsTable/IngredientsChildren.tsx). Source: src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx."}}},args:{onChange:R()},argTypes:{title:{control:"text"},value:{control:"object",description:"{ min?: string; max?: string }"},layout:{control:"inline-radio",options:["toolbar","sidebar"],description:"`toolbar` (default): chip + popover. `sidebar`: inline section of the left filter panel."},sectionValue:{control:"text",description:"Accordion item value of the sidebar section; defaults to the title."}},render:e=>n.jsx(x,{...e})},o={args:{title:t.t("ingredients:filters.costUS.title"),value:{}}},s={args:{title:t.t("ingredients:filters.costEU.title"),value:{}}},m={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}}},l={args:{title:t.t("ingredients:filters.costUS.title"),value:{max:"10"}}},c={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"}}},p={args:{title:void 0,value:{min:"1",max:"5"}}},d={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}},render:e=>n.jsxs("div",{className:"pf-story-data-grid-numeric-range-filter-actions",children:[n.jsx(x,{...e}),n.jsx(x,{title:t.t("ingredients:filters.costEU.title"),value:{},onChange:e.onChange})]})},u={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"}},g={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e);await f.click(i.getByRole("button",{name:t.t("common:table.filter.clearFilter",{title:r.title})})),await v(r.onChange).toHaveBeenCalledWith({min:void 0,max:void 0})}},b={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e),y=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.minLabel")}),a=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.maxLabel")});await f.type(y,"20"),await f.type(a,"10{Enter}"),await v(a).toHaveAttribute("aria-invalid","true"),await v(a).toHaveAccessibleDescription(t.t("common:table.numericFilter.rangeInvalid")),await v(i.getByRole("button",{name:t.t("common:buttons.apply")})).toBeDisabled(),await v(r.onChange).not.toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
