import{j as n,i as t,r as C}from"./iframe-C_NajCmv.js";import{c as I}from"./faceted-filter-DNQNGTlB.js";import{N as w}from"./numeric-range-filter-BtvFhyE5.js";import"./preload-helper-PPVm8Dsz.js";import"./badge-DfW6W6X9.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./cn-a2cGjBH1.js";import"./x-BYt69wnI.js";import"./createLucideIcon-ByL-zeXo.js";import"./button-CAZpDB33.js";import"./slot-BWZkYnoK.js";import"./useRender-BljVlRtP.js";import"./useRenderElement-Oky_yZGk.js";import"./Indicator-BjOqzFMH.js";import"./Button-BS5N4hD0.js";import"./useButton-BfMGQ_qT.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Bj64rDrn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-EaYISQpa.js";import"./checkbox-Cs_X3oSA.js";import"./minus-BkVD833g.js";import"./check-BrgJQX22.js";import"./CheckboxIndicator-B9gWDfUu.js";import"./useControlled-DNtk2p5N.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useBaseUiId-D_BajZXG.js";import"./reason-parts-j7CBh-oR.js";import"./useSetFieldFocused-DTkq8-tc.js";import"./FieldItemContext-bPtK5pQV.js";import"./useAriaLabelledBy-CYaL7n7e.js";import"./useValueChanged-Ckbowpbr.js";import"./useOpenChangeComplete-Dh_an8cN.js";import"./index-CS6ffT-t.js";import"./index-VV9ZD8Pt.js";import"./useAnimationFrame-Bz7C0rTf.js";import"./useOnMount-C2vAr-ka.js";import"./useTransitionStatus-C31eigT1.js";import"./dialog-C1MUGbD4.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DTFbNRvp.js";import"./overlay-events-CT-Ih2KT.js";import"./as-child-button-CgUH1-1W.js";import"./AlertDialogTrigger-DkHTEYug.js";import"./DialogTrigger-BsMhXNG2.js";import"./useOpenInteractionType-CZGIxFvd.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-D1FrifUv.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-AoiImyjh.js";import"./index-CcbTaWZo.js";import"./with-selector-DZhfx1XJ.js";import"./useValueAsRef-QHKzMfH4.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-Bvjnv4X8.js";import"./store-B0fGSfLv.js";import"./composite-DrRmP47D.js";import"./inertValue-DsPTeTQ3.js";import"./usePopupHandleStore-BP_EayYV.js";import"./DialogRoot-DNquqssm.js";import"./command-parts-BvZwoxA4.js";/* empty css                    */import"./field-presentation-vpeWAS0s.js";import"./Input-Dq2VtTyZ.js";import"./search-1wynd9nf.js";import"./popover-DdSUXk7F.js";import"./overlay-anchored-D3Zts6NB.js";import"./numeric-defaults-RYMSUR0g.js";import"./TooltipProvider-BRIhHmOY.js";import"./safePolygon-BDTHIObP.js";import"./useFocus-RQnf9PLX.js";import"./FloatingPortalLite-Db8jg2R2.js";import"./usePositioner-CSs8aGmG.js";import"./DirectionContext-sU5yFv96.js";import"./PopoverPopup-7VIGOUE8.js";import"./useTriggerFocusGuards-DQ522134.js";import"./useTriggerSwitchTransition-ilO0ZESH.js";import"./useAnchoredPopupScrollLock-5OtsMAjx.js";import"./ToolbarRootContext-kLoJlMCJ.js";import"./PreviewCardPopup-BYwby8Fl.js";import"./use-group-length-iHOWXoNs.js";import"./separator-zHWr4aJf.js";import"./Separator-CO_aQLDA.js";import"./accordion-CIkmGr24.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-jT2iWUVx.js";import"./CompositeList-BSdsNehq.js";import"./useCompositeListItem-LJxCZtbT.js";import"./useCollapsiblePanel-xYi1Gj9-.js";import"./active-filters-Crw4bLcB.js";import"./chevron-down-CjH_bgPB.js";import"./useTranslation-BpiV2z6-.js";import"./circle-x-DPdA8kPp.js";import"./circle-plus-BQPEzBTy.js";import"./input-D_b0SzEp.js";const{expect:v,fn:R,userEvent:f,within:U}=__STORYBOOK_MODULE_TEST__;function x({value:e,onChange:r,...i}){const[y,a]=C.useState(e);C.useEffect(()=>{a(e)},[e]);const E=S=>{a(S),r(S)},h=n.jsx(w,{...i,value:y,onChange:E});return i.layout==="sidebar"?n.jsx(F,{title:i.sectionValue??i.title??"",children:h}):h}function F({title:e,children:r}){return n.jsx("div",{className:"pf-story-data-grid-numeric-range-filter-filter-frame",children:n.jsx(I,{defaultOpen:[e],children:r})})}const he={title:"Components/Data Display/Data Grid/Internals/NumericRangeFilter",id:"design-system-data-table-numericrangefilter",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx`. Its source is `src/design-system/components/data-table/components/filters/numeric/numeric-range-filter.tsx`; the usage notes below describe the original. Numeric range filter chip for table toolbars. The trigger shows a '≥ min', '≤ max' or 'min - max' Badge and an XCircle clear control once active; the Popover holds Min and Max number Inputs (step 0.01) with Reset and Apply buttons. An inverted range marks Max invalid and blocks submission until corrected. Used by 2 files, twice per Ingredients toolbar for the USD and EUR cost ranges (src/modules/Ingredients/IngredientsList/IngredientsTable/IngredientsChildren.tsx). Source: src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx."}}},args:{onChange:R()},argTypes:{title:{control:"text"},value:{control:"object",description:"{ min?: string; max?: string }"},layout:{control:"inline-radio",options:["toolbar","sidebar"],description:"`toolbar` (default): chip + popover. `sidebar`: inline section of the left filter panel."},sectionValue:{control:"text",description:"Accordion item value of the sidebar section; defaults to the title."}},render:e=>n.jsx(x,{...e})},o={args:{title:t.t("ingredients:filters.costUS.title"),value:{}}},s={args:{title:t.t("ingredients:filters.costEU.title"),value:{}}},m={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}}},l={args:{title:t.t("ingredients:filters.costUS.title"),value:{max:"10"}}},c={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"}}},p={args:{title:void 0,value:{min:"1",max:"5"}}},d={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}},render:e=>n.jsxs("div",{className:"pf-story-data-grid-numeric-range-filter-actions",children:[n.jsx(x,{...e}),n.jsx(x,{title:t.t("ingredients:filters.costEU.title"),value:{},onChange:e.onChange})]})},u={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"}},g={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e);await f.click(i.getByRole("button",{name:t.t("common:table.filter.clearFilter",{title:r.title})})),await v(r.onChange).toHaveBeenCalledWith({min:void 0,max:void 0})}},b={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e),y=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.minLabel")}),a=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.maxLabel")});await f.type(y,"20"),await f.type(a,"10{Enter}"),await v(a).toHaveAttribute("aria-invalid","true"),await v(a).toHaveAccessibleDescription(t.t("common:table.numericFilter.rangeInvalid")),await v(i.getByRole("button",{name:t.t("common:buttons.apply")})).toBeDisabled(),await v(r.onChange).not.toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
