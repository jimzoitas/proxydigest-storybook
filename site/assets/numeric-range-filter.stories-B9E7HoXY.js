import{j as r,i as e,r as y}from"./iframe-CQoO2a-g.js";import{c as U}from"./faceted-filter-Bh2IUKmZ.js";import{N as x}from"./numeric-range-filter-Knd580P5.js";import"./preload-helper-PPVm8Dsz.js";import"./badge-BlRcBIXA.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./cn-a2cGjBH1.js";import"./x-bEFZPiRX.js";import"./createLucideIcon-CgBoUIgm.js";import"./button-DTyV9FIE.js";import"./slot-Bkpn3x2D.js";import"./useRender-CxpDQHYI.js";import"./useRenderElement-CsoAtTM_.js";import"./Indicator-DMp0twI5.js";import"./Button-C7w7oeyi.js";import"./useButton-CZw1uYus.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BWcCxQ9H.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Dj68NZt_.js";import"./checkbox-CiLO7iiV.js";import"./minus-DFhDd2Xd.js";import"./check-BX8VqVvR.js";import"./CheckboxIndicator-CUPqbEe1.js";import"./useControlled-BIYuYHYa.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useBaseUiId-C5njh3gc.js";import"./reason-parts-DHxvwJBG.js";import"./useLabelableId-D3NJ2aqn.js";import"./FieldItemContext-Dsn_d94M.js";import"./useAriaLabelledBy-BoVZmnMe.js";import"./useValueChanged-B_REIAcB.js";import"./useOpenChangeComplete-5x4t5_eK.js";import"./index-BFN_uSen.js";import"./index-BCh4S4-4.js";import"./useAnimationFrame-CCTOiuwZ.js";import"./useOnMount-DQd8bO6r.js";import"./useTransitionStatus-DJSB_R6Z.js";import"./dialog-CMa9JCDs.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-KaP3b4KS.js";import"./overlay-events-CVxI4tjV.js";import"./as-child-button-Ly7DiDZR.js";import"./AlertDialogTrigger-BNghQYSP.js";import"./DialogTrigger-2PEXd9YT.js";import"./useOpenInteractionType-D9y5zYIx.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-ie30KUPW.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-B-0vsCiw.js";import"./index-BDghPeGi.js";import"./with-selector-dcoJQr9B.js";import"./useValueAsRef-CBER0slt.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CTo87VKQ.js";import"./store-BdXfig9w.js";import"./composite-DrRmP47D.js";import"./inertValue-BLVThwlz.js";import"./usePopupHandleStore-DQThhq9O.js";import"./DialogRoot-Dv___zab.js";import"./command-parts-CXxpU_tk.js";/* empty css                    */import"./field-presentation-BwTaf9w7.js";import"./Input-C-_AOvGZ.js";import"./search-DRys82k5.js";import"./popover-B56yPs1t.js";import"./overlay-anchored-y-tmuEQv.js";import"./numeric-defaults-DiayYBSE.js";import"./TooltipProvider-CZrPNQDe.js";import"./safePolygon-BSnABsF5.js";import"./useFocus-CpRMOhNn.js";import"./FloatingPortalLite-oYTusYSw.js";import"./usePositioner-Bb9yk3zz.js";import"./DirectionContext-DADp9tUa.js";import"./PopoverPopup-xmiqPI0W.js";import"./useTriggerFocusGuards-BNOzFU0K.js";import"./useTriggerSwitchTransition-BAJxMmEU.js";import"./useAnchoredPopupScrollLock-Bkor0Fgh.js";import"./ToolbarRootContext-Bqf1cUkG.js";import"./PreviewCardPopup-NiRP4cJ8.js";import"./use-group-length-CLX2P33z.js";import"./separator-BiXlLIgk.js";import"./Separator-CUeQ35FV.js";import"./accordion-rjKKhwfa.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-DJg9KfZV.js";import"./CompositeList-C-QesqLH.js";import"./useCompositeListItem-CDjNHjGy.js";import"./useCollapsiblePanel-D-IFZr2-.js";import"./chevron-down-CtRBXsEz.js";import"./useTranslation-B3VEYkDv.js";import"./circle-x-BYm2x_M-.js";import"./circle-plus-TMYOO5T6.js";import"./input-BZB2joAS.js";const{expect:C,fn:I,userEvent:E,within:w}=__STORYBOOK_MODULE_TEST__;function g({value:t,onChange:i,...n}){const[v,f]=y.useState(t);y.useEffect(()=>{f(t)},[t]);const S=b=>{f(b),i(b)},h=r.jsx(x,{...n,value:v,onChange:S});return n.layout==="sidebar"?r.jsx(F,{title:n.sectionValue??n.title??"",children:h}):h}function F({title:t,children:i}){return r.jsx("div",{className:"pf-story-data-grid-numeric-range-filter-filter-frame",children:r.jsx(U,{defaultOpen:[t],children:i})})}const ye={title:"Components/Data Display/Data Grid/Internals/NumericRangeFilter",id:"design-system-data-table-numericrangefilter",component:x,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx`. Its source is `src/design-system/components/data-table/components/filters/numeric/numeric-range-filter.tsx`; the usage notes below describe the original. Numeric range filter chip for table toolbars. The trigger shows a '≥ min', '≤ max' or 'min - max' Badge and an XCircle clear control once active; the Popover holds Min and Max number Inputs (step 0.01) with Reset and Apply buttons. Used by 2 files, twice per Ingredients toolbar for the USD and EUR cost ranges (src/modules/Ingredients/IngredientsList/IngredientsTable/IngredientsChildren.tsx). Source: src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx."}}},args:{onChange:I()},argTypes:{title:{control:"text"},value:{control:"object",description:"{ min?: string; max?: string }"},layout:{control:"inline-radio",options:["toolbar","sidebar"],description:"`toolbar` (default): chip + popover. `sidebar`: inline section of the left filter panel."},sectionValue:{control:"text",description:"Accordion item value of the sidebar section; defaults to the title."}},render:t=>r.jsx(g,{...t})},o={args:{title:e.t("ingredients:filters.costUS.title"),value:{}}},s={args:{title:e.t("ingredients:filters.costEU.title"),value:{}}},a={args:{title:e.t("ingredients:filters.costUS.title"),value:{min:"2.5"}}},m={args:{title:e.t("ingredients:filters.costUS.title"),value:{max:"10"}}},l={args:{title:e.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"}}},p={args:{title:void 0,value:{min:"1",max:"5"}}},c={args:{title:e.t("ingredients:filters.costUS.title"),value:{min:"2.5"}},render:t=>r.jsxs("div",{className:"pf-story-data-grid-numeric-range-filter-actions",children:[r.jsx(g,{...t}),r.jsx(g,{title:e.t("ingredients:filters.costEU.title"),value:{},onChange:t.onChange})]})},d={args:{title:e.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"}},u={args:{title:e.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"},layout:"sidebar"},play:async({canvasElement:t,args:i})=>{const n=w(t);await E.click(n.getByRole("button",{name:e.t("common:table.filter.clearFilter",{title:i.title})})),await C(i.onChange).toHaveBeenCalledWith({min:void 0,max:void 0})}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("ingredients:filters.costUS.title"),
    value: {}
  }
}`,...o.parameters?.docs?.source},description:{story:'Ingredients toolbar, "Cost US" with nothing applied.',...o.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("ingredients:filters.costEU.title"),
    value: {}
  }
}`,...s.parameters?.docs?.source},description:{story:'Ingredients toolbar, "Cost EU" with nothing applied.',...s.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("ingredients:filters.costUS.title"),
    value: {
      min: "2.5"
    }
  }
}`,...a.parameters?.docs?.source},description:{story:'Only a minimum applied: the badge reads "≥ min".',...a.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("ingredients:filters.costUS.title"),
    value: {
      max: "10"
    }
  }
}`,...m.parameters?.docs?.source},description:{story:'Only a maximum applied: the badge reads "≤ max".',...m.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("ingredients:filters.costUS.title"),
    value: {
      min: "2.5",
      max: "10"
    }
  }
}`,...l.parameters?.docs?.source},description:{story:'Both bounds applied: the badge reads "min - max".',...l.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    title: undefined,
    value: {
      min: "1",
      max: "5"
    }
  }
}`,...p.parameters?.docs?.source},description:{story:"No title: only the icon and, once active, the range badge.",...p.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source},description:{story:"Two instances side by side, as the Ingredients toolbar renders them.",...c.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    title: i18n.t("ingredients:filters.costUS.title"),
    value: {},
    layout: "sidebar"
  }
}`,...d.parameters?.docs?.source},description:{story:'layout="sidebar": Min/Max inputs with Reset/Apply inline in a filter-panel section.',...d.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source},description:{story:'Sidebar section with both bounds applied; "Clear" emits the same empty range as Reset.',...u.parameters?.docs?.description}}};const xe=["AsIngredientsCostUsFilter","AsIngredientsCostEuFilter","MinOnly","MaxOnly","MinAndMax","WithoutTitle","InIngredientsToolbar","Sidebar","SidebarWithValue"];export{s as AsIngredientsCostEuFilter,o as AsIngredientsCostUsFilter,c as InIngredientsToolbar,m as MaxOnly,l as MinAndMax,a as MinOnly,d as Sidebar,u as SidebarWithValue,p as WithoutTitle,xe as __namedExportsOrder,ye as default};
