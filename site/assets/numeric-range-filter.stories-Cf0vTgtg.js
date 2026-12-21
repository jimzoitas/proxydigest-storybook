import{j as n,i as t,r as C}from"./iframe-D-7bNzFQ.js";import{c as I}from"./faceted-filter-BXZd-4ht.js";import{N as w}from"./numeric-range-filter-BK7zVHKS.js";import"./preload-helper-PPVm8Dsz.js";import"./badge-7gGnAQty.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./cn-a2cGjBH1.js";import"./x-DOz2VtnZ.js";import"./createLucideIcon-DlZ9xp8i.js";import"./button-Cp9SKj3S.js";import"./slot-DzFPblhH.js";import"./useRender-84WCNqX4.js";import"./useRenderElement-DZvVul5M.js";import"./Indicator-BocAtJXF.js";import"./Button-riEBxgSm.js";import"./useButton-CynFp1VN.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-B-YYriIZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DEQQn7Lk.js";import"./checkbox-BYFE1SPe.js";import"./minus-DT34aLif.js";import"./check-DbvuT-UL.js";import"./CheckboxIndicator-D81IHu7W.js";import"./useControlled-Ch_Vi2IA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useBaseUiId-wX45ayG6.js";import"./reason-parts-CEISLJPp.js";import"./useSetFieldFocused-CnC3aJjz.js";import"./FieldItemContext-DqYRm84p.js";import"./useAriaLabelledBy-Db_2M7rz.js";import"./useValueChanged-Du7fnKRv.js";import"./useOpenChangeComplete-B-hid6yJ.js";import"./index-Q_wDmxOh.js";import"./index-BTfDaife.js";import"./useAnimationFrame-i1sXnJGl.js";import"./useOnMount-CX_fv4g4.js";import"./useTransitionStatus-DQ4zB358.js";import"./dialog-BnHPWTjd.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BXadlFf5.js";import"./overlay-events-DCTMJg9w.js";import"./as-child-button-CgM-QRVZ.js";import"./AlertDialogTrigger-Dh3hNu8N.js";import"./DialogTrigger-DBWFH0NZ.js";import"./useOpenInteractionType-CvXfC-z3.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-AFqO6kWS.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-Bk2TYOsI.js";import"./index-DC3BF6aX.js";import"./with-selector-BiZI3JDW.js";import"./useValueAsRef-C1TJ-IiA.js";import"./FloatingRootStore-CNGz27Ui.js";import"./store-hl5H9Bky.js";import"./composite-DrRmP47D.js";import"./inertValue-B00rISMg.js";import"./usePopupHandleStore-eGZD_b0j.js";import"./DialogRoot-iSN397FS.js";import"./command-parts-C1osRHLO.js";/* empty css                    */import"./field-presentation-DyoDyHwY.js";import"./Input-C0WlD6gr.js";import"./search-BBhorvtW.js";import"./popover-DQ0tLNAE.js";import"./overlay-anchored-oHcua7hA.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-DLRnNgFH.js";import"./safePolygon-Dlgv2jT5.js";import"./useFocus-Bz8EPw-T.js";import"./FloatingPortalLite-B2JLTiCe.js";import"./usePositioner-BWW0UJjz.js";import"./DirectionContext-DFGte4C7.js";import"./PopoverPopup-PTZWcY2T.js";import"./useTriggerFocusGuards-MsqbTLne.js";import"./useTriggerSwitchTransition-CfX6FYg5.js";import"./useAnchoredPopupScrollLock-B9fcsi8O.js";import"./ToolbarRootContext-P6XQA03i.js";import"./PreviewCardPopup-DNmMdJjz.js";import"./use-group-length-BLrlSJls.js";import"./separator-D-UGSSwG.js";import"./Separator-C8eb8PyJ.js";import"./accordion-CXsbkjDp.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-ChlnBkx4.js";import"./CompositeList-D_IcZqc_.js";import"./useCompositeListItem-DLzv6xEB.js";import"./useCollapsiblePanel-dSA9azVC.js";import"./active-filters-D0y3Hbw0.js";import"./chevron-down-D9742F15.js";import"./useTranslation-D2RWrjjX.js";import"./circle-x-DuTYmX5n.js";import"./circle-plus-BkXd6W3k.js";import"./input-j1zQR_IG.js";const{expect:v,fn:R,userEvent:f,within:U}=__STORYBOOK_MODULE_TEST__;function x({value:e,onChange:r,...i}){const[y,a]=C.useState(e);C.useEffect(()=>{a(e)},[e]);const E=S=>{a(S),r(S)},h=n.jsx(w,{...i,value:y,onChange:E});return i.layout==="sidebar"?n.jsx(F,{title:i.sectionValue??i.title??"",children:h}):h}function F({title:e,children:r}){return n.jsx("div",{className:"pf-story-data-grid-numeric-range-filter-filter-frame",children:n.jsx(I,{defaultOpen:[e],children:r})})}const xe={title:"Components/Data Display/Data Grid/Internals/NumericRangeFilter",id:"design-system-data-table-numericrangefilter",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx`. Its source is `src/design-system/components/data-table/components/filters/numeric/numeric-range-filter.tsx`; the usage notes below describe the original. Numeric range filter chip for table toolbars. The trigger shows a '≥ min', '≤ max' or 'min - max' Badge and an XCircle clear control once active; the Popover holds Min and Max number Inputs (step 0.01) with Reset and Apply buttons. An inverted range marks Max invalid and blocks submission until corrected. Used by 2 files, twice per Ingredients toolbar for the USD and EUR cost ranges (src/modules/Ingredients/IngredientsList/IngredientsTable/IngredientsChildren.tsx). Source: src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx."}}},args:{onChange:R()},argTypes:{title:{control:"text"},value:{control:"object",description:"{ min?: string; max?: string }"},layout:{control:"inline-radio",options:["toolbar","sidebar"],description:"`toolbar` (default): chip + popover. `sidebar`: inline section of the left filter panel."},sectionValue:{control:"text",description:"Accordion item value of the sidebar section; defaults to the title."}},render:e=>n.jsx(x,{...e})},o={args:{title:t.t("ingredients:filters.costUS.title"),value:{}}},s={args:{title:t.t("ingredients:filters.costEU.title"),value:{}}},m={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}}},l={args:{title:t.t("ingredients:filters.costUS.title"),value:{max:"10"}}},c={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"}}},p={args:{title:void 0,value:{min:"1",max:"5"}}},d={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}},render:e=>n.jsxs("div",{className:"pf-story-data-grid-numeric-range-filter-actions",children:[n.jsx(x,{...e}),n.jsx(x,{title:t.t("ingredients:filters.costEU.title"),value:{},onChange:e.onChange})]})},u={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"}},g={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e);await f.click(i.getByRole("button",{name:t.t("common:table.filter.clearFilter",{title:r.title})})),await v(r.onChange).toHaveBeenCalledWith({min:void 0,max:void 0})}},b={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e),y=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.minLabel")}),a=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.maxLabel")});await f.type(y,"20"),await f.type(a,"10{Enter}"),await v(a).toHaveAttribute("aria-invalid","true"),await v(a).toHaveAccessibleDescription(t.t("common:table.numericFilter.rangeInvalid")),await v(i.getByRole("button",{name:t.t("common:buttons.apply")})).toBeDisabled(),await v(r.onChange).not.toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
