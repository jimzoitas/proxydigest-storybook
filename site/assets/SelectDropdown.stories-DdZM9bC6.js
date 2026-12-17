import{j as m,r as d}from"./iframe-Blf-cEp-.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BoMXez8e.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DCAPUOLj.js";import"./index-JBymQhh4.js";import"./index-DqamgHyc.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CfNiv5I8.js";import"./overlay-events-CcP95SN8.js";import"./multi-search-select-TgtpAcIk.js";import"./field-presentation-D2JwzNSh.js";import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-CFIw4IeY.js";import"./slot-CfSgMZzs.js";import"./useRender-CE8ZORXh.js";import"./useRenderElement-CQd3PZbv.js";import"./Input-DfglQDkR.js";import"./useIsoLayoutEffect-CwJrE09h.js";import"./useTimeout-Cwm6XW9G.js";import"./useOnMount-C5xyuiY5.js";import"./useSetFieldFocused-CX-2MhhT.js";import"./useBaseUiId-BaWnTrzW.js";import"./reason-parts-CR61N-gO.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C1qhQNW9.js";import"./search-DxhUgcgf.js";import"./createLucideIcon-5dgP6OuR.js";import"./popover-cLKO_dW1.js";/* empty css                 */import"./overlay-anchored-vf7tCROp.js";import"./TooltipProvider-Cw0V9ocF.js";import"./ReactStore-XSHAMq9d.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BOHIkS-p.js";import"./with-selector-bf6RWJFN.js";import"./FloatingRootStore-DRphEEWf.js";import"./useOpenChangeComplete-BGYdVCkW.js";import"./useAnimationFrame-q9AP3YRu.js";import"./useTransitionStatus-AkBvtA2m.js";import"./store-ugduJlKs.js";import"./useValueAsRef-DJk93XNf.js";import"./safePolygon-3YVxjLYD.js";import"./useFocus-BcXkcGc8.js";import"./usePopupHandleStore-yJLk-NZ7.js";import"./FloatingPortalLite-CxqWKoHH.js";import"./usePositioner-Bqo68RpP.js";import"./DirectionContext-Cncw-KbL.js";/* empty css                            */import"./PopoverPopup-Bv7Kqldw.js";import"./useButton-CCJSIU5B.js";import"./useTriggerFocusGuards-S1FbjzzD.js";import"./useOpenInteractionType-NQ3p7KY2.js";import"./inertValue-Su958yIv.js";import"./useTriggerSwitchTransition-C1og-MK0.js";import"./useAnchoredPopupScrollLock-8TlPz8WF.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CHRtuMWW.js";import"./PreviewCardPopup-DkAh8Nws.js";import"./use-group-length-DWFx32Wk.js";import"./ProxyLoader-B0Y0U8YK.js";import"./useTranslation-CjoAHMlG.js";import"./Typography-Ce-vBA1W.js";import"./tooltip-Tw_fz2Df.js";import"./x-BYEDN4yQ.js";import"./chevron-down-Bl60HOGg.js";import"./check-Cy6XBxTh.js";import"./DirectionProvider-BwK2HBCR.js";import"./chevron-up-DewXfVYc.js";import"./SelectSeparator-ClSnuML8.js";import"./ListboxSeparator-DVGKWktr.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-gU60HVvW.js";import"./getPseudoElementBounds-Cgmf97mS.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DVSReKUj.js";import"./CompositeList-qLvBxTxf.js";import"./useCompositeListItem-ClDIF2rf.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DFJpMVD5.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
