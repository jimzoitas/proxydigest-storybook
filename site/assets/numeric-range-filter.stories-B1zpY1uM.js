import{j as n,i as t,r as C}from"./iframe-BOEnA8gr.js";import{c as I}from"./faceted-filter-CqtPf5Ue.js";import{N as w}from"./numeric-range-filter-B0RFkcSR.js";import"./preload-helper-PPVm8Dsz.js";import"./badge-DjU1vMhH.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./cn-a2cGjBH1.js";import"./x-BpE6lfdF.js";import"./createLucideIcon-DMGx33rr.js";import"./button-CFeJ3c8u.js";import"./slot-BS3ZGA8M.js";import"./useRender-DJHiO6IK.js";import"./useRenderElement-h5BbapaA.js";import"./Indicator-05eWfMhY.js";import"./Button-Jk_NCISu.js";import"./useButton-DZ9vHv8Z.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D73OTnL2.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-i4Tdq9sB.js";import"./checkbox-BmM3PgrI.js";import"./minus-hclWDXHD.js";import"./check-D0Ey9qcS.js";import"./CheckboxIndicator-SkdKn5zH.js";import"./useControlled-0yufnSq-.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useBaseUiId-DnvgBz_F.js";import"./reason-parts-DZtQRUWM.js";import"./useLabelableId-B0LLcxZP.js";import"./FieldItemContext-C9X2WLIs.js";import"./useAriaLabelledBy-C9xgUS7Y.js";import"./useValueChanged-C9zMJjVu.js";import"./useOpenChangeComplete-BjDIEvIK.js";import"./index-DYEBjiZI.js";import"./index-i-IDP5Na.js";import"./useAnimationFrame-BdnlagbB.js";import"./useOnMount-BAzAr9FD.js";import"./useTransitionStatus-DLmpZHM4.js";import"./dialog-DqDlwbut.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DNDgnACV.js";import"./overlay-events-8sfj5F6A.js";import"./as-child-button-DUyBrpn_.js";import"./AlertDialogTrigger-wfLd5ehL.js";import"./DialogTrigger-D69m7EZS.js";import"./useOpenInteractionType-hXqyQp1l.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CnkQ_kE5.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DfZQdiRv.js";import"./index-CNLsn1mY.js";import"./with-selector-CWrHTtvp.js";import"./useValueAsRef-DRlxwPWy.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BKFnX7Y7.js";import"./store-DKGUahIN.js";import"./composite-DrRmP47D.js";import"./inertValue-DYuFePXx.js";import"./usePopupHandleStore-DOF_4U4k.js";import"./DialogRoot-Dy0dcMHm.js";import"./command-parts-DMo4wJsw.js";/* empty css                    */import"./field-presentation-whLNgUcu.js";import"./Input-IzYwn0QF.js";import"./search-kAB6MrDA.js";import"./popover-8Jymzo89.js";import"./overlay-anchored-DmJq4NJm.js";import"./numeric-defaults-BpAJhb5R.js";import"./TooltipProvider-BWRzSlyJ.js";import"./safePolygon-DAVi2MpB.js";import"./useFocus-AHB-Mrul.js";import"./FloatingPortalLite-CtunEH4o.js";import"./usePositioner-CWU_wSfq.js";import"./DirectionContext-CYXgUp6p.js";import"./PopoverPopup-D8T26ktx.js";import"./useTriggerFocusGuards-DPlAbW1e.js";import"./useTriggerSwitchTransition-BERzQFvQ.js";import"./useAnchoredPopupScrollLock-rzDUO21t.js";import"./ToolbarRootContext-BCULaBA8.js";import"./PreviewCardPopup-Bzdtx-xc.js";import"./use-group-length-C56Ny6CO.js";import"./separator-TNIEpLTh.js";import"./Separator-B28j8L0L.js";import"./accordion-BESm2B3D.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-B_oKfACF.js";import"./CompositeList-BEEwGSE_.js";import"./useCompositeListItem-ePRC34sN.js";import"./useCollapsiblePanel-DTG8z4_R.js";import"./chevron-down-Cgew-SUt.js";import"./useTranslation-LFNquzw6.js";import"./circle-x-xpFqOj-t.js";import"./circle-plus-B_5RnZb8.js";import"./input-CDRHXEXf.js";const{expect:v,fn:R,userEvent:f,within:U}=__STORYBOOK_MODULE_TEST__;function x({value:e,onChange:r,...i}){const[y,a]=C.useState(e);C.useEffect(()=>{a(e)},[e]);const E=S=>{a(S),r(S)},h=n.jsx(w,{...i,value:y,onChange:E});return i.layout==="sidebar"?n.jsx(F,{title:i.sectionValue??i.title??"",children:h}):h}function F({title:e,children:r}){return n.jsx("div",{className:"pf-story-data-grid-numeric-range-filter-filter-frame",children:n.jsx(I,{defaultOpen:[e],children:r})})}const xe={title:"Components/Data Display/Data Grid/Internals/NumericRangeFilter",id:"design-system-data-table-numericrangefilter",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx`. Its source is `src/design-system/components/data-table/components/filters/numeric/numeric-range-filter.tsx`; the usage notes below describe the original. Numeric range filter chip for table toolbars. The trigger shows a '≥ min', '≤ max' or 'min - max' Badge and an XCircle clear control once active; the Popover holds Min and Max number Inputs (step 0.01) with Reset and Apply buttons. An inverted range marks Max invalid and blocks submission until corrected. Used by 2 files, twice per Ingredients toolbar for the USD and EUR cost ranges (src/modules/Ingredients/IngredientsList/IngredientsTable/IngredientsChildren.tsx). Source: src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx."}}},args:{onChange:R()},argTypes:{title:{control:"text"},value:{control:"object",description:"{ min?: string; max?: string }"},layout:{control:"inline-radio",options:["toolbar","sidebar"],description:"`toolbar` (default): chip + popover. `sidebar`: inline section of the left filter panel."},sectionValue:{control:"text",description:"Accordion item value of the sidebar section; defaults to the title."}},render:e=>n.jsx(x,{...e})},o={args:{title:t.t("ingredients:filters.costUS.title"),value:{}}},s={args:{title:t.t("ingredients:filters.costEU.title"),value:{}}},m={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}}},l={args:{title:t.t("ingredients:filters.costUS.title"),value:{max:"10"}}},c={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"}}},p={args:{title:void 0,value:{min:"1",max:"5"}}},d={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}},render:e=>n.jsxs("div",{className:"pf-story-data-grid-numeric-range-filter-actions",children:[n.jsx(x,{...e}),n.jsx(x,{title:t.t("ingredients:filters.costEU.title"),value:{},onChange:e.onChange})]})},u={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"}},g={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e);await f.click(i.getByRole("button",{name:t.t("common:table.filter.clearFilter",{title:r.title})})),await v(r.onChange).toHaveBeenCalledWith({min:void 0,max:void 0})}},b={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e),y=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.minLabel")}),a=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.maxLabel")});await f.type(y,"20"),await f.type(a,"10{Enter}"),await v(a).toHaveAttribute("aria-invalid","true"),await v(a).toHaveAccessibleDescription(t.t("common:table.numericFilter.rangeInvalid")),await v(i.getByRole("button",{name:t.t("common:buttons.apply")})).toBeDisabled(),await v(r.onChange).not.toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
