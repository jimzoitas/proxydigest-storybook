import{j as r,i as e,r as y}from"./iframe-Drn7hyHy.js";import{c as U}from"./faceted-filter-C_HW5CE-.js";import{N as x}from"./numeric-range-filter-BWTtk7bO.js";import"./preload-helper-PPVm8Dsz.js";import"./badge-S_SPWSbJ.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./cn-a2cGjBH1.js";import"./x-DrQDScSi.js";import"./createLucideIcon-pBB3pTSO.js";import"./button-BE1htXVo.js";import"./slot-C2We7RL-.js";import"./useRender-B4gyvpTx.js";import"./useRenderElement-Bg0k3Fo8.js";import"./Indicator-DvZQM9Al.js";import"./Button-BMkS5wRI.js";import"./useButton-DlXV7hyX.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BxfORxBT.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BqnJySvv.js";import"./checkbox-BPDJBMw8.js";import"./minus-CYUIoVpU.js";import"./check-B47YBhLt.js";import"./CheckboxIndicator-BvvZykfN.js";import"./useControlled-BHwh2lf9.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useBaseUiId-BsoioPR9.js";import"./reason-parts-C2xs1faM.js";import"./useLabelableId-CnGTkd4D.js";import"./FieldItemContext-BExZHrCs.js";import"./useAriaLabelledBy-C3sxB8Sq.js";import"./useValueChanged-CGqJW5GD.js";import"./useOpenChangeComplete-DX24TP8j.js";import"./index-B5tH0gcg.js";import"./index-DnZfYlZZ.js";import"./useAnimationFrame-DjvwBZtr.js";import"./useOnMount-B0erdX5F.js";import"./useTransitionStatus-eNBFq3yi.js";import"./dialog-BB9Rc9CJ.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-D1NPDDLJ.js";import"./overlay-events-CYr_3mVn.js";import"./as-child-button-D4T9mz-I.js";import"./AlertDialogTrigger-BsajTYrI.js";import"./DialogTrigger-CcseAptr.js";import"./useOpenInteractionType-CkuY8Etk.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DllDLusv.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-C9CS-M-B.js";import"./index-DWSxy1h6.js";import"./with-selector--Ab7C_OP.js";import"./useValueAsRef-BeL2Wele.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DL_sGpmT.js";import"./store-NsX_HItp.js";import"./composite-DrRmP47D.js";import"./inertValue-B_C88sW4.js";import"./usePopupHandleStore-DAlqlCQl.js";import"./DialogRoot-Dni5k7Wb.js";import"./command-parts-_Z5Doxgj.js";/* empty css                    */import"./field-presentation-DML2JP5t.js";import"./Input-DN04U0VC.js";import"./search-DfTYP7Vp.js";import"./popover-D3hBUVZ8.js";import"./overlay-anchored-H0lza-n9.js";import"./numeric-defaults-DiayYBSE.js";import"./TooltipProvider-DbK2Wj7L.js";import"./safePolygon-Lsx_vXUk.js";import"./useFocus-DRRW8BMv.js";import"./FloatingPortalLite-Buc1yqO5.js";import"./usePositioner-BOXwaOPz.js";import"./DirectionContext-C0qGcAYo.js";import"./PopoverPopup-CMe7pn-k.js";import"./useTriggerFocusGuards-DZwVFKja.js";import"./useTriggerSwitchTransition-CZGW-74V.js";import"./useAnchoredPopupScrollLock-CjYZDKiP.js";import"./ToolbarRootContext-D5cudOx9.js";import"./PreviewCardPopup-D09lg3E6.js";import"./use-group-length-BOh_F-CN.js";import"./separator-B1w8k52Y.js";import"./Separator-5UhaMY-N.js";import"./accordion-Dghr7x8i.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-DqwrMB5d.js";import"./CompositeList-BPsyYtCC.js";import"./useCompositeListItem-DvsS0Gk2.js";import"./useCollapsiblePanel-D2HD14aw.js";import"./chevron-down-e6b0yNOH.js";import"./useTranslation-CVussIuC.js";import"./circle-x-D-Afk8Y8.js";import"./circle-plus-B0Fa6TCf.js";import"./input-kfxkzFFg.js";const{expect:C,fn:I,userEvent:E,within:w}=__STORYBOOK_MODULE_TEST__;function g({value:t,onChange:i,...n}){const[v,f]=y.useState(t);y.useEffect(()=>{f(t)},[t]);const S=b=>{f(b),i(b)},h=r.jsx(x,{...n,value:v,onChange:S});return n.layout==="sidebar"?r.jsx(F,{title:n.sectionValue??n.title??"",children:h}):h}function F({title:t,children:i}){return r.jsx("div",{className:"pf-story-data-grid-numeric-range-filter-filter-frame",children:r.jsx(U,{defaultOpen:[t],children:i})})}const ye={title:"Components/Data Display/Data Grid/Internals/NumericRangeFilter",id:"design-system-data-table-numericrangefilter",component:x,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx`. Its source is `src/design-system/components/data-table/components/filters/numeric/numeric-range-filter.tsx`; the usage notes below describe the original. Numeric range filter chip for table toolbars. The trigger shows a '≥ min', '≤ max' or 'min - max' Badge and an XCircle clear control once active; the Popover holds Min and Max number Inputs (step 0.01) with Reset and Apply buttons. Used by 2 files, twice per Ingredients toolbar for the USD and EUR cost ranges (src/modules/Ingredients/IngredientsList/IngredientsTable/IngredientsChildren.tsx). Source: src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx."}}},args:{onChange:I()},argTypes:{title:{control:"text"},value:{control:"object",description:"{ min?: string; max?: string }"},layout:{control:"inline-radio",options:["toolbar","sidebar"],description:"`toolbar` (default): chip + popover. `sidebar`: inline section of the left filter panel."},sectionValue:{control:"text",description:"Accordion item value of the sidebar section; defaults to the title."}},render:t=>r.jsx(g,{...t})},o={args:{title:e.t("ingredients:filters.costUS.title"),value:{}}},s={args:{title:e.t("ingredients:filters.costEU.title"),value:{}}},a={args:{title:e.t("ingredients:filters.costUS.title"),value:{min:"2.5"}}},m={args:{title:e.t("ingredients:filters.costUS.title"),value:{max:"10"}}},l={args:{title:e.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"}}},p={args:{title:void 0,value:{min:"1",max:"5"}}},c={args:{title:e.t("ingredients:filters.costUS.title"),value:{min:"2.5"}},render:t=>r.jsxs("div",{className:"pf-story-data-grid-numeric-range-filter-actions",children:[r.jsx(g,{...t}),r.jsx(g,{title:e.t("ingredients:filters.costEU.title"),value:{},onChange:t.onChange})]})},d={args:{title:e.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"}},u={args:{title:e.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"},layout:"sidebar"},play:async({canvasElement:t,args:i})=>{const n=w(t);await E.click(n.getByRole("button",{name:e.t("common:table.filter.clearFilter",{title:i.title})})),await C(i.onChange).toHaveBeenCalledWith({min:void 0,max:void 0})}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
