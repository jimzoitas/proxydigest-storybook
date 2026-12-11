import{j as m,r as d}from"./iframe-bx1BQzm6.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-C_uJxLD7.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-B4sXfG3f.js";import"./index-xTWx6iXD.js";import"./index-BxRpWlUK.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BQ8ugrl1.js";import"./overlay-events-B1zGF0RD.js";import"./multi-search-select-BT45EBpc.js";import"./field-presentation-BCRXTqwV.js";import"./numeric-defaults-CN59OtHQ.js";import"./command-parts-DlsT8QQ2.js";import"./slot-BgchImPt.js";import"./useRender-DbXroS5Q.js";import"./useRenderElement-D0oljFZp.js";import"./Input-Bg81SXre.js";import"./useIsoLayoutEffect-9pcHsK5O.js";import"./useTimeout-DYCiqA3v.js";import"./useOnMount-C6B4gTt3.js";import"./useSetFieldFocused-TNzBohPL.js";import"./useBaseUiId-BMeNzec2.js";import"./reason-parts-Dnz53NAh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CQ-tgJpf.js";import"./search-DUorG0NS.js";import"./createLucideIcon-B-QvU1tI.js";import"./popover-DPHUICuo.js";/* empty css                 */import"./overlay-anchored-CFYiJvZ4.js";import"./TooltipProvider-i7HhfSF0.js";import"./ReactStore-I97tKfGM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DFRUqh6P.js";import"./with-selector-CO1OmYH1.js";import"./FloatingRootStore-BzpfVwP3.js";import"./useOpenChangeComplete-CdV3QwN4.js";import"./useAnimationFrame-Dz6uLpnZ.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cj0FRuTx.js";import"./store-Ccrvqmow.js";import"./useValueAsRef-CNz25wvN.js";import"./safePolygon-Hv1GYpXL.js";import"./useFocus-BrKcoAfA.js";import"./usePopupHandleStore-D8RzqS7n.js";import"./FloatingPortalLite-WHowzOpj.js";import"./usePositioner-Cl9DveIb.js";import"./DirectionContext-DwXBHn6f.js";/* empty css                            */import"./PopoverPopup-B3z2hW8M.js";import"./useButton-Ba9Czrrh.js";import"./useTriggerFocusGuards-B2e0VOxV.js";import"./useOpenInteractionType-DGlPU9KK.js";import"./inertValue-D3Nmoc8f.js";import"./useTriggerSwitchTransition-CXC6GTMa.js";import"./useAnchoredPopupScrollLock-D2Jret7B.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B_vIj8Yh.js";import"./PreviewCardPopup-BJBPlH-9.js";import"./use-group-length-DkPhMSn-.js";import"./ProxyLoader-D-2awEGJ.js";import"./useTranslation-CIIzysMc.js";import"./Typography-CGbAc33C.js";import"./tooltip-3GBByBe4.js";import"./x-CQwJFxD4.js";import"./chevron-down-UTN5wRwx.js";import"./check-DosVc6EI.js";import"./DirectionProvider-BQD2xGV5.js";import"./chevron-up-Cqt7efb5.js";import"./SelectSeparator-CgZz22db.js";import"./ListboxSeparator-BENhK0Zn.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-l_lzF0Fx.js";import"./getPseudoElementBounds-7Elt58Sx.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-Pcpcfooy.js";import"./CompositeList-CdeSN778.js";import"./useCompositeListItem-CCoFBI6s.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-dUIGeZXg.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
