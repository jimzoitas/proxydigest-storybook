import{j as n,i as t,r as C}from"./iframe-BpxSNXQT.js";import{c as I}from"./faceted-filter-CGHGVgDX.js";import{N as w}from"./numeric-range-filter-Dir1ZK5d.js";import"./preload-helper-PPVm8Dsz.js";import"./badge-CRy917Ag.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./cn-a2cGjBH1.js";import"./x-VbXfY3CF.js";import"./createLucideIcon-BylC0M_6.js";import"./button-l06hDKog.js";import"./slot-BfVraWn5.js";import"./useRender-Dw_dWoCy.js";import"./useRenderElement-CGZ87hWy.js";import"./Indicator-DBNcB3hx.js";import"./Button-DRGRZgJt.js";import"./useButton-DFnQYdAn.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BJw6S96n.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-y2Q1si9w.js";import"./checkbox-BzfUHE0h.js";import"./minus-CkAmdu_s.js";import"./check-CbqxQP5u.js";import"./CheckboxIndicator-DeS8R_7w.js";import"./useControlled-Cy_yzwO9.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useBaseUiId-_JTArf0L.js";import"./reason-parts-C0n-s-0x.js";import"./useLabelableId-BxXaSlhl.js";import"./FieldItemContext-NUDPCbyP.js";import"./useAriaLabelledBy-CrWGruko.js";import"./useValueChanged-CdUjMCT8.js";import"./useOpenChangeComplete-CZh81ZkJ.js";import"./index-DmhWoqyk.js";import"./index-m89MAQQK.js";import"./useAnimationFrame-Bli3zfnv.js";import"./useOnMount-C5ZXo0Bq.js";import"./useTransitionStatus-BKLD2Kqr.js";import"./dialog-BrtmCT2Z.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BeLX1KdY.js";import"./overlay-events-BHlGXUuM.js";import"./as-child-button-CTP-7PDq.js";import"./AlertDialogTrigger-Bky15qGl.js";import"./DialogTrigger-DWYMhsbX.js";import"./useOpenInteractionType-DFOpZIGY.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CsJyzOQ2.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-Buf1Tid8.js";import"./index-DSEutR6f.js";import"./with-selector-BgzkUca2.js";import"./useValueAsRef-dOjnuUFR.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CoqoZcJf.js";import"./store-Cj29hcZT.js";import"./composite-DrRmP47D.js";import"./inertValue-Brx5O4FU.js";import"./usePopupHandleStore-DTUnkvuR.js";import"./DialogRoot-CbC2aycF.js";import"./command-parts-D4uq7vlt.js";/* empty css                    */import"./field-presentation-DQ6w8-mr.js";import"./Input-BxOkDmdm.js";import"./search-723NLehQ.js";import"./popover-nL_L4mUh.js";import"./overlay-anchored-B-_8F0xh.js";import"./numeric-defaults-BpAJhb5R.js";import"./TooltipProvider-5orTJ1ZA.js";import"./safePolygon-Dn8OyZ-c.js";import"./useFocus-BK5dQJaL.js";import"./FloatingPortalLite-oh7qJayn.js";import"./usePositioner-DqwQV4rT.js";import"./DirectionContext-B4RKPy2U.js";import"./PopoverPopup-RHy2kXSo.js";import"./useTriggerFocusGuards-DhWiZq5m.js";import"./useTriggerSwitchTransition-DKLYcWpy.js";import"./useAnchoredPopupScrollLock-DtKRXKc_.js";import"./ToolbarRootContext-CPKIbBWt.js";import"./PreviewCardPopup-CFLAPaWZ.js";import"./use-group-length-waUaL0Mk.js";import"./separator-8XxFBLmc.js";import"./Separator-2sAbxTHS.js";import"./accordion-CDLxr4Jq.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-uHXiZrde.js";import"./CompositeList-A4nMQDND.js";import"./useCompositeListItem-VX1eimuj.js";import"./useCollapsiblePanel-ofASKAWc.js";import"./chevron-down-6Agat3rB.js";import"./useTranslation-CN1HLCgM.js";import"./circle-x-D3CKq1JB.js";import"./circle-plus-CkW_tvT9.js";import"./input-u_OMdZEs.js";const{expect:v,fn:R,userEvent:f,within:U}=__STORYBOOK_MODULE_TEST__;function x({value:e,onChange:r,...i}){const[y,a]=C.useState(e);C.useEffect(()=>{a(e)},[e]);const E=S=>{a(S),r(S)},h=n.jsx(w,{...i,value:y,onChange:E});return i.layout==="sidebar"?n.jsx(F,{title:i.sectionValue??i.title??"",children:h}):h}function F({title:e,children:r}){return n.jsx("div",{className:"pf-story-data-grid-numeric-range-filter-filter-frame",children:n.jsx(I,{defaultOpen:[e],children:r})})}const xe={title:"Components/Data Display/Data Grid/Internals/NumericRangeFilter",id:"design-system-data-table-numericrangefilter",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx`. Its source is `src/design-system/components/data-table/components/filters/numeric/numeric-range-filter.tsx`; the usage notes below describe the original. Numeric range filter chip for table toolbars. The trigger shows a '≥ min', '≤ max' or 'min - max' Badge and an XCircle clear control once active; the Popover holds Min and Max number Inputs (step 0.01) with Reset and Apply buttons. An inverted range marks Max invalid and blocks submission until corrected. Used by 2 files, twice per Ingredients toolbar for the USD and EUR cost ranges (src/modules/Ingredients/IngredientsList/IngredientsTable/IngredientsChildren.tsx). Source: src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx."}}},args:{onChange:R()},argTypes:{title:{control:"text"},value:{control:"object",description:"{ min?: string; max?: string }"},layout:{control:"inline-radio",options:["toolbar","sidebar"],description:"`toolbar` (default): chip + popover. `sidebar`: inline section of the left filter panel."},sectionValue:{control:"text",description:"Accordion item value of the sidebar section; defaults to the title."}},render:e=>n.jsx(x,{...e})},o={args:{title:t.t("ingredients:filters.costUS.title"),value:{}}},s={args:{title:t.t("ingredients:filters.costEU.title"),value:{}}},m={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}}},l={args:{title:t.t("ingredients:filters.costUS.title"),value:{max:"10"}}},c={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"}}},p={args:{title:void 0,value:{min:"1",max:"5"}}},d={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5"}},render:e=>n.jsxs("div",{className:"pf-story-data-grid-numeric-range-filter-actions",children:[n.jsx(x,{...e}),n.jsx(x,{title:t.t("ingredients:filters.costEU.title"),value:{},onChange:e.onChange})]})},u={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"}},g={args:{title:t.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e);await f.click(i.getByRole("button",{name:t.t("common:table.filter.clearFilter",{title:r.title})})),await v(r.onChange).toHaveBeenCalledWith({min:void 0,max:void 0})}},b={args:{title:t.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"},play:async({canvasElement:e,args:r})=>{const i=U(e),y=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.minLabel")}),a=i.getByRole("spinbutton",{name:t.t("common:table.numericFilter.maxLabel")});await f.type(y,"20"),await f.type(a,"10{Enter}"),await v(a).toHaveAttribute("aria-invalid","true"),await v(a).toHaveAccessibleDescription(t.t("common:table.numericFilter.rangeInvalid")),await v(i.getByRole("button",{name:t.t("common:buttons.apply")})).toBeDisabled(),await v(r.onChange).not.toHaveBeenCalled()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
