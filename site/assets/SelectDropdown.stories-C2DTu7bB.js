import{j as m,r as d}from"./iframe-net_T0jR.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-4J0RCtaM.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-carr_pmW.js";import"./index-wTPs26Fs.js";import"./index-H0eOenwH.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-6vnY1gvf.js";import"./overlay-events-DzZYNSJq.js";import"./multi-search-select-Wb67jD1w.js";import"./field-presentation-CBRxllYg.js";import"./numeric-defaults-ob1_9KxY.js";import"./command-parts-BKoyV2FS.js";import"./slot-DBqeVdGK.js";import"./useRender-Cb00mRMY.js";import"./useRenderElement-BKpEJYHh.js";import"./Input-CAonSHdI.js";import"./useIsoLayoutEffect-D9kI9QX9.js";import"./useTimeout-DUF6Uu4t.js";import"./useOnMount-NjcTu8LR.js";import"./useSetFieldFocused-ETtpDEMq.js";import"./useBaseUiId-aLskPbeq.js";import"./reason-parts-CffzR5Pa.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Dk5VUn_I.js";import"./search-DcmpXzrk.js";import"./createLucideIcon-ySfb_Ts9.js";import"./popover-CxcgJDcN.js";/* empty css                 */import"./overlay-anchored-DDDoHrHp.js";import"./TooltipProvider-nlG-06dD.js";import"./ReactStore-CbHi_Cr3.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DhkBlt-t.js";import"./with-selector-D_zzDilS.js";import"./FloatingRootStore-CbhWKFqI.js";import"./useOpenChangeComplete-CpDm3r58.js";import"./useAnimationFrame-DAcPO0BP.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BdGDmEmg.js";import"./store-Crj55sJ1.js";import"./useValueAsRef-BJVYUQQy.js";import"./safePolygon-gVApHBD8.js";import"./useFocus-DeNrYLOS.js";import"./usePopupHandleStore-BbEN-HKw.js";import"./FloatingPortalLite-BI2HGBhS.js";import"./usePositioner-DezxryFt.js";import"./DirectionContext-BfVZfbn1.js";/* empty css                            */import"./PopoverPopup-DE7kn3ft.js";import"./useButton-uGD5l5DG.js";import"./useTriggerFocusGuards-Bpy1mPaE.js";import"./useOpenInteractionType-BAyHUGz1.js";import"./inertValue-6LvUQQqk.js";import"./useTriggerSwitchTransition-Rpazw7E7.js";import"./useAnchoredPopupScrollLock-BrF25YHd.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-puOnZfch.js";import"./PreviewCardPopup-DOc_9S-_.js";import"./use-group-length-DVW7SwSl.js";import"./ProxyLoader--1-0bfKZ.js";import"./useTranslation-CkKuXfGP.js";import"./Typography-VsA0FZ91.js";import"./tooltip-DvD3h6B8.js";import"./x-Bpt9rFp_.js";import"./chevron-down-ClK835mS.js";import"./check-BzPaAghc.js";import"./DirectionProvider-BwvJCFks.js";import"./chevron-up-DWXpwTNH.js";import"./SelectSeparator-1mRcLQsM.js";import"./ListboxSeparator--hIP68t7.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CLUYpoxv.js";import"./getPseudoElementBounds-C0cg-4CR.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BtMIl_VM.js";import"./CompositeList-ClIB_A0M.js";import"./useCompositeListItem-Cui5tORp.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CzIM-5Mu.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    value: "review"
  }
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: "draft",
    disabled: true
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    options: [{
      value: "draft",
      label: "Draft"
    }, {
      value: "review",
      label: "Ready for review"
    }]
  }
}`,...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    options: []
  }
}`,...p.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("combobox"));
    const menu = within(document.body);
    await expect(await menu.findByRole("option", {
      name: "Archived"
    })).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(menu.getByRole("option", {
      name: /Ready for review/
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Selected value: review");
    await expect(canvas.getByRole("combobox")).toHaveTextContent("Ready for review");
  }
}`,...s.parameters?.docs?.source}}};const oo=["Playground","Selected","Disabled","PlainOptions","EmptyOptions","ChooseOption"];export{s as ChooseOption,a as Disabled,p as EmptyOptions,n as PlainOptions,r as Playground,i as Selected,oo as __namedExportsOrder,eo as default};
