import{j as m,r as d}from"./iframe-Cld12ChX.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-NtEHCgsU.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BeJ6kIQ3.js";import"./index-CTIHwEJZ.js";import"./index-xXXtggAi.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DBdZBv-u.js";import"./overlay-events-BLLZIMQ0.js";import"./multi-search-select-CGKaw374.js";import"./field-presentation-DH5BYzxv.js";import"./numeric-defaults-C8oNDY07.js";import"./command-parts-KQR2dFLP.js";import"./slot-Cqg-IdmC.js";import"./useRender-C1ARz6q1.js";import"./useRenderElement-CA0pG72-.js";import"./Input-CvXmFGf3.js";import"./useIsoLayoutEffect-eNE6ThSY.js";import"./useTimeout-Bh7zSkQk.js";import"./useOnMount-C008nIH9.js";import"./useSetFieldFocused-izFj-wcS.js";import"./useBaseUiId-DduRU168.js";import"./reason-parts-0aWmHeVY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C8B-Glfo.js";import"./search-TJ6dO2NW.js";import"./createLucideIcon-ChrHQaGe.js";import"./popover-Uw8LrKdz.js";/* empty css                 */import"./overlay-anchored-92VTekWl.js";import"./TooltipProvider-sRBsvznR.js";import"./ReactStore-FdTYNa1-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BesMRCxc.js";import"./with-selector-HdoWamaY.js";import"./FloatingRootStore-BTuKOXGQ.js";import"./useOpenChangeComplete-D9YItNp8.js";import"./useAnimationFrame-B8bjdPx4.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-B5qULjK_.js";import"./store-DcQ0zbxC.js";import"./useValueAsRef-DEt09udl.js";import"./safePolygon-BR2RNxO8.js";import"./useFocus-D0_fBjL2.js";import"./usePopupHandleStore-DIgwCRXp.js";import"./FloatingPortalLite-DvhTN7d6.js";import"./usePositioner-DH2etGhW.js";import"./DirectionContext-SVD5npQi.js";/* empty css                            */import"./PopoverPopup-Bmf_6syI.js";import"./useButton-VEsODvxV.js";import"./useTriggerFocusGuards-CbNBaHob.js";import"./useOpenInteractionType-ClBDmOPK.js";import"./inertValue-DRFX7EUF.js";import"./useTriggerSwitchTransition-CBjluOkb.js";import"./useAnchoredPopupScrollLock-Cap4zIaJ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CrTcDCIP.js";import"./PreviewCardPopup-DZg1_tc2.js";import"./use-group-length-BNgrw7aQ.js";import"./ProxyLoader-D_cKrEYZ.js";import"./useTranslation-D25ZWRB_.js";import"./Typography-DSJGEKjJ.js";import"./tooltip-DDvqROqW.js";import"./x-BxYtBuah.js";import"./chevron-down-Z9r7I_CX.js";import"./check-OWeWabbt.js";import"./DirectionProvider-DPP_hnAe.js";import"./chevron-up-CS0jZiEH.js";import"./SelectSeparator-Dg8G2edx.js";import"./ListboxSeparator-BsC9TaaZ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CMwMkUOg.js";import"./getPseudoElementBounds-C4KjCCuE.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BzjgQbmQ.js";import"./CompositeList-C0Uj_fel.js";import"./useCompositeListItem-ar4PHvXG.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BnrEz3-7.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
