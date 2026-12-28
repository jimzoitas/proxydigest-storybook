import{j as m,r as d}from"./iframe-CZYXov9P.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-CKVLQuqc.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-Dh7U98k4.js";import"./index-qqs3jrHD.js";import"./index-B4bYgqv-.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-C7if_8Wv.js";import"./overlay-events-hIRfM7SB.js";import"./multi-search-select-DAwwrpqP.js";import"./field-presentation-B00Kmy3w.js";import"./numeric-defaults-Da8AK_45.js";import"./command-parts-B9FJPG9_.js";import"./slot-C7_yGlsc.js";import"./useRender-1UC7_SBj.js";import"./useRenderElement-C88YytSA.js";import"./Input-D1UAEcB1.js";import"./useIsoLayoutEffect-BG3bqcnA.js";import"./useTimeout-BnD7fZD4.js";import"./useOnMount-BuCKk5Ka.js";import"./useSetFieldFocused-DD7jXZKX.js";import"./useBaseUiId-DTFqjkTF.js";import"./reason-parts-_38d1tBM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-uZgjJKwk.js";import"./search-DPHsz8SI.js";import"./createLucideIcon-DaXqdCyH.js";import"./popover-DMEStGJx.js";/* empty css                 */import"./overlay-anchored-BKXhZUfd.js";import"./TooltipProvider-BByk0VGs.js";import"./ReactStore-BWHBA7OI.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DLX5dtfz.js";import"./with-selector-DdFjKt5H.js";import"./FloatingRootStore-ClyfcUv-.js";import"./useOpenChangeComplete-CNyXWUc9.js";import"./useAnimationFrame-DQ1Ck22J.js";import"./useTransitionStatus-RcdWyG8G.js";import"./store-BvO1PRRU.js";import"./useValueAsRef-B4iSPVF9.js";import"./safePolygon-ByJ7R1Xh.js";import"./useFocus-1jSjBk2-.js";import"./usePopupHandleStore-CLJk3QDz.js";import"./FloatingPortalLite-BAEkAdJm.js";import"./usePositioner--z6Q7cwv.js";import"./DirectionContext-BrbNk4qZ.js";/* empty css                            */import"./PopoverPopup-3gx-C76S.js";import"./useButton-ZZa8EQIy.js";import"./useTriggerFocusGuards-B5U31Ak-.js";import"./useOpenInteractionType-hHOo9-ZX.js";import"./inertValue-Cn4z4Yit.js";import"./useTriggerSwitchTransition-DemwJz7C.js";import"./useAnchoredPopupScrollLock-dpLGid5J.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DBOStxYi.js";import"./PreviewCardPopup-GlfisKHm.js";import"./use-group-length-ePeHNEGn.js";import"./ProxyLoader-DX02wkrM.js";import"./useTranslation-jlF0yXPU.js";import"./Typography-0lKFv6BE.js";import"./tooltip-Cp3pQPeR.js";import"./x-CeGkXHtd.js";import"./chevron-down-nbGondK3.js";import"./check-bDjQNYqq.js";import"./DirectionProvider-MIwxTnAD.js";import"./chevron-up-BSt2EohJ.js";import"./SelectSeparator-1loJDTH9.js";import"./ListboxSeparator-6-aBMXxF.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CRRMWmJ-.js";import"./getPseudoElementBounds-BIOApeIF.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-LXNH-8S0.js";import"./CompositeList-C263R77s.js";import"./useCompositeListItem-Djb1g42f.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CIGJ-kuS.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
