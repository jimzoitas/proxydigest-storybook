import{j as m,r as d}from"./iframe-BmByrr4k.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-4t7Zkpu0.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BxRRsGiD.js";import"./index-DmV6dYil.js";import"./index-CwVL2OWv.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-Kt5kWpM6.js";import"./overlay-events-C68PBcn2.js";import"./multi-search-select-DakxZOr6.js";import"./field-presentation-DQT6Vwd_.js";import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-B7wFeodE.js";import"./slot-BbxtmZtN.js";import"./useRender-C8ubuo-j.js";import"./useRenderElement-CfYZvgoT.js";import"./Input-DD0fP2hm.js";import"./useIsoLayoutEffect-y9zYCbI9.js";import"./useTimeout-DQdmNlAx.js";import"./useOnMount-YcWfIKnH.js";import"./useSetFieldFocused-BHmC5-LJ.js";import"./useBaseUiId-jbywS4kT.js";import"./reason-parts-BifPFf0I.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-D7Iobklf.js";import"./search-CjkSyNO8.js";import"./createLucideIcon-BQUw3Uu4.js";import"./popover-DmKtdzQe.js";/* empty css                 */import"./overlay-anchored-Dt2LDSIo.js";import"./TooltipProvider-C7D8AY8y.js";import"./ReactStore-_Syk8YGd.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DNqVLOCM.js";import"./with-selector-BKTtyo5F.js";import"./FloatingRootStore-Fm0xhTKI.js";import"./useOpenChangeComplete-BcmCRlcX.js";import"./useAnimationFrame-BZ3rQzxo.js";import"./useTransitionStatus-HDGJAzXy.js";import"./store-BVPEdeLH.js";import"./useValueAsRef-C9YDvKq3.js";import"./safePolygon-DuvU5AMw.js";import"./useFocus-Doacxioh.js";import"./usePopupHandleStore-ifvmwZBK.js";import"./FloatingPortalLite-Da5_-kUs.js";import"./usePositioner-viivgkqg.js";import"./DirectionContext-D1rFwH0B.js";/* empty css                            */import"./PopoverPopup-DaFRKQlq.js";import"./useButton-DROOd3Sf.js";import"./useTriggerFocusGuards-p6wxS6iu.js";import"./useOpenInteractionType-Buxdimoz.js";import"./inertValue-DQ36W6ew.js";import"./useTriggerSwitchTransition-t4pwqFSX.js";import"./useAnchoredPopupScrollLock-ptlUjc82.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CScRHtOw.js";import"./PreviewCardPopup-i32_zeTh.js";import"./use-group-length-on68hQXC.js";import"./ProxyLoader-CQDBrIOy.js";import"./useTranslation-CvrIsu5J.js";import"./Typography-fxH6OEMs.js";import"./tooltip-Ds5tKIh-.js";import"./x-CXTWtnTb.js";import"./chevron-down-DhyTJcl-.js";import"./check-CfdZ-wkW.js";import"./DirectionProvider-iNCb-p_j.js";import"./chevron-up-XXWH0PaB.js";import"./SelectSeparator-DsYW2qFe.js";import"./ListboxSeparator-1GhQyvVz.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CSDMzOHY.js";import"./getPseudoElementBounds-tOmcMYww.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-Bx9vbgZ1.js";import"./CompositeList-BeyQfYhf.js";import"./useCompositeListItem-CDS4PSal.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CztcifKB.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
