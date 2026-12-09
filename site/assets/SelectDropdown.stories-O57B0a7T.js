import{j as m,r as d}from"./iframe-CfKBnCUd.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-B5y7HiJ8.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-D40Wsfq1.js";import"./index-DUJ6hegu.js";import"./index-CGR0KIYx.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CRQTXkfH.js";import"./overlay-events-HAtPEPXs.js";import"./multi-search-select-CxnT-1Zu.js";import"./field-presentation-DjA5NLWA.js";import"./numeric-defaults-CmUSL4q5.js";import"./command-parts-ng5ZKAnV.js";import"./slot-DNusnqAx.js";import"./useRender-DMd5YUHM.js";import"./useRenderElement-Dmrbhuur.js";import"./Input-CD3ef0pz.js";import"./useIsoLayoutEffect-BglMdVdz.js";import"./useTimeout-C5NVk_HA.js";import"./useOnMount-DtaYkCmB.js";import"./useLabelableId-BD_19kZD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BiWTZ0sb.js";import"./reason-parts-DSiXyT6r.js";import"./useValueChanged-PTVN_jcE.js";import"./search-C-JknS52.js";import"./createLucideIcon-CshIKdXh.js";import"./popover-4tsz3L0W.js";/* empty css                 */import"./overlay-anchored-D4q4B3NF.js";import"./TooltipProvider-CtmHUHec.js";import"./ReactStore-DQ6uVMVH.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BOwTw7pb.js";import"./with-selector-DSY6396l.js";import"./FloatingRootStore-DsE4WGBW.js";import"./useOpenChangeComplete-BojOYX_D.js";import"./useAnimationFrame-C-xyWkvy.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-tPLCSNkN.js";import"./store-D4wyFsu9.js";import"./useValueAsRef-DhMwZSuy.js";import"./safePolygon-E1fGsQy2.js";import"./useFocus-BgOUS6ej.js";import"./usePopupHandleStore-B00NbtTL.js";import"./FloatingPortalLite-D6I1jRrr.js";import"./usePositioner-9fPbnh5E.js";import"./DirectionContext-kyJDBViA.js";/* empty css                            */import"./PopoverPopup-BmDXCwrl.js";import"./useButton-BAU3lwms.js";import"./useTriggerFocusGuards-DiFVs4Hn.js";import"./useOpenInteractionType-DsiEx0sn.js";import"./inertValue-DysnPYIo.js";import"./useTriggerSwitchTransition-DtEeM4lj.js";import"./useAnchoredPopupScrollLock-CMa3NISR.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BV7xBPcd.js";import"./PreviewCardPopup-WEyuBj3o.js";import"./use-group-length-cqh620CS.js";import"./ProxyLoader-SDy-G8TQ.js";import"./useTranslation-OgPsB4CM.js";import"./Typography-BVYONtmL.js";import"./tooltip-D1T5_EYK.js";import"./x-BCo7f3c7.js";import"./chevron-down-CrXzFADO.js";import"./check-CRLqy4Yb.js";import"./DirectionProvider-Cu7JBVbm.js";import"./chevron-up-Clvm5stB.js";import"./SelectSeparator-v1DwWunr.js";import"./ListboxSeparator-Nf5g50On.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BCAwVKx8.js";import"./getPseudoElementBounds-BYwuGmpq.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-D7d3s3dZ.js";import"./CompositeList-4X1oIyy1.js";import"./useCompositeListItem-x6AQpEg3.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-Bye3Qbu9.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
