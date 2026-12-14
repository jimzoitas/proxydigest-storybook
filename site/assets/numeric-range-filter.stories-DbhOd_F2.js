import{j as n,i as t,r as C}from"./iframe-C8-gJaEX.js";import{c as I}from"./faceted-filter-BndczIZE.js";import{N as w}from"./numeric-range-filter-D4rxMk5K.js";import"./preload-helper-PPVm8Dsz.js";import"./badge-Cs6VytuV.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./cn-a2cGjBH1.js";import"./x-CYfA23tJ.js";import"./createLucideIcon-8jEwiKCC.js";import"./button-P4nUxHTP.js";import"./slot-G-Gwi5RP.js";import"./useRender-DjXjySLk.js";import"./useRenderElement-B1a987xY.js";import"./Indicator-C8VcmaCg.js";import"./Button-DTfcq8G5.js";import"./useButton-B-Jk93wF.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DfSILjYj.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BSh8P0KM.js";import"./checkbox-CEgKVAVZ.js";import"./minus-DeTDRvhX.js";import"./check-BJrQ-w9e.js";import"./CheckboxIndicator-C0s5JuCS.js";import"./useControlled-B2KuxWTF.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useBaseUiId-DoaJYOxc.js";import"./reason-parts-DGgv2k_x.js";import"./useSetFieldFocused-C2LDFymF.js";import"./FieldItemContext-BWc6H-jf.js";import"./useAriaLabelledBy-DV8VZTNM.js";import"./useValueChanged-C8rstfQA.js";import"./useOpenChangeComplete-BYy_H8Dt.js";import"./index-CY1VfF92.js";import"./index-DWnbFTBu.js";import"./useAnimationFrame-C91Kt0Oq.js";import"./useOnMount-DbkGkVlj.js";import"./useTransitionStatus-igc8mYTs.js";import"./dialog-DtWI299X.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CodH2tOF.js";import"./overlay-events-BlPyVoTv.js";import"./as-child-button-4wSTbuLs.js";import"./AlertDialogTrigger-Dm7UJxL3.js";import"./DialogTrigger-wyOy48l9.js";import"./useOpenInteractionType-CnZhw9cq.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-x_5MXzUm.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DVQ3BbnG.js";import"./index-IZJcfvwc.js";import"./with-selector-BSTh95Tu.js";import"./useValueAsRef-Br9c4tah.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BcWtts7K.js";import"./store-DnEWBaYv.js";import"./composite-DrRmP47D.js";import"./inertValue-CKBTbzpn.js";import"./usePopupHandleStore-COrpx1j8.js";import"./DialogRoot-B7Fuo1GG.js";import"./command-parts-Cnn-asKB.js";/* empty css                    */import"./field-presentation-CzG5XUt6.js";import"./Input-Cqre5sHM.js";import"./search-DvhoEhN3.js";import"./popover-yRHIzO1c.js";import"./overlay-anchored-DD8oGP7V.js";import"./numeric-defaults-Cin2B-GS.js";import"./TooltipProvider-C5IA-PWR.js";import"./safePolygon-f_1AMAds.js";import"./useFocus-KjNvwvxi.js";import"./FloatingPortalLite-BZZ3WTem.js";import"./usePositioner-CDN0LUUI.js";import"./DirectionContext-BNuQJnqc.js";import"./PopoverPopup-DeC5YzAm.js";import"./useTriggerFocusGuards-LmcNM_Eb.js";import"./useTriggerSwitchTransition-D3EsQ8mU.js";import"./useAnchoredPopupScrollLock-zxijG4XG.js";import"./ToolbarRootContext-DQ-76esz.js";import"./PreviewCardPopup-9gzQCIV2.js";import"./use-group-length-CQ6LVuU9.js";import"./separator-DHKoztt0.js";import"./Separator-rqtxDHT_.js";import"./accordion-DtNXD5jf.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-Dpv49BI0.js";import"./CompositeList-DsqYwirn.js";import"./useCompositeListItem-B62vAZ1N.js";import"./useCollapsiblePanel-DoI3nmaM.js";import"./active-filters-BIqpu2I-.js";import"./chevron-down-B6cFB8Ga.js";import"./useTranslation-HCiDiT2d.js";import"./circle-x-CWIz35oq.js";import"./circle-plus-5LcB35ui.js";import"./input-Bq9d9s_H.js";const{expect:v,fn:R,userEvent:f,within:U}=__STORYBOOK_MODULE_TEST__;function x({value:e,onChange:r,...i}){const[y,a]=C.useState(e);C.useEffect(()=>{a(e)},[e]);const E=S=>{a(S),r(S)},h=n.jsx(w,{...i,value:y,onChange:E});return i.layout==="sidebar"?n.jsx(F,{title:i.sectionValue??i.title??"",children:h}):h}function F({title:e,children:r}){return n.jsx("div",{className:"pf-story-data-grid-numeric-range-filter-filter-frame",children:n.jsx(I,{defaultOpen:[e],children:r})})}const he={title:"Components/Data Display/Data Grid/Internals/NumericRangeFilter",id:"design-system-data-table-numericrangefilter",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx`. Its source is `src/design-system/components/data-table/components/filters/numeric/numeric-range-filter.tsx`; the usage notes below describe the original. Numeric range filter chip for table toolbars. The trigger shows a '≥ min', '≤ max' or 'min - max' Badge and an XCircle clear control once active; the Popover holds Min and Max number Inputs (step 0.01) with Reset and Apply buttons. An inverted range marks Max invalid and blocks submission until corrected. Used by 2 files, twice per Ingredients toolbar for the USD and EUR cost ranges (src/modules/Ingredients/IngredientsList/IngredientsTable/IngredientsChildren.tsx). Source: src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx."}}},args:{onChange:R()},argTypes:{title:{control:"text"},value:{control:"object",description:"{ min?: string; max?: string }"},layout:{control:"inline-radio",options:["toolbar","sidebar"],description:"`toolbar` (default): chip + popover. `sidebar`: inline section of the left filter panel."},sectionValue:{control:"text",description:"Accordion item value of the sidebar section; defaults to the title."}},render:e=>n.jsx(x,{...e})},o={args:{title:t.t("ingredients:filters.costUS.title"),value:{}}},s={args:{title:t.t("ingredients:filters.costEU.title"),value:{}}},m={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}}},l={args:{title:t.t("ingredients:filters.costUS.title"),value:{max:"10"}}},c={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"}}},p={args:{title:void 0,value:{min:"1",max:"5"}}},d={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}},render:e=>n.jsxs("div",{className:"pf-story-data-grid-numeric-range-filter-actions",children:[n.jsx(x,{...e}),n.jsx(x,{title:t.t("ingredients:filters.costEU.title"),value:{},onChange:e.onChange})]})},u={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"}},g={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e);await f.click(i.getByRole("button",{name:t.t("common:table.filter.clearFilter",{title:r.title})})),await v(r.onChange).toHaveBeenCalledWith({min:void 0,max:void 0})}},b={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e),y=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.minLabel")}),a=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.maxLabel")});await f.type(y,"20"),await f.type(a,"10{Enter}"),await v(a).toHaveAttribute("aria-invalid","true"),await v(a).toHaveAccessibleDescription(t.t("common:table.numericFilter.rangeInvalid")),await v(i.getByRole("button",{name:t.t("common:buttons.apply")})).toBeDisabled(),await v(r.onChange).not.toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
