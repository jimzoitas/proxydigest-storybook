import{j as n,i as t,r as C}from"./iframe-DZlfZxgh.js";import{c as I}from"./faceted-filter-gxlG9TH4.js";import{N as w}from"./numeric-range-filter-DXliXTz1.js";import"./preload-helper-PPVm8Dsz.js";import"./badge-OdFmhXBG.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./cn-a2cGjBH1.js";import"./x-CYbIiRbu.js";import"./createLucideIcon-DvlpatdI.js";import"./button-FbN0dqQt.js";import"./slot-BABQliNN.js";import"./useRender-BCDGkYrN.js";import"./useRenderElement-BatM94ws.js";import"./Indicator-q_xynnaA.js";import"./Button-_KlEvkjk.js";import"./useButton-0adXIdgO.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect--hULFuDm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Dooa_KMi.js";import"./checkbox-CAF_zbC2.js";import"./minus-C3Joa6aI.js";import"./check-BepVgiEf.js";import"./CheckboxIndicator-BaMK7YAR.js";import"./useControlled-Cq1p8-0-.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useBaseUiId-CWs3DqZB.js";import"./reason-parts-QSjOkyVD.js";import"./useSetFieldFocused-BEyKBp-s.js";import"./FieldItemContext-oHPmZ4lG.js";import"./useAriaLabelledBy-C7tAKX7Q.js";import"./useValueChanged-CSyC_kyA.js";import"./useOpenChangeComplete-DDzNAQ3G.js";import"./index-rqOjVtDJ.js";import"./index-BWr3JY0l.js";import"./useAnimationFrame-DWW5D_6g.js";import"./useOnMount-1wlILWuH.js";import"./useTransitionStatus-CAl2Hdxo.js";import"./dialog-B-hpselI.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-MdRS5uq4.js";import"./overlay-events-DhPd2PaS.js";import"./as-child-button-DQqchX1Y.js";import"./AlertDialogTrigger-sDrG93Bq.js";import"./DialogTrigger-BKoEhie7.js";import"./useOpenInteractionType-B4zKsadQ.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BZrRLMR1.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-CXBogrOo.js";import"./index-BIQakX7N.js";import"./with-selector-f2NV4ki9.js";import"./useValueAsRef-D5ESP1Wr.js";import"./FloatingRootStore-l7P0TtTF.js";import"./store-CLV0Y5XP.js";import"./composite-DrRmP47D.js";import"./inertValue-Bj0tOMAW.js";import"./usePopupHandleStore-CBnUUYIH.js";import"./DialogRoot-BTdenJIv.js";import"./command-parts-B3XPaBkO.js";/* empty css                    */import"./field-presentation-C-cj5MZU.js";import"./Input-DMhLd5IK.js";import"./search-B9cHX9tr.js";import"./popover-0k-wHSfo.js";import"./overlay-anchored-Azgr4SxL.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-BZzOQAt-.js";import"./safePolygon-CgSLW6QN.js";import"./useFocus-B3Lu5daF.js";import"./FloatingPortalLite-Dt1FY6Jm.js";import"./usePositioner-zYdhqnYo.js";import"./DirectionContext-DfkWVFdp.js";import"./PopoverPopup-BNIFcMCC.js";import"./useTriggerFocusGuards-DIh638s_.js";import"./useTriggerSwitchTransition-C69cl0Ii.js";import"./useAnchoredPopupScrollLock--tnzdbHD.js";import"./ToolbarRootContext-D5Cux2pE.js";import"./PreviewCardPopup-DAJ_qegg.js";import"./use-group-length-D3mtCMr6.js";import"./separator-D0WZPmA3.js";import"./Separator-DLfGKrty.js";import"./accordion-CGwUaVC2.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-wfNGm85a.js";import"./CompositeList-BvYTl8dj.js";import"./useCompositeListItem-PwCXdWTg.js";import"./useCollapsiblePanel-DGhVegw9.js";import"./active-filters-veCxCfWI.js";import"./chevron-down-DraF05fB.js";import"./useTranslation-Cx5iQgmp.js";import"./circle-x-vSqeF4U3.js";import"./circle-plus-CYs5VRQD.js";import"./input-6Lx99hb5.js";const{expect:v,fn:R,userEvent:f,within:U}=__STORYBOOK_MODULE_TEST__;function x({value:e,onChange:r,...i}){const[y,a]=C.useState(e);C.useEffect(()=>{a(e)},[e]);const E=S=>{a(S),r(S)},h=n.jsx(w,{...i,value:y,onChange:E});return i.layout==="sidebar"?n.jsx(F,{title:i.sectionValue??i.title??"",children:h}):h}function F({title:e,children:r}){return n.jsx("div",{className:"pf-story-data-grid-numeric-range-filter-filter-frame",children:n.jsx(I,{defaultOpen:[e],children:r})})}const xe={title:"Components/Data Display/Data Grid/Internals/NumericRangeFilter",id:"design-system-data-table-numericrangefilter",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx`. Its source is `src/design-system/components/data-table/components/filters/numeric/numeric-range-filter.tsx`; the usage notes below describe the original. Numeric range filter chip for table toolbars. The trigger shows a '≥ min', '≤ max' or 'min - max' Badge and an XCircle clear control once active; the Popover holds Min and Max number Inputs (step 0.01) with Reset and Apply buttons. An inverted range marks Max invalid and blocks submission until corrected. Used by 2 files, twice per Ingredients toolbar for the USD and EUR cost ranges (src/modules/Ingredients/IngredientsList/IngredientsTable/IngredientsChildren.tsx). Source: src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx."}}},args:{onChange:R()},argTypes:{title:{control:"text"},value:{control:"object",description:"{ min?: string; max?: string }"},layout:{control:"inline-radio",options:["toolbar","sidebar"],description:"`toolbar` (default): chip + popover. `sidebar`: inline section of the left filter panel."},sectionValue:{control:"text",description:"Accordion item value of the sidebar section; defaults to the title."}},render:e=>n.jsx(x,{...e})},o={args:{title:t.t("ingredients:filters.costUS.title"),value:{}}},s={args:{title:t.t("ingredients:filters.costEU.title"),value:{}}},m={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}}},l={args:{title:t.t("ingredients:filters.costUS.title"),value:{max:"10"}}},c={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"}}},p={args:{title:void 0,value:{min:"1",max:"5"}}},d={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}},render:e=>n.jsxs("div",{className:"pf-story-data-grid-numeric-range-filter-actions",children:[n.jsx(x,{...e}),n.jsx(x,{title:t.t("ingredients:filters.costEU.title"),value:{},onChange:e.onChange})]})},u={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"}},g={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e);await f.click(i.getByRole("button",{name:t.t("common:table.filter.clearFilter",{title:r.title})})),await v(r.onChange).toHaveBeenCalledWith({min:void 0,max:void 0})}},b={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e),y=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.minLabel")}),a=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.maxLabel")});await f.type(y,"20"),await f.type(a,"10{Enter}"),await v(a).toHaveAttribute("aria-invalid","true"),await v(a).toHaveAccessibleDescription(t.t("common:table.numericFilter.rangeInvalid")),await v(i.getByRole("button",{name:t.t("common:buttons.apply")})).toBeDisabled(),await v(r.onChange).not.toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
