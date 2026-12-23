import{j as n,i as t,r as C}from"./iframe-Dp9CunYc.js";import{c as I}from"./faceted-filter-DQxi20id.js";import{N as w}from"./numeric-range-filter-DIqC2dz8.js";import"./preload-helper-PPVm8Dsz.js";import"./badge-DUfzVKgk.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./cn-a2cGjBH1.js";import"./x-BEBi45P6.js";import"./createLucideIcon-DU9i4hvi.js";import"./button-B_CHwtR4.js";import"./slot-dh2Ej-eE.js";import"./useRender-Cukr7Sc1.js";import"./useRenderElement-BMQS2B-O.js";import"./Indicator-CGiNXfE6.js";import"./Button-Bn8Tvfyn.js";import"./useButton-BaklwHI2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-QOxjTB-R.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DHVtqhpk.js";import"./checkbox-DXIrRPpP.js";import"./minus-CvmQRQdu.js";import"./check-DHNDAnMD.js";import"./CheckboxIndicator-CgcfSOhx.js";import"./useControlled-DTC6qiWK.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useBaseUiId-DVRZtKqT.js";import"./reason-parts-DBE8CJDB.js";import"./useSetFieldFocused-BKaLimBJ.js";import"./FieldItemContext-zZBw8wVm.js";import"./useAriaLabelledBy-CUsyqXin.js";import"./useValueChanged-Ue9AWlmU.js";import"./useOpenChangeComplete-Xtsln21q.js";import"./index-BkFKpZNR.js";import"./index-CHo2YtzX.js";import"./useAnimationFrame-BuJhLcAI.js";import"./useOnMount-CfUXkhXA.js";import"./useTransitionStatus-DqvTOJn5.js";import"./dialog-Dt0P2-0U.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CKCjnX3L.js";import"./overlay-events-BkN6hwhP.js";import"./as-child-button-o6RGjE9m.js";import"./AlertDialogTrigger-DfXc3P8H.js";import"./DialogTrigger-Dy95gGXX.js";import"./useOpenInteractionType-4VeHqc5Z.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-CmSkCxUl.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-BqCUYbdN.js";import"./index-DLbvVs2C.js";import"./with-selector-B96TrdsV.js";import"./useValueAsRef-CGJqoy0V.js";import"./FloatingRootStore-BCaye518.js";import"./store-CdYxoY1W.js";import"./composite-DrRmP47D.js";import"./inertValue-DmSPlSIX.js";import"./usePopupHandleStore-C1_iQK-d.js";import"./DialogRoot-D4viOY6C.js";import"./command-parts-DkKgImRX.js";/* empty css                    */import"./field-presentation-C0Ca9pez.js";import"./Input-BCbxXYw-.js";import"./search-D-b4Ov_x.js";import"./popover-ByNOgouU.js";import"./overlay-anchored-UdNnidVc.js";import"./numeric-defaults-Da8AK_45.js";import"./TooltipProvider-DSr-y5Sr.js";import"./safePolygon-tihxrnEv.js";import"./useFocus-BA4Wv5H9.js";import"./FloatingPortalLite-DWEGh3O_.js";import"./usePositioner-gE9mUoWB.js";import"./DirectionContext-BwWkOPBU.js";import"./PopoverPopup-CdYhZ0yJ.js";import"./useTriggerFocusGuards-mPxyUTgm.js";import"./useTriggerSwitchTransition-BSakd58q.js";import"./useAnchoredPopupScrollLock-CyA_i-iN.js";import"./ToolbarRootContext-CLb7Wl5a.js";import"./PreviewCardPopup-LmueShCV.js";import"./use-group-length-DiOKlk78.js";import"./separator-F0AdfVFH.js";import"./Separator-CAZzBe2v.js";import"./accordion-7gr4EB0Q.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-CD6nAg6z.js";import"./CompositeList-DtOTbQgy.js";import"./useCompositeListItem-C9rKeyov.js";import"./useCollapsiblePanel-58bI6JZ-.js";import"./active-filters-DAjR6jmp.js";import"./chevron-down-ZkBR3vRr.js";import"./useTranslation-BwUfZA5U.js";import"./circle-x-qVFTafPn.js";import"./circle-plus-fIMY_IlP.js";import"./input-DQaDx8BO.js";const{expect:v,fn:R,userEvent:f,within:U}=__STORYBOOK_MODULE_TEST__;function x({value:e,onChange:r,...i}){const[y,a]=C.useState(e);C.useEffect(()=>{a(e)},[e]);const E=S=>{a(S),r(S)},h=n.jsx(w,{...i,value:y,onChange:E});return i.layout==="sidebar"?n.jsx(F,{title:i.sectionValue??i.title??"",children:h}):h}function F({title:e,children:r}){return n.jsx("div",{className:"pf-story-data-grid-numeric-range-filter-filter-frame",children:n.jsx(I,{defaultOpen:[e],children:r})})}const xe={title:"Components/Data Display/Data Grid/Internals/NumericRangeFilter",id:"design-system-data-table-numericrangefilter",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx`. Its source is `src/design-system/components/data-table/components/filters/numeric/numeric-range-filter.tsx`; the usage notes below describe the original. Numeric range filter chip for table toolbars. The trigger shows a '≥ min', '≤ max' or 'min - max' Badge and an XCircle clear control once active; the Popover holds Min and Max number Inputs (step 0.01) with Reset and Apply buttons. An inverted range marks Max invalid and blocks submission until corrected. Used by 2 files, twice per Ingredients toolbar for the USD and EUR cost ranges (src/modules/Ingredients/IngredientsList/IngredientsTable/IngredientsChildren.tsx). Source: src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx."}}},args:{onChange:R()},argTypes:{title:{control:"text"},value:{control:"object",description:"{ min?: string; max?: string }"},layout:{control:"inline-radio",options:["toolbar","sidebar"],description:"`toolbar` (default): chip + popover. `sidebar`: inline section of the left filter panel."},sectionValue:{control:"text",description:"Accordion item value of the sidebar section; defaults to the title."}},render:e=>n.jsx(x,{...e})},o={args:{title:t.t("ingredients:filters.costUS.title"),value:{}}},s={args:{title:t.t("ingredients:filters.costEU.title"),value:{}}},m={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}}},l={args:{title:t.t("ingredients:filters.costUS.title"),value:{max:"10"}}},c={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"}}},p={args:{title:void 0,value:{min:"1",max:"5"}}},d={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}},render:e=>n.jsxs("div",{className:"pf-story-data-grid-numeric-range-filter-actions",children:[n.jsx(x,{...e}),n.jsx(x,{title:t.t("ingredients:filters.costEU.title"),value:{},onChange:e.onChange})]})},u={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"}},g={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e);await f.click(i.getByRole("button",{name:t.t("common:table.filter.clearFilter",{title:r.title})})),await v(r.onChange).toHaveBeenCalledWith({min:void 0,max:void 0})}},b={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e),y=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.minLabel")}),a=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.maxLabel")});await f.type(y,"20"),await f.type(a,"10{Enter}"),await v(a).toHaveAttribute("aria-invalid","true"),await v(a).toHaveAccessibleDescription(t.t("common:table.numericFilter.rangeInvalid")),await v(i.getByRole("button",{name:t.t("common:buttons.apply")})).toBeDisabled(),await v(r.onChange).not.toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
