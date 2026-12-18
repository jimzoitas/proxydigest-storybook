import{j as n,i as t,r as C}from"./iframe-BpFKmz7z.js";import{c as I}from"./faceted-filter-CsagUFsd.js";import{N as w}from"./numeric-range-filter-DVwSl4Gr.js";import"./preload-helper-PPVm8Dsz.js";import"./badge-BFtqKWfu.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./cn-a2cGjBH1.js";import"./x-BtUMLwYv.js";import"./createLucideIcon-BDbBdcHb.js";import"./button-BaBq9nve.js";import"./slot-B7BLI3ea.js";import"./useRender-Bjrjcuyc.js";import"./useRenderElement-BMpKdsTn.js";import"./Indicator-CLoMpOeu.js";import"./Button-C5VpyF7Y.js";import"./useButton-WPJiEmu4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-wePfY-jZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CjRdXuYM.js";import"./checkbox-XCC50JCt.js";import"./minus-CQJqIAIH.js";import"./check-DPBHXsiY.js";import"./CheckboxIndicator-gsa-LJ0S.js";import"./useControlled-CCrBeDcV.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useBaseUiId-CBfEQRG-.js";import"./reason-parts-BymtMScj.js";import"./useSetFieldFocused-aPyELQ3q.js";import"./FieldItemContext-7JNAliEB.js";import"./useAriaLabelledBy-BDli_J4C.js";import"./useValueChanged-xSxq7zk2.js";import"./useOpenChangeComplete-ecK3Hvtz.js";import"./index-BjaLWxHi.js";import"./index-B71ZDfNh.js";import"./useAnimationFrame-CvOhL4WE.js";import"./useOnMount-Mi5DRSMw.js";import"./useTransitionStatus-BbSL-QeV.js";import"./dialog-Ck5e7kjg.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BinCvWyo.js";import"./overlay-events-D8lqNvd7.js";import"./as-child-button-D-XwoxmC.js";import"./AlertDialogTrigger-b8R9IlwC.js";import"./DialogTrigger-umfqBIgN.js";import"./useOpenInteractionType-TGPWbrjL.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-Ck53_DJh.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-CA8wQtHp.js";import"./index-DloStiAj.js";import"./with-selector-DasNG362.js";import"./useValueAsRef-DYOmnyV6.js";import"./FloatingRootStore-DSNKSLWH.js";import"./store-D2ezIuTN.js";import"./composite-DrRmP47D.js";import"./inertValue-C2-LQu7N.js";import"./usePopupHandleStore-DIryhsKI.js";import"./DialogRoot-D4itSp16.js";import"./command-parts-DsCWZW8h.js";/* empty css                    */import"./field-presentation-CpFBH26D.js";import"./Input-5I4eeKn2.js";import"./search-Bm2KxJZv.js";import"./popover-Df_mW_KB.js";import"./overlay-anchored-B1kGDO9O.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-BxkHMMTL.js";import"./safePolygon-CBbHuj_k.js";import"./useFocus-Dq9-Qws7.js";import"./FloatingPortalLite-ChGnuEs4.js";import"./usePositioner-B7i3hDJU.js";import"./DirectionContext-DSKI1vgP.js";import"./PopoverPopup-CCWtH6G-.js";import"./useTriggerFocusGuards-D0_blpl-.js";import"./useTriggerSwitchTransition-qKDN0bhQ.js";import"./useAnchoredPopupScrollLock-DO46aT8q.js";import"./ToolbarRootContext-Dx5gX3Uu.js";import"./PreviewCardPopup-DObOA8Gl.js";import"./use-group-length-CuOTZhAT.js";import"./separator-DxKWEWBQ.js";import"./Separator-BHZ-vDwZ.js";import"./accordion-DfG6l9o1.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-C9NYW-0w.js";import"./CompositeList-gARvITnx.js";import"./useCompositeListItem-Dj5Bg2Uo.js";import"./useCollapsiblePanel-fcZnrPZn.js";import"./active-filters-DWaQ4rnD.js";import"./chevron-down-DgCYgmX1.js";import"./useTranslation-sizE0eQG.js";import"./circle-x-BI6EHSUP.js";import"./circle-plus-BZjd-4Cn.js";import"./input-QP2p9a6F.js";const{expect:v,fn:R,userEvent:f,within:U}=__STORYBOOK_MODULE_TEST__;function x({value:e,onChange:r,...i}){const[y,a]=C.useState(e);C.useEffect(()=>{a(e)},[e]);const E=S=>{a(S),r(S)},h=n.jsx(w,{...i,value:y,onChange:E});return i.layout==="sidebar"?n.jsx(F,{title:i.sectionValue??i.title??"",children:h}):h}function F({title:e,children:r}){return n.jsx("div",{className:"pf-story-data-grid-numeric-range-filter-filter-frame",children:n.jsx(I,{defaultOpen:[e],children:r})})}const xe={title:"Components/Data Display/Data Grid/Internals/NumericRangeFilter",id:"design-system-data-table-numericrangefilter",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx`. Its source is `src/design-system/components/data-table/components/filters/numeric/numeric-range-filter.tsx`; the usage notes below describe the original. Numeric range filter chip for table toolbars. The trigger shows a '≥ min', '≤ max' or 'min - max' Badge and an XCircle clear control once active; the Popover holds Min and Max number Inputs (step 0.01) with Reset and Apply buttons. An inverted range marks Max invalid and blocks submission until corrected. Used by 2 files, twice per Ingredients toolbar for the USD and EUR cost ranges (src/modules/Ingredients/IngredientsList/IngredientsTable/IngredientsChildren.tsx). Source: src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx."}}},args:{onChange:R()},argTypes:{title:{control:"text"},value:{control:"object",description:"{ min?: string; max?: string }"},layout:{control:"inline-radio",options:["toolbar","sidebar"],description:"`toolbar` (default): chip + popover. `sidebar`: inline section of the left filter panel."},sectionValue:{control:"text",description:"Accordion item value of the sidebar section; defaults to the title."}},render:e=>n.jsx(x,{...e})},o={args:{title:t.t("ingredients:filters.costUS.title"),value:{}}},s={args:{title:t.t("ingredients:filters.costEU.title"),value:{}}},m={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}}},l={args:{title:t.t("ingredients:filters.costUS.title"),value:{max:"10"}}},c={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"}}},p={args:{title:void 0,value:{min:"1",max:"5"}}},d={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}},render:e=>n.jsxs("div",{className:"pf-story-data-grid-numeric-range-filter-actions",children:[n.jsx(x,{...e}),n.jsx(x,{title:t.t("ingredients:filters.costEU.title"),value:{},onChange:e.onChange})]})},u={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"}},g={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e);await f.click(i.getByRole("button",{name:t.t("common:table.filter.clearFilter",{title:r.title})})),await v(r.onChange).toHaveBeenCalledWith({min:void 0,max:void 0})}},b={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e),y=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.minLabel")}),a=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.maxLabel")});await f.type(y,"20"),await f.type(a,"10{Enter}"),await v(a).toHaveAttribute("aria-invalid","true"),await v(a).toHaveAccessibleDescription(t.t("common:table.numericFilter.rangeInvalid")),await v(i.getByRole("button",{name:t.t("common:buttons.apply")})).toBeDisabled(),await v(r.onChange).not.toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
