import{j as m,r as d}from"./iframe-Dxr7CVIE.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-CjNlXnvc.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-B4xQXTD0.js";import"./index-BOLwkZTI.js";import"./index-CJ9iHKvi.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-Bt70nhNj.js";import"./overlay-events-CwWKakUl.js";import"./multi-search-select-BKdaxFTG.js";import"./field-presentation-C4_N3uuW.js";import"./numeric-defaults-sbxQajHi.js";import"./command-parts-DTNDkY5v.js";import"./slot-D0up52cd.js";import"./useRender-DF-cvTnJ.js";import"./useRenderElement-DvoHItal.js";import"./Input-BbRvk2Eg.js";import"./useIsoLayoutEffect-CUi-MD0V.js";import"./useTimeout-C7URB-Lg.js";import"./useOnMount-jO5yLTcY.js";import"./useSetFieldFocused-DuejbcXQ.js";import"./useBaseUiId-DYi_bsYB.js";import"./reason-parts-BFoQs12W.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CY08bFCS.js";import"./search-q6WorKjD.js";import"./createLucideIcon-Cwx1vhk1.js";import"./popover-C6G6wEpY.js";/* empty css                 */import"./overlay-anchored-B_Cra-G1.js";import"./TooltipProvider-DtAKS2dE.js";import"./ReactStore-Cx8VfdJV.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BLlTy3cE.js";import"./with-selector-DjFx6Pp6.js";import"./FloatingRootStore-Zf4nKGeW.js";import"./useOpenChangeComplete-BozKz8Hs.js";import"./useAnimationFrame-BVHBBlDP.js";import"./useTransitionStatus-3ZiMSfgv.js";import"./store-CaqJTLtn.js";import"./useValueAsRef-ogD5FjGB.js";import"./safePolygon-BkmjwbUA.js";import"./useFocus-CW56JPPF.js";import"./usePopupHandleStore-B6sxngwG.js";import"./FloatingPortalLite-NuidKsAp.js";import"./usePositioner-Ck2op_yL.js";import"./DirectionContext-hiIylarO.js";/* empty css                            */import"./PopoverPopup-BBbIi-Ae.js";import"./useButton-L8v5M9ol.js";import"./useTriggerFocusGuards-Wto24-O9.js";import"./useOpenInteractionType-CB5VPUx-.js";import"./inertValue-B1XldobL.js";import"./useTriggerSwitchTransition-DQTtC0-m.js";import"./useAnchoredPopupScrollLock-yRe6KBjU.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BIatfnJi.js";import"./PreviewCardPopup-CMb86G3t.js";import"./use-group-length-PDwzKduq.js";import"./ProxyLoader-B2HQJkMz.js";import"./useTranslation-C3Uqj-KE.js";import"./Typography-BDZ11thx.js";import"./tooltip-BMlTwKLm.js";import"./x-B_zFRhBK.js";import"./chevron-down-Dq-eTG48.js";import"./check-55kQhKNh.js";import"./DirectionProvider-Brj8VGxv.js";import"./chevron-up-CjElC6wF.js";import"./SelectSeparator-eYLyrUQ_.js";import"./ListboxSeparator-CyFaTYeR.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DHT2m9Qa.js";import"./getPseudoElementBounds-CKPY5J2R.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-etFLtPRK.js";import"./CompositeList-COE-lpMG.js";import"./useCompositeListItem-DTKjuBRj.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DziSJ9M4.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    options: []
  }
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};const eo=["Playground","Selected","Disabled","PlainOptions","EmptyOptions","ChooseOption"];export{p as ChooseOption,a as Disabled,s as EmptyOptions,n as PlainOptions,r as Playground,i as Selected,eo as __namedExportsOrder,$e as default};
