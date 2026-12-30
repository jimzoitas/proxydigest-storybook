import{j as n,i as t,r as C}from"./iframe-XxF9dt-U.js";import{c as I}from"./faceted-filter-DPBhH0C1.js";import{N as w}from"./numeric-range-filter-BoHkOy1T.js";import"./preload-helper-PPVm8Dsz.js";import"./badge-B63Mnli-.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./cn-a2cGjBH1.js";import"./x-BIlvRRgG.js";import"./createLucideIcon-CJOPoxbb.js";import"./button-BIavwelv.js";import"./slot-DKQtt2E_.js";import"./useRender-ICZryJYN.js";import"./useRenderElement-BpZaHMlo.js";import"./Indicator-Vy9m_XVM.js";import"./Button-BE4aXHh3.js";import"./useButton-eDY9yGZj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-C9hI8q6D.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CGsCx9vp.js";import"./checkbox-D-J4gUNY.js";import"./minus-CdfW63Ig.js";import"./check-DvMuDxo_.js";import"./CheckboxIndicator-rhm9Hr6I.js";import"./useControlled-D73q1_Pk.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useBaseUiId-e8JRI_Ie.js";import"./reason-parts-DHLvyp9G.js";import"./useSetFieldFocused-DVWvwep3.js";import"./FieldItemContext-CPY9sP5k.js";import"./useAriaLabelledBy-CeisPd6v.js";import"./useValueChanged-CyWjYTC8.js";import"./useOpenChangeComplete-Bntxk6g_.js";import"./index-DQFL-ofj.js";import"./index-i0oDW5Fb.js";import"./useAnimationFrame-BXLZTBJy.js";import"./useOnMount-CNC2t8lt.js";import"./useTransitionStatus-DjaGd8wN.js";import"./dialog-C8537rlr.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-PZvtJ0Z-.js";import"./overlay-events-C_44Td5C.js";import"./as-child-button-CsZ6P6WT.js";import"./AlertDialogTrigger-DSq-ExmV.js";import"./DialogTrigger-DEWWy6xP.js";import"./useOpenInteractionType-Cp0ay4zm.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-S7T4Hso9.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-CCeoLRuS.js";import"./index-Cg7VvDri.js";import"./with-selector-BIhIWiBv.js";import"./useValueAsRef-B4eak_Um.js";import"./FloatingRootStore-C2nwFtV8.js";import"./store-CgkvZq98.js";import"./composite-DrRmP47D.js";import"./inertValue-DuLESTUs.js";import"./usePopupHandleStore-WGC7qMO_.js";import"./DialogRoot-BI0Fv_N_.js";import"./command-parts-z5ZWTjAN.js";/* empty css                    */import"./field-presentation-CHheANS8.js";import"./Input-zOZuIat8.js";import"./search-Cjt-ysEb.js";import"./popover-CZLbryM-.js";import"./overlay-anchored-BqfAEK1B.js";import"./numeric-defaults-Da8AK_45.js";import"./TooltipProvider-B1lIUkjQ.js";import"./safePolygon-UlnLhuIe.js";import"./useFocus-5VJ3CM5K.js";import"./FloatingPortalLite-CQrLonvi.js";import"./usePositioner-Cuq9Ihmb.js";import"./DirectionContext-CZz6ZfO6.js";import"./PopoverPopup-BDHEaeuH.js";import"./useTriggerFocusGuards-DnljF4S0.js";import"./useTriggerSwitchTransition-D_ztf55-.js";import"./useAnchoredPopupScrollLock-DwLcaka1.js";import"./ToolbarRootContext-DopDBvSZ.js";import"./PreviewCardPopup-wW91fo1C.js";import"./use-group-length-Cenc7U-o.js";import"./separator-B-rtAUPD.js";import"./Separator-CuiS8_RN.js";import"./accordion-DYN1HTtn.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-B-5Ru4Bp.js";import"./CompositeList-J8kb8GgO.js";import"./useCompositeListItem-CkWfwYrN.js";import"./useCollapsiblePanel-IwZPKZhZ.js";import"./active-filters-BBdaSl60.js";import"./chevron-down-Cwr1Uyn3.js";import"./useTranslation-DBzLyPgf.js";import"./circle-x-BqYYnzCp.js";import"./circle-plus-BxnLDZsI.js";import"./input-CGCIlIJS.js";const{expect:v,fn:R,userEvent:f,within:U}=__STORYBOOK_MODULE_TEST__;function x({value:e,onChange:r,...i}){const[y,a]=C.useState(e);C.useEffect(()=>{a(e)},[e]);const E=S=>{a(S),r(S)},h=n.jsx(w,{...i,value:y,onChange:E});return i.layout==="sidebar"?n.jsx(F,{title:i.sectionValue??i.title??"",children:h}):h}function F({title:e,children:r}){return n.jsx("div",{className:"pf-story-data-grid-numeric-range-filter-filter-frame",children:n.jsx(I,{defaultOpen:[e],children:r})})}const xe={title:"Components/Data Display/Data Grid/Internals/NumericRangeFilter",id:"design-system-data-table-numericrangefilter",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx`. Its source is `src/design-system/components/data-table/components/filters/numeric/numeric-range-filter.tsx`; the usage notes below describe the original. Numeric range filter chip for table toolbars. The trigger shows a '≥ min', '≤ max' or 'min - max' Badge and an XCircle clear control once active; the Popover holds Min and Max number Inputs (step 0.01) with Reset and Apply buttons. An inverted range marks Max invalid and blocks submission until corrected. Used by 2 files, twice per Ingredients toolbar for the USD and EUR cost ranges (src/modules/Ingredients/IngredientsList/IngredientsTable/IngredientsChildren.tsx). Source: src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx."}}},args:{onChange:R()},argTypes:{title:{control:"text"},value:{control:"object",description:"{ min?: string; max?: string }"},layout:{control:"inline-radio",options:["toolbar","sidebar"],description:"`toolbar` (default): chip + popover. `sidebar`: inline section of the left filter panel."},sectionValue:{control:"text",description:"Accordion item value of the sidebar section; defaults to the title."}},render:e=>n.jsx(x,{...e})},o={args:{title:t.t("ingredients:filters.costUS.title"),value:{}}},s={args:{title:t.t("ingredients:filters.costEU.title"),value:{}}},m={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}}},l={args:{title:t.t("ingredients:filters.costUS.title"),value:{max:"10"}}},c={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"}}},p={args:{title:void 0,value:{min:"1",max:"5"}}},d={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}},render:e=>n.jsxs("div",{className:"pf-story-data-grid-numeric-range-filter-actions",children:[n.jsx(x,{...e}),n.jsx(x,{title:t.t("ingredients:filters.costEU.title"),value:{},onChange:e.onChange})]})},u={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"}},g={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e);await f.click(i.getByRole("button",{name:t.t("common:table.filter.clearFilter",{title:r.title})})),await v(r.onChange).toHaveBeenCalledWith({min:void 0,max:void 0})}},b={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e),y=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.minLabel")}),a=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.maxLabel")});await f.type(y,"20"),await f.type(a,"10{Enter}"),await v(a).toHaveAttribute("aria-invalid","true"),await v(a).toHaveAccessibleDescription(t.t("common:table.numericFilter.rangeInvalid")),await v(i.getByRole("button",{name:t.t("common:buttons.apply")})).toBeDisabled(),await v(r.onChange).not.toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
