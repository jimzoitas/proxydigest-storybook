import{j as m,r as d}from"./iframe-B69oMrzx.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-dVuwItKw.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-uUx1MgbT.js";import"./index-CV5fMyIf.js";import"./index-D94Nps8l.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BmgPW-mM.js";import"./overlay-events-DTKLzTV-.js";import"./multi-search-select-BGKP_u-D.js";import"./field-presentation-XYtQNy54.js";import"./numeric-defaults-Da8AK_45.js";import"./command-parts-BGru95fm.js";import"./slot-DgyURsWo.js";import"./useRender-Qc0Dfvpw.js";import"./useRenderElement-uvKygCrS.js";import"./Input-cg_3FPH_.js";import"./useIsoLayoutEffect-BGD7jfQk.js";import"./useTimeout-B20nLTnV.js";import"./useOnMount-BWVFDxbU.js";import"./useSetFieldFocused-DwMgINNK.js";import"./useBaseUiId-Bo7VP1IA.js";import"./reason-parts-B_hpkUhN.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CLMU9x5I.js";import"./search-DlTpzO2_.js";import"./createLucideIcon-Bff3bk32.js";import"./popover-s8ug6qnc.js";/* empty css                 */import"./overlay-anchored-CJAlW3VO.js";import"./TooltipProvider-Bx6lSdQg.js";import"./ReactStore-A4ypEhQa.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-w8fUjcte.js";import"./with-selector-BPxRF2t4.js";import"./FloatingRootStore-DXyprZmF.js";import"./useOpenChangeComplete-DbTTZdbb.js";import"./useAnimationFrame-Co37yyfz.js";import"./useTransitionStatus-D1q0CDS-.js";import"./store-DrVHfd9m.js";import"./useValueAsRef-riDCYBAW.js";import"./safePolygon-Btba_pLt.js";import"./useFocus-B_bJ5HqB.js";import"./usePopupHandleStore-ByYxxVIc.js";import"./FloatingPortalLite-DOF1UVy0.js";import"./usePositioner-C0vLmpO8.js";import"./DirectionContext-BjzoifhI.js";/* empty css                            */import"./PopoverPopup-CzZx-7ld.js";import"./useButton-08JcNsG2.js";import"./useTriggerFocusGuards-BhLJjPbb.js";import"./useOpenInteractionType-BhLFdyP-.js";import"./inertValue-C0eGclUW.js";import"./useTriggerSwitchTransition-tLorG-vq.js";import"./useAnchoredPopupScrollLock-BsXchED2.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CvYvSEgM.js";import"./PreviewCardPopup-GIJ8J4b6.js";import"./use-group-length-BuoQpfZu.js";import"./ProxyLoader-_0Vnz0Yf.js";import"./useTranslation-D9wtnHAe.js";import"./Typography-DAvGZiuT.js";import"./tooltip-CxdpJb3C.js";import"./x-Dxv7nZqv.js";import"./chevron-down-qZqOVk1G.js";import"./check-CceFVmvx.js";import"./DirectionProvider-C4xnvohX.js";import"./chevron-up-C63uL4n1.js";import"./SelectSeparator-DzU-4rwn.js";import"./ListboxSeparator-ClK29WIm.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BeNW-lKu.js";import"./getPseudoElementBounds-UTsUhIhk.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CeXOoOuV.js";import"./CompositeList-BajVZj_6.js";import"./useCompositeListItem-DUdxRL-f.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-AxKh1dpu.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
