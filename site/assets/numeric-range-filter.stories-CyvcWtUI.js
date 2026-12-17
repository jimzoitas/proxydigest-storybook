import{j as n,i as t,r as C}from"./iframe-BO8qwF3U.js";import{c as I}from"./faceted-filter-5Xw8dr56.js";import{N as w}from"./numeric-range-filter-Bh9v7hRs.js";import"./preload-helper-PPVm8Dsz.js";import"./badge-DiWt6azP.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./cn-a2cGjBH1.js";import"./x-DeUujwDS.js";import"./createLucideIcon-DBy6UvyE.js";import"./button-CWjRUTQO.js";import"./slot-DrkhncW8.js";import"./useRender-CqLjSR56.js";import"./useRenderElement-CQTZMYhI.js";import"./Indicator-BdNTJxyn.js";import"./Button-pyGV5H6S.js";import"./useButton-ByW4Oq1S.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CGVokDqC.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BMd8Pvcj.js";import"./checkbox-CsFRw4Hs.js";import"./minus-ntCZ0h-L.js";import"./check-DFbhTpJr.js";import"./CheckboxIndicator-B-hZXC0c.js";import"./useControlled-BYwke4bE.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useBaseUiId-CRMKEYDc.js";import"./reason-parts-Bnjx8ex8.js";import"./useSetFieldFocused-T2E4ZhQp.js";import"./FieldItemContext-CX3lWWMA.js";import"./useAriaLabelledBy-B6qO2i9d.js";import"./useValueChanged-BPVPwnDN.js";import"./useOpenChangeComplete-BjNp8Xyx.js";import"./index-BmjRwF56.js";import"./index-CLQWh1hF.js";import"./useAnimationFrame-Cg75LZEs.js";import"./useOnMount-v9iYAIih.js";import"./useTransitionStatus-Kd0RIg5w.js";import"./dialog-BHT1S1Ws.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CHaQqkZ6.js";import"./overlay-events-DXf-7Cyv.js";import"./as-child-button-YLQOt2Yz.js";import"./AlertDialogTrigger-DRCieTnQ.js";import"./DialogTrigger-BN4gXZ58.js";import"./useOpenInteractionType-CxEopp-b.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BOz7Mrvq.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-v6qU-lRC.js";import"./index-CI4ExhLb.js";import"./with-selector-92Sr4bnX.js";import"./useValueAsRef-CU6rYCiB.js";import"./FloatingRootStore-DvNI61_t.js";import"./store-CMS19Kdq.js";import"./composite-DrRmP47D.js";import"./inertValue-DK4AOO8V.js";import"./usePopupHandleStore-DL3hP92D.js";import"./DialogRoot-RIibDsf7.js";import"./command-parts-BuNSE_OQ.js";/* empty css                    */import"./field-presentation-DqESkF7F.js";import"./Input-Dw6elduo.js";import"./search-BrsdhAa1.js";import"./popover-1ZIpcXMj.js";import"./overlay-anchored-D-C54V76.js";import"./numeric-defaults-C4vUe1JI.js";import"./TooltipProvider-CCkoXjL8.js";import"./safePolygon-DQ8-1cH7.js";import"./useFocus-S7d_z8Pi.js";import"./FloatingPortalLite-Dqk1IbrT.js";import"./usePositioner-Dm0_QklR.js";import"./DirectionContext--aLiqhlN.js";import"./PopoverPopup-Bto7cBHu.js";import"./useTriggerFocusGuards-Xs4-5xh5.js";import"./useTriggerSwitchTransition-DEZScqhx.js";import"./useAnchoredPopupScrollLock-Dn_Obi8a.js";import"./ToolbarRootContext-Bsh8RSE7.js";import"./PreviewCardPopup-BEDyy4D2.js";import"./use-group-length-CPXwUHax.js";import"./separator-jYmFCA7E.js";import"./Separator-EQxk-zlw.js";import"./accordion-hu3AfAqS.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-B2h-XYjP.js";import"./CompositeList-UZ7mYvBz.js";import"./useCompositeListItem-R-evizpM.js";import"./useCollapsiblePanel-moN0jmr-.js";import"./active-filters-CgHDpGI4.js";import"./chevron-down-CECGmE4P.js";import"./useTranslation-B4ku_A5i.js";import"./circle-x-KVI5AZDF.js";import"./circle-plus-CnUAhc2T.js";import"./input-Dmqjk8r8.js";const{expect:v,fn:R,userEvent:f,within:U}=__STORYBOOK_MODULE_TEST__;function x({value:e,onChange:r,...i}){const[y,a]=C.useState(e);C.useEffect(()=>{a(e)},[e]);const E=S=>{a(S),r(S)},h=n.jsx(w,{...i,value:y,onChange:E});return i.layout==="sidebar"?n.jsx(F,{title:i.sectionValue??i.title??"",children:h}):h}function F({title:e,children:r}){return n.jsx("div",{className:"pf-story-data-grid-numeric-range-filter-filter-frame",children:n.jsx(I,{defaultOpen:[e],children:r})})}const xe={title:"Components/Data Display/Data Grid/Internals/NumericRangeFilter",id:"design-system-data-table-numericrangefilter",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx`. Its source is `src/design-system/components/data-table/components/filters/numeric/numeric-range-filter.tsx`; the usage notes below describe the original. Numeric range filter chip for table toolbars. The trigger shows a '≥ min', '≤ max' or 'min - max' Badge and an XCircle clear control once active; the Popover holds Min and Max number Inputs (step 0.01) with Reset and Apply buttons. An inverted range marks Max invalid and blocks submission until corrected. Used by 2 files, twice per Ingredients toolbar for the USD and EUR cost ranges (src/modules/Ingredients/IngredientsList/IngredientsTable/IngredientsChildren.tsx). Source: src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx."}}},args:{onChange:R()},argTypes:{title:{control:"text"},value:{control:"object",description:"{ min?: string; max?: string }"},layout:{control:"inline-radio",options:["toolbar","sidebar"],description:"`toolbar` (default): chip + popover. `sidebar`: inline section of the left filter panel."},sectionValue:{control:"text",description:"Accordion item value of the sidebar section; defaults to the title."}},render:e=>n.jsx(x,{...e})},o={args:{title:t.t("ingredients:filters.costUS.title"),value:{}}},s={args:{title:t.t("ingredients:filters.costEU.title"),value:{}}},m={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}}},l={args:{title:t.t("ingredients:filters.costUS.title"),value:{max:"10"}}},c={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"}}},p={args:{title:void 0,value:{min:"1",max:"5"}}},d={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}},render:e=>n.jsxs("div",{className:"pf-story-data-grid-numeric-range-filter-actions",children:[n.jsx(x,{...e}),n.jsx(x,{title:t.t("ingredients:filters.costEU.title"),value:{},onChange:e.onChange})]})},u={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"}},g={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e);await f.click(i.getByRole("button",{name:t.t("common:table.filter.clearFilter",{title:r.title})})),await v(r.onChange).toHaveBeenCalledWith({min:void 0,max:void 0})}},b={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e),y=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.minLabel")}),a=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.maxLabel")});await f.type(y,"20"),await f.type(a,"10{Enter}"),await v(a).toHaveAttribute("aria-invalid","true"),await v(a).toHaveAccessibleDescription(t.t("common:table.numericFilter.rangeInvalid")),await v(i.getByRole("button",{name:t.t("common:buttons.apply")})).toBeDisabled(),await v(r.onChange).not.toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
