import{j as r,i as e,r as y}from"./iframe-5YWdLWvk.js";import{c as U}from"./faceted-filter-BlVPs0XG.js";import{N as x}from"./numeric-range-filter-DfUDDmCO.js";import"./preload-helper-PPVm8Dsz.js";import"./badge-CmI5mo6R.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./cn-a2cGjBH1.js";import"./x-1QwISPkM.js";import"./createLucideIcon-B7TwRUtu.js";import"./button-Bd613Hhh.js";import"./slot-D7kdkUbH.js";import"./useRender-B-ACZuby.js";import"./useRenderElement-CiA_NMPE.js";import"./Indicator-qLoPk8C2.js";import"./Button-DMG0EvNH.js";import"./useButton-aVub1lOt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-MWtCHQ5H.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BZ6ZsERN.js";import"./checkbox-BEm3Gdp2.js";import"./minus-BiS_eD_k.js";import"./check-CytcpYpH.js";import"./CheckboxIndicator-CJWF0JaV.js";import"./useControlled-tnCLcz7G.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useBaseUiId-B34QWywP.js";import"./reason-parts-C9Am5qbz.js";import"./useLabelableId-DF4hMugY.js";import"./FieldItemContext-BAKoasig.js";import"./useAriaLabelledBy-D9SVGe_o.js";import"./useValueChanged-BiOPoPUW.js";import"./useOpenChangeComplete-BrcJMexk.js";import"./index-BJ1JhSrz.js";import"./index-DfiLokdj.js";import"./useAnimationFrame-CeSuFspF.js";import"./useOnMount-CcTcuB5v.js";import"./useTransitionStatus-p3pVRnCO.js";import"./dialog-CUcItiXg.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-D5LDJozt.js";import"./overlay-events-DVrKvywc.js";import"./as-child-button-D4GwoNgL.js";import"./AlertDialogTrigger-BJXrjN7U.js";import"./DialogTrigger-H9PD0ZDJ.js";import"./useOpenInteractionType-IXUfJ5Qs.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-BMY9E_Wp.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CurJ96xD.js";import"./index-C6HdrS4y.js";import"./with-selector-Dc_kpz3_.js";import"./useValueAsRef-DEuQJRMF.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-B4JPezn7.js";import"./store-DxgiQMY4.js";import"./composite-DrRmP47D.js";import"./inertValue-CIZECjDm.js";import"./usePopupHandleStore-DzNQsjJy.js";import"./DialogRoot-Y0-JTYZ0.js";import"./command-parts-CypEvtL4.js";/* empty css                    */import"./field-presentation-C_R30uxJ.js";import"./Input-DQ4g0g8D.js";import"./search-DQPsy4CF.js";import"./popover-Br40ZcuV.js";import"./overlay-anchored-CqKG44XK.js";import"./numeric-defaults-DiayYBSE.js";import"./TooltipProvider-DhdpxrLr.js";import"./safePolygon-Bt-e90Qw.js";import"./useFocus-DmScLt1J.js";import"./FloatingPortalLite-CeEFf_LM.js";import"./usePositioner-8ctg2bNJ.js";import"./DirectionContext-CgDI_GKV.js";import"./PopoverPopup-Cg2pjb19.js";import"./useTriggerFocusGuards-i2LipV-q.js";import"./useTriggerSwitchTransition-y5nxORA9.js";import"./useAnchoredPopupScrollLock-Bq8DE9z7.js";import"./ToolbarRootContext-BW3w_SqO.js";import"./PreviewCardPopup-DVrJV-V6.js";import"./use-group-length-DZkNx704.js";import"./separator-Dv_qQHQv.js";import"./Separator-HXPwCxq3.js";import"./accordion-oOo7lqNO.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-LA5QrDEH.js";import"./CompositeList-C7-L_hUf.js";import"./useCompositeListItem-DVUmgJPC.js";import"./useCollapsiblePanel-BzKlSrf4.js";import"./chevron-down-BQWWmA6c.js";import"./useTranslation-DR4W0xqz.js";import"./circle-x-DPDhsks3.js";import"./circle-plus-BM4q2m-c.js";import"./input-DCOJY6yt.js";const{expect:C,fn:I,userEvent:E,within:w}=__STORYBOOK_MODULE_TEST__;function g({value:t,onChange:i,...n}){const[v,f]=y.useState(t);y.useEffect(()=>{f(t)},[t]);const S=b=>{f(b),i(b)},h=r.jsx(x,{...n,value:v,onChange:S});return n.layout==="sidebar"?r.jsx(F,{title:n.sectionValue??n.title??"",children:h}):h}function F({title:t,children:i}){return r.jsx("div",{className:"pf-story-data-grid-numeric-range-filter-filter-frame",children:r.jsx(U,{defaultOpen:[t],children:i})})}const ye={title:"Components/Data Display/Data Grid/Internals/NumericRangeFilter",id:"design-system-data-table-numericrangefilter",component:x,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Design-system version of `src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx`. Its source is `src/design-system/components/data-table/components/filters/numeric/numeric-range-filter.tsx`; the usage notes below describe the original. Numeric range filter chip for table toolbars. The trigger shows a '≥ min', '≤ max' or 'min - max' Badge and an XCircle clear control once active; the Popover holds Min and Max number Inputs (step 0.01) with Reset and Apply buttons. Used by 2 files, twice per Ingredients toolbar for the USD and EUR cost ranges (src/modules/Ingredients/IngredientsList/IngredientsTable/IngredientsChildren.tsx). Source: src/components/proxy-reusables/table/components/filters/numeric/numeric-range-filter.tsx."}}},args:{onChange:I()},argTypes:{title:{control:"text"},value:{control:"object",description:"{ min?: string; max?: string }"},layout:{control:"inline-radio",options:["toolbar","sidebar"],description:"`toolbar` (default): chip + popover. `sidebar`: inline section of the left filter panel."},sectionValue:{control:"text",description:"Accordion item value of the sidebar section; defaults to the title."}},render:t=>r.jsx(g,{...t})},o={args:{title:e.t("ingredients:filters.costUS.title"),value:{}}},s={args:{title:e.t("ingredients:filters.costEU.title"),value:{}}},a={args:{title:e.t("ingredients:filters.costUS.title"),value:{min:"2.5"}}},m={args:{title:e.t("ingredients:filters.costUS.title"),value:{max:"10"}}},l={args:{title:e.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"}}},p={args:{title:void 0,value:{min:"1",max:"5"}}},c={args:{title:e.t("ingredients:filters.costUS.title"),value:{min:"2.5"}},render:t=>r.jsxs("div",{className:"pf-story-data-grid-numeric-range-filter-actions",children:[r.jsx(g,{...t}),r.jsx(g,{title:e.t("ingredients:filters.costEU.title"),value:{},onChange:t.onChange})]})},d={args:{title:e.t("ingredients:filters.costUS.title"),value:{},layout:"sidebar"}},u={args:{title:e.t("ingredients:filters.costUS.title"),value:{min:"2.5",max:"10"},layout:"sidebar"},play:async({canvasElement:t,args:i})=>{const n=w(t);await E.click(n.getByRole("button",{name:e.t("common:table.filter.clearFilter",{title:i.title})})),await C(i.onChange).toHaveBeenCalledWith({min:void 0,max:void 0})}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
