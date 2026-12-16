import{j as m,r as d}from"./iframe-Cq0FzqGP.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DSofbme9.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BiGPuR1I.js";import"./index-DyMwBoYK.js";import"./index-8IVUTq3J.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-B1uafFfH.js";import"./overlay-events-BDWZBAbS.js";import"./multi-search-select-CsUTPf-f.js";import"./field-presentation-DgIdMfUE.js";import"./numeric-defaults-Vreoz46H.js";import"./command-parts-CItI-RbK.js";import"./slot-BNyB-jIO.js";import"./useRender-yz0QPwAv.js";import"./useRenderElement-CPc6_VJv.js";import"./Input-_A0N22yw.js";import"./useIsoLayoutEffect-BzpyiqH4.js";import"./useTimeout-4ELH1jn1.js";import"./useOnMount-DJ79A94A.js";import"./useSetFieldFocused-C44-zCas.js";import"./useBaseUiId-PS4GeQJ1.js";import"./reason-parts--n9IShq8.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-0OV5UAxp.js";import"./search-eZhup-5x.js";import"./createLucideIcon-CPHZC6SH.js";import"./popover-DYz6zlCm.js";/* empty css                 */import"./overlay-anchored-B5HD0wYN.js";import"./TooltipProvider-RqEpg4dk.js";import"./ReactStore-O1aeXhln.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-sTxiHb9N.js";import"./with-selector-C-CUhB3S.js";import"./FloatingRootStore-CQ_Pa8k2.js";import"./useOpenChangeComplete-7y5DLATX.js";import"./useAnimationFrame-B4vwVrUK.js";import"./useTransitionStatus-ByQ7zztp.js";import"./store-CaH_fJBa.js";import"./useValueAsRef-hTvDnzf6.js";import"./safePolygon-9Of2eB8S.js";import"./useFocus-BIqLJ8Jz.js";import"./usePopupHandleStore-CeGdPG9Y.js";import"./FloatingPortalLite-DycuOaRi.js";import"./usePositioner-DvVwYtcf.js";import"./DirectionContext-BrHa6tvj.js";/* empty css                            */import"./PopoverPopup-BxT9gZG7.js";import"./useButton-BRGtowih.js";import"./useTriggerFocusGuards-UGjgiXo7.js";import"./useOpenInteractionType-DEVhWPCu.js";import"./inertValue-CLjrn2Cg.js";import"./useTriggerSwitchTransition-Cn7-Uv4v.js";import"./useAnchoredPopupScrollLock-BaqyOZ-S.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BmfC3WDZ.js";import"./PreviewCardPopup-BtqkJ48M.js";import"./use-group-length-Be3Tzbb9.js";import"./ProxyLoader-BzWeFBxZ.js";import"./useTranslation-CYn3fQ0u.js";import"./Typography-TrdChg7F.js";import"./tooltip-B0uxSRw6.js";import"./x-CTBRgeJv.js";import"./chevron-down-Cz90F_PP.js";import"./check-CxJCr3tE.js";import"./DirectionProvider-gOVvOglB.js";import"./chevron-up-BRPKMzy9.js";import"./SelectSeparator-CAHDY3y5.js";import"./ListboxSeparator-BNQ15yvR.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-C6cIpFJY.js";import"./getPseudoElementBounds-C_hqVYaa.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BeEkbh1A.js";import"./CompositeList-voR7JET7.js";import"./useCompositeListItem-LOf3FlHC.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DziFGLS2.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
