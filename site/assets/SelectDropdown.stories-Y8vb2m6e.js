import{j as m,r as d}from"./iframe-DB1jACKI.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-jSLSfDSC.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DkOqKva3.js";import"./index-CF6P66qM.js";import"./index-DLJds-SL.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BxNWjRBz.js";import"./overlay-events-UTKjizEs.js";import"./multi-search-select-CMaeBYqx.js";import"./field-presentation-CEG-EXjd.js";import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-C1oMBHB1.js";import"./slot-DdlWe0cK.js";import"./useRender-GUUkZQ3s.js";import"./useRenderElement-DV94N1za.js";import"./Input-BaGWOMcs.js";import"./useIsoLayoutEffect-BIdXnrGE.js";import"./useTimeout-DjbdSKQy.js";import"./useOnMount-DIdLK7j7.js";import"./useSetFieldFocused-DcCKavGl.js";import"./useBaseUiId-BW76iwe0.js";import"./reason-parts-BbrdaB8F.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BT2uoDCM.js";import"./search-EQjAGBLh.js";import"./createLucideIcon-BELevFOz.js";import"./popover-BpB_EHTv.js";/* empty css                 */import"./overlay-anchored-XMyps_Cs.js";import"./TooltipProvider-DC4UeEgD.js";import"./ReactStore-DTIa0gq2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DgYh1FnP.js";import"./with-selector-1JxoSEai.js";import"./FloatingRootStore--LUGtixD.js";import"./useOpenChangeComplete-DBrFdafb.js";import"./useAnimationFrame-B6p2IlV2.js";import"./useTransitionStatus-6_pzLKnk.js";import"./store-Ba86JWYk.js";import"./useValueAsRef-D4Drpnuv.js";import"./safePolygon-DhY_Tslt.js";import"./useFocus-Da26qj62.js";import"./usePopupHandleStore-CtSwnvcY.js";import"./FloatingPortalLite-Do-gFEHF.js";import"./usePositioner-DcLHBHIU.js";import"./DirectionContext-DcGCmC4x.js";/* empty css                            */import"./PopoverPopup-r1zfY2vQ.js";import"./useButton-C2xU1xaP.js";import"./useTriggerFocusGuards-WfbwHaSC.js";import"./useOpenInteractionType-B7wjIgOy.js";import"./inertValue-CgeSZgmF.js";import"./useTriggerSwitchTransition-lWDHRYN0.js";import"./useAnchoredPopupScrollLock-BB6HQXH_.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DvCpgLsn.js";import"./PreviewCardPopup-CsrzCPI2.js";import"./use-group-length-wGsaeLiF.js";import"./ProxyLoader-CFOlIrdz.js";import"./useTranslation-CZ4MdD_0.js";import"./Typography-BbOLlCFx.js";import"./tooltip-D_WhZMmP.js";import"./x-DwR_BooL.js";import"./chevron-down-Oyw6Otw7.js";import"./check-B_-i9-mN.js";import"./DirectionProvider-DdZd1IXg.js";import"./chevron-up-DTfYEQRS.js";import"./SelectSeparator-By_2r5Jx.js";import"./ListboxSeparator-CDr9Uy-i.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-C7FZHCMO.js";import"./getPseudoElementBounds-CChzIXFU.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-ClODCd7k.js";import"./CompositeList-CIo09Qyc.js";import"./useCompositeListItem-BsnnIsmB.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-lVhd2hci.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
