import{j as n,i as t,r as C}from"./iframe-CBFBASTT.js";import{c as I}from"./faceted-filter-Cv4gJgQf.js";import{N as w}from"./numeric-range-filter-CvccZqKV.js";import"./preload-helper-PPVm8Dsz.js";import"./badge-DkrQiZrY.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./cn-a2cGjBH1.js";import"./x-ClNCIP4W.js";import"./createLucideIcon-CLSovulM.js";import"./button-CGZBP7Ks.js";import"./slot-CpcNcIR8.js";import"./useRender-Dl2fNLBo.js";import"./useRenderElement-D0RNHffh.js";import"./Indicator-BShSLZyX.js";import"./Button-7ZP8TOii.js";import"./useButton-C7LhZ1wn.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Coo2ZGp-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DaAvVsAs.js";import"./checkbox-B043UlWq.js";import"./minus-Cp_ipAmP.js";import"./check-4P9KRppw.js";import"./CheckboxIndicator-DAZYKVK3.js";import"./useControlled-u-ZUXr4o.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useBaseUiId-WLWqp5mb.js";import"./reason-parts-Db9EcnzK.js";import"./useSetFieldFocused-B2lpmqMl.js";import"./FieldItemContext-D9qL5nYC.js";import"./useAriaLabelledBy-t-cxZRDS.js";import"./useValueChanged-BLDkH38B.js";import"./useOpenChangeComplete-D7HkGxRA.js";import"./index-DkjV9x0V.js";import"./index-C0LP1Lar.js";import"./useAnimationFrame-CI5C8O8l.js";import"./useOnMount-sxZUuf2z.js";import"./useTransitionStatus-BlrcH0f8.js";import"./dialog-BqK92j7S.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DSnhe484.js";import"./overlay-events-BdxYU0Rt.js";import"./as-child-button-DEnazYjz.js";import"./AlertDialogTrigger-LQZGB9xh.js";import"./DialogTrigger-nL2Ju6hg.js";import"./useOpenInteractionType-CAj_N_Zk.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-7RhhU_wR.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-ByXrNI9n.js";import"./index-DX_AmNoy.js";import"./with-selector-DRq93-o4.js";import"./useValueAsRef-O51JXI4l.js";import"./FloatingRootStore-B_lrpcYk.js";import"./store-eSj2gryD.js";import"./composite-DrRmP47D.js";import"./inertValue-DYqCGM5y.js";import"./usePopupHandleStore-DZSTibqD.js";import"./DialogRoot-BQ2M0FJ5.js";import"./command-parts-BOrzzLQp.js";/* empty css                    */import"./field-presentation-D4V_DdlC.js";import"./Input-dEjfK_65.js";import"./search-wXNqB2Ns.js";import"./popover-CMZP2ThT.js";import"./overlay-anchored-B1IehC2u.js";import"./numeric-defaults-Vreoz46H.js";import"./TooltipProvider-CcigYuOh.js";import"./safePolygon-jC_8czbS.js";import"./useFocus-egyOfxpG.js";import"./FloatingPortalLite-cQ3o8bat.js";import"./usePositioner-DS4RpLp3.js";import"./DirectionContext-GW0Lu9Zd.js";import"./PopoverPopup-B2CX1NIa.js";import"./useTriggerFocusGuards-OA6r1LJc.js";import"./useTriggerSwitchTransition-CncJfZgm.js";import"./useAnchoredPopupScrollLock-ZkkGPjVM.js";import"./ToolbarRootContext-B8ycHO8G.js";import"./PreviewCardPopup-LW2l0G0C.js";import"./use-group-length-CmefRxpw.js";import"./separator-Den3fTGm.js";import"./Separator-QYho3VTn.js";import"./accordion-B5rRb2l5.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-ByTqisT3.js";import"./CompositeList-sua_wDc8.js";import"./useCompositeListItem-n_Ttc3gs.js";import"./useCollapsiblePanel-HiQjvXBB.js";import"./active-filters-BWhPRRgg.js";import"./chevron-down-BkhA2iKK.js";import"./useTranslation-Bfb2UJ9U.js";import"./circle-x-BPYa5Zwz.js";import"./circle-plus-CCjP1UGF.js";import"./input-B5f9oxuK.js";const{expect:v,fn:R,userEvent:f,within:U}=__STORYBOOK_MODULE_TEST__;function x({value:e,onChange:r,...i}){const[y,a]=C.useState(e);C.useEffect(()=>{a(e)},[e]);const E=S=>{a(S),r(S)},h=n.jsx(w,{...i,value:y,onChange:E});return i.layout==="sidebar"?n.jsx(F,{title:i.sectionValue??i.title??"",children:h}):h}function F({title:e,children:r}){return n.jsx("div",{className:"pf-story-data-grid-numeric-range-filter-filter-frame",children:n.jsx(I,{defaultOpen:[e],children:r})})}const xe={title:"Components/Data Display/Data Grid/Internals/NumericRangeFilter",id:"design-system-data-table-numericrangefilter",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx`. Its source is `src/design-system/components/data-table/components/filters/numeric/numeric-range-filter.tsx`; the usage notes below describe the original. Numeric range filter chip for table toolbars. The trigger shows a '≥ min', '≤ max' or 'min - max' Badge and an XCircle clear control once active; the Popover holds Min and Max number Inputs (step 0.01) with Reset and Apply buttons. An inverted range marks Max invalid and blocks submission until corrected. Used by 2 files, twice per Ingredients toolbar for the USD and EUR cost ranges (src/modules/Ingredients/IngredientsList/IngredientsTable/IngredientsChildren.tsx). Source: src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx."}}},args:{onChange:R()},argTypes:{title:{control:"text"},value:{control:"object",description:"{ min?: string; max?: string }"},layout:{control:"inline-radio",options:["toolbar","sidebar"],description:"`toolbar` (default): chip + popover. `sidebar`: inline section of the left filter panel."},sectionValue:{control:"text",description:"Accordion item value of the sidebar section; defaults to the title."}},render:e=>n.jsx(x,{...e})},o={args:{title:t.t("ingredients:filters.costUS.title"),value:{}}},s={args:{title:t.t("ingredients:filters.costEU.title"),value:{}}},m={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}}},l={args:{title:t.t("ingredients:filters.costUS.title"),value:{max:"10"}}},c={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"}}},p={args:{title:void 0,value:{min:"1",max:"5"}}},d={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}},render:e=>n.jsxs("div",{className:"pf-story-data-grid-numeric-range-filter-actions",children:[n.jsx(x,{...e}),n.jsx(x,{title:t.t("ingredients:filters.costEU.title"),value:{},onChange:e.onChange})]})},u={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"}},g={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e);await f.click(i.getByRole("button",{name:t.t("common:table.filter.clearFilter",{title:r.title})})),await v(r.onChange).toHaveBeenCalledWith({min:void 0,max:void 0})}},b={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e),y=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.minLabel")}),a=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.maxLabel")});await f.type(y,"20"),await f.type(a,"10{Enter}"),await v(a).toHaveAttribute("aria-invalid","true"),await v(a).toHaveAccessibleDescription(t.t("common:table.numericFilter.rangeInvalid")),await v(i.getByRole("button",{name:t.t("common:buttons.apply")})).toBeDisabled(),await v(r.onChange).not.toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
