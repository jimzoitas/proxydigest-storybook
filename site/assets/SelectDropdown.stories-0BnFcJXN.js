import{j as m,r as d}from"./iframe-YRJxU8gE.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-9aWb9ugc.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-D_GOVKls.js";import"./index-Bh0OBY3s.js";import"./index-BFMQHWxK.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BR2_nTZ4.js";import"./overlay-events-CtWjuC1Y.js";import"./multi-search-select-yl1gNP0W.js";import"./field-presentation-D_QA4PKE.js";import"./numeric-defaults-BpAJhb5R.js";import"./command-parts-Cu8x6upQ.js";import"./slot-DtmaXrlL.js";import"./useRender-ikfuXbbN.js";import"./useRenderElement-8x492T6t.js";import"./Input-DViCAc7A.js";import"./useIsoLayoutEffect-3X58sVaN.js";import"./useTimeout-Ch4rWnmE.js";import"./useOnMount-BA8t-rR3.js";import"./useLabelableId-BJRTNGJ_.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CGamgoMf.js";import"./reason-parts-BGAujQ2W.js";import"./useValueChanged-D7W9NKSl.js";import"./search-BYMLGqzA.js";import"./createLucideIcon-9sqS3ya1.js";import"./popover-DXkEGLFF.js";/* empty css                 */import"./overlay-anchored-DnXB_V4b.js";import"./TooltipProvider-DKEq80UU.js";import"./ReactStore-CiILFgse.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-isb9BvqI.js";import"./with-selector-1DJS1frk.js";import"./FloatingRootStore-DoaIuyfV.js";import"./useOpenChangeComplete-DnKfY1Fm.js";import"./useAnimationFrame-DKCi3T6l.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BeSikODy.js";import"./store-D8DgEj8z.js";import"./useValueAsRef-DXpVHNFz.js";import"./safePolygon-nbKLEQug.js";import"./useFocus-5y4jY71O.js";import"./usePopupHandleStore-7EvS5vHM.js";import"./FloatingPortalLite-Y8_m7b6z.js";import"./usePositioner-BDd1D-8V.js";import"./DirectionContext-C4nlndpE.js";/* empty css                            */import"./PopoverPopup-mBmEPs_t.js";import"./useButton-C63-WLYP.js";import"./useTriggerFocusGuards-C3eOzYM4.js";import"./useOpenInteractionType-Cs0zO_43.js";import"./inertValue-DaQszY9P.js";import"./useTriggerSwitchTransition-mJjOrkWM.js";import"./useAnchoredPopupScrollLock-DVoiAo9Y.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BNz_zaBE.js";import"./PreviewCardPopup-BymAwNdj.js";import"./use-group-length-Bi9jPKdC.js";import"./ProxyLoader-D0r4kZNP.js";import"./useTranslation-BsfNSMVc.js";import"./Typography-Dht5svbY.js";import"./tooltip-B8II2BD_.js";import"./x-CRJAq0V0.js";import"./chevron-down-D3CKe1HT.js";import"./check-zkJ4dAtJ.js";import"./DirectionProvider-nNvLpjGm.js";import"./chevron-up-Cy1SiQf6.js";import"./SelectSeparator-BtpL8RCY.js";import"./ListboxSeparator-Cj1HC5H_.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CI8lgqPY.js";import"./getPseudoElementBounds-BAmT5MgT.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-Dq7-hUh9.js";import"./CompositeList-BLWuFubi.js";import"./useCompositeListItem-9xCW6ZT9.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DNQ-fT0i.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
