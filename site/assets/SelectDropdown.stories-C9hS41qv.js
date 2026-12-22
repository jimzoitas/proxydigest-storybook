import{j as m,r as d}from"./iframe-DS38tlwA.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-ur09Px4u.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-Df8bFQbt.js";import"./index-woNNJcVp.js";import"./index-BVyozNeY.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-GnJ08PrW.js";import"./overlay-events-DNZixeR7.js";import"./multi-search-select-BlNXl9Q_.js";import"./field-presentation-BMJhbCsc.js";import"./numeric-defaults-sbxQajHi.js";import"./command-parts-BfOtV0w8.js";import"./slot-GiT_7ipc.js";import"./useRender-CqMLDYTE.js";import"./useRenderElement-DhT0WgEh.js";import"./Input-CV9012as.js";import"./useIsoLayoutEffect-D3-usqtk.js";import"./useTimeout-Dzw9xdNq.js";import"./useOnMount-Dd8B6dOM.js";import"./useSetFieldFocused-B4reVj6B.js";import"./useBaseUiId-CU9BbGyA.js";import"./reason-parts-8kWFBmGR.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BPYmcgnx.js";import"./search-BDJrS-oB.js";import"./createLucideIcon-B5f6it8c.js";import"./popover-D1YHQ8bS.js";/* empty css                 */import"./overlay-anchored-CEahVMFd.js";import"./TooltipProvider-NevY1d4P.js";import"./ReactStore-wVlTanvr.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-nnyMRiJU.js";import"./with-selector-qgj8eU0E.js";import"./FloatingRootStore-DWTq_RwN.js";import"./useOpenChangeComplete-BH5pI6rK.js";import"./useAnimationFrame-BboKuPlh.js";import"./useTransitionStatus-CPuZAShk.js";import"./store-CXbDNlSx.js";import"./useValueAsRef-BtW20yCi.js";import"./safePolygon-DSXWwRD2.js";import"./useFocus-gBsq5RNF.js";import"./usePopupHandleStore-D3MYV5ny.js";import"./FloatingPortalLite-BD1XrpWY.js";import"./usePositioner-NEsAVv8F.js";import"./DirectionContext-C3_Dp3lr.js";/* empty css                            */import"./PopoverPopup-rFZgH1YX.js";import"./useButton-92HJYP5o.js";import"./useTriggerFocusGuards-r-TEy_U5.js";import"./useOpenInteractionType-BSeWQXSH.js";import"./inertValue-BXKuiUe0.js";import"./useTriggerSwitchTransition-C7EGDkPU.js";import"./useAnchoredPopupScrollLock-BJSbU3Qn.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BQ6nMVlh.js";import"./PreviewCardPopup-CTdOFlJi.js";import"./use-group-length-6UDD42Fc.js";import"./ProxyLoader-CPRqmgJ4.js";import"./useTranslation-DZXuPg8t.js";import"./Typography-DG1ozhO5.js";import"./tooltip-Bvq7jeRe.js";import"./x-DomQn2ce.js";import"./chevron-down-BP4c6Pew.js";import"./check-DBKwjzsb.js";import"./DirectionProvider-I0-d_wG3.js";import"./chevron-up-BGc6qwkc.js";import"./SelectSeparator-BmYm5l3X.js";import"./ListboxSeparator-LPWKhHxd.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CYCshRkf.js";import"./getPseudoElementBounds-DCPRjRZt.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-YIfv7z9z.js";import"./CompositeList-DGwT3WSt.js";import"./useCompositeListItem-CQX1mgg0.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-d9HE95d7.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
