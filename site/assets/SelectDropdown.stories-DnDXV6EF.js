import{j as m,r as d}from"./iframe-i6MhiFmr.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BjIrKvwl.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BEiLi02N.js";import"./index-BAMbBy-A.js";import"./index-C-_TaBGm.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-imGat_Ga.js";import"./overlay-events-D4KwljgR.js";import"./multi-search-select-CoxYwG73.js";import"./field-presentation-n0hIP6AC.js";import"./numeric-defaults-Cin2B-GS.js";import"./command-parts-CjTyYKU7.js";import"./slot-DrluBz35.js";import"./useRender-CryY0McL.js";import"./useRenderElement-DEUxJ01l.js";import"./Input-CT_D6bN8.js";import"./useIsoLayoutEffect-qt-2j0HM.js";import"./useTimeout-COJ1QIy3.js";import"./useOnMount-B3WsoRBk.js";import"./useSetFieldFocused-C_pAfgA5.js";import"./useBaseUiId-CQxdFwWv.js";import"./reason-parts-SzwBIZPd.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C9B2t9SU.js";import"./search-H9DJvZSx.js";import"./createLucideIcon-B0jLMITO.js";import"./popover-B7_eroSe.js";/* empty css                 */import"./overlay-anchored-DMHKYXJY.js";import"./TooltipProvider-BeSksmg8.js";import"./ReactStore-n0eYyWf3.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BofqVeyE.js";import"./with-selector-CUMX5_9m.js";import"./FloatingRootStore-CwOAcSS5.js";import"./useOpenChangeComplete-DODbWNlg.js";import"./useAnimationFrame-BbYp5k4A.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BNVEEc9Q.js";import"./store-D7AvrXKW.js";import"./useValueAsRef-BWz2dVya.js";import"./safePolygon-I8aT1HhO.js";import"./useFocus-C80RStvH.js";import"./usePopupHandleStore-CNF1s_tK.js";import"./FloatingPortalLite-CHGyyRED.js";import"./usePositioner-BWPf2C92.js";import"./DirectionContext-DA4HGf3-.js";/* empty css                            */import"./PopoverPopup-4CjT94h2.js";import"./useButton-I8cm330z.js";import"./useTriggerFocusGuards-QgB_khAp.js";import"./useOpenInteractionType-D5Ip4UbL.js";import"./inertValue-B9C81SgQ.js";import"./useTriggerSwitchTransition-CpbNz1ZG.js";import"./useAnchoredPopupScrollLock-IQmdn-T0.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Citmf9SN.js";import"./PreviewCardPopup-Dfz2Fhpo.js";import"./use-group-length-adssTbQP.js";import"./ProxyLoader-ZkKsCu6p.js";import"./useTranslation-CZ6RVEXY.js";import"./Typography-BxpSwpCJ.js";import"./tooltip-D9tDevAd.js";import"./x-CCNNFnel.js";import"./chevron-down-1_G9d_wZ.js";import"./check-4Wya3u96.js";import"./DirectionProvider-CwkOA0ZR.js";import"./chevron-up-DTuwdgm1.js";import"./SelectSeparator-F4zS07oA.js";import"./ListboxSeparator-CQpWOaqb.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DS_YlGlY.js";import"./getPseudoElementBounds-Cuc3VwNT.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CZBjwCPz.js";import"./CompositeList-DetBHp-D.js";import"./useCompositeListItem-D3F5zxWy.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-Dg7R9UNL.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
