import{j as n,i as t,r as C}from"./iframe-CWT8Fsp-.js";import{c as I}from"./faceted-filter-CNsBlfBy.js";import{N as w}from"./numeric-range-filter-acV-e7aK.js";import"./preload-helper-PPVm8Dsz.js";import"./badge-BWEWtrC1.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./cn-a2cGjBH1.js";import"./x-DAm-tIxv.js";import"./createLucideIcon-C4HzpD4h.js";import"./button-D3ngEmW2.js";import"./slot-BEEJjsKr.js";import"./useRender-DtjCEldY.js";import"./useRenderElement-C-4xE0Tj.js";import"./Indicator-QENL9Nbm.js";import"./Button-Br5MRwqy.js";import"./useButton-GmnsL-s4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-VsLsfPk5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BiXCc7YT.js";import"./checkbox-xKIrFO4p.js";import"./minus-DLYWGby_.js";import"./check-DdJnLVrJ.js";import"./CheckboxIndicator-WM33v4Vl.js";import"./useControlled-BnQv_GHH.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useBaseUiId-CO02bo3d.js";import"./reason-parts-CWbMNCow.js";import"./useSetFieldFocused-Dh1Mk4bI.js";import"./FieldItemContext-DZGdXXpJ.js";import"./useAriaLabelledBy-B7NjZk_n.js";import"./useValueChanged-VsjMvpcE.js";import"./useOpenChangeComplete-VHPLWzMe.js";import"./index-DgmKe9t2.js";import"./index-CWXQirQB.js";import"./useAnimationFrame-DQkhMjpF.js";import"./useOnMount-4Fe3eXBu.js";import"./useTransitionStatus-BGHBi9tQ.js";import"./dialog-6bcuyRGc.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DtaVsUcx.js";import"./overlay-events-C2v5YSm2.js";import"./as-child-button-CdD33pwj.js";import"./AlertDialogTrigger-xgkB_WVr.js";import"./DialogTrigger-BahD3W8N.js";import"./useOpenInteractionType-5-ghL4X7.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-MgtvuwX8.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-ynz4KxX4.js";import"./index-BIpmqs2k.js";import"./with-selector-BIjRgZQ-.js";import"./useValueAsRef-DDcj5vKZ.js";import"./FloatingRootStore-gQjdyyuN.js";import"./store-nevYmwNe.js";import"./composite-DrRmP47D.js";import"./inertValue-K5M7N8sp.js";import"./usePopupHandleStore-Cgamlkr_.js";import"./DialogRoot-D7Ztezum.js";import"./command-parts-CmAUwiVh.js";/* empty css                    */import"./field-presentation-DcgQTtcA.js";import"./Input-CWzu3Ove.js";import"./search-DYdXk0cQ.js";import"./popover-_GQ-dtL3.js";import"./overlay-anchored-Cd4lOIM_.js";import"./numeric-defaults-Da8AK_45.js";import"./TooltipProvider-DUvlrGN9.js";import"./safePolygon-FcpdVg_Z.js";import"./useFocus-CigDy9W_.js";import"./FloatingPortalLite-C_hCUef9.js";import"./usePositioner-B_5HIfZd.js";import"./DirectionContext-D4Bhp0so.js";import"./PopoverPopup-D03DnROs.js";import"./useTriggerFocusGuards-BT5PwDdb.js";import"./useTriggerSwitchTransition-DoLxlsVc.js";import"./useAnchoredPopupScrollLock-B9HpiL2C.js";import"./ToolbarRootContext-DcQBLkj3.js";import"./PreviewCardPopup-DSYZCEUI.js";import"./use-group-length-6pW5wUX0.js";import"./separator-DLeP1qBT.js";import"./Separator-DGJkxH0q.js";import"./accordion-CgN1fhgd.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-zHjgDkDU.js";import"./CompositeList-losIYe83.js";import"./useCompositeListItem-DWGyajHe.js";import"./useCollapsiblePanel-DtJq1N_T.js";import"./active-filters-CgJQ5kf7.js";import"./chevron-down-BizF1Cs9.js";import"./useTranslation-CnIGzZmF.js";import"./circle-x-DIxogs5T.js";import"./circle-plus-C-xsw1bt.js";import"./input-BhAaqIPs.js";const{expect:v,fn:R,userEvent:f,within:U}=__STORYBOOK_MODULE_TEST__;function x({value:e,onChange:r,...i}){const[y,a]=C.useState(e);C.useEffect(()=>{a(e)},[e]);const E=S=>{a(S),r(S)},h=n.jsx(w,{...i,value:y,onChange:E});return i.layout==="sidebar"?n.jsx(F,{title:i.sectionValue??i.title??"",children:h}):h}function F({title:e,children:r}){return n.jsx("div",{className:"pf-story-data-grid-numeric-range-filter-filter-frame",children:n.jsx(I,{defaultOpen:[e],children:r})})}const xe={title:"Components/Data Display/Data Grid/Internals/NumericRangeFilter",id:"design-system-data-table-numericrangefilter",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx`. Its source is `src/design-system/components/data-table/components/filters/numeric/numeric-range-filter.tsx`; the usage notes below describe the original. Numeric range filter chip for table toolbars. The trigger shows a '≥ min', '≤ max' or 'min - max' Badge and an XCircle clear control once active; the Popover holds Min and Max number Inputs (step 0.01) with Reset and Apply buttons. An inverted range marks Max invalid and blocks submission until corrected. Used by 2 files, twice per Ingredients toolbar for the USD and EUR cost ranges (src/modules/Ingredients/IngredientsList/IngredientsTable/IngredientsChildren.tsx). Source: src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx."}}},args:{onChange:R()},argTypes:{title:{control:"text"},value:{control:"object",description:"{ min?: string; max?: string }"},layout:{control:"inline-radio",options:["toolbar","sidebar"],description:"`toolbar` (default): chip + popover. `sidebar`: inline section of the left filter panel."},sectionValue:{control:"text",description:"Accordion item value of the sidebar section; defaults to the title."}},render:e=>n.jsx(x,{...e})},o={args:{title:t.t("ingredients:filters.costUS.title"),value:{}}},s={args:{title:t.t("ingredients:filters.costEU.title"),value:{}}},m={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}}},l={args:{title:t.t("ingredients:filters.costUS.title"),value:{max:"10"}}},c={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"}}},p={args:{title:void 0,value:{min:"1",max:"5"}}},d={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}},render:e=>n.jsxs("div",{className:"pf-story-data-grid-numeric-range-filter-actions",children:[n.jsx(x,{...e}),n.jsx(x,{title:t.t("ingredients:filters.costEU.title"),value:{},onChange:e.onChange})]})},u={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"}},g={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e);await f.click(i.getByRole("button",{name:t.t("common:table.filter.clearFilter",{title:r.title})})),await v(r.onChange).toHaveBeenCalledWith({min:void 0,max:void 0})}},b={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e),y=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.minLabel")}),a=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.maxLabel")});await f.type(y,"20"),await f.type(a,"10{Enter}"),await v(a).toHaveAttribute("aria-invalid","true"),await v(a).toHaveAccessibleDescription(t.t("common:table.numericFilter.rangeInvalid")),await v(i.getByRole("button",{name:t.t("common:buttons.apply")})).toBeDisabled(),await v(r.onChange).not.toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
