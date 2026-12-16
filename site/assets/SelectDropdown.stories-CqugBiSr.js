import{j as m,r as d}from"./iframe-snrmB4nh.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DIvNOHYQ.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-Daz80LmQ.js";import"./index-CRwRjB5t.js";import"./index-BoHotjR1.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CMqh-22x.js";import"./overlay-events-kmsJrsmx.js";import"./multi-search-select-BNVYBNOa.js";import"./field-presentation-BmzICopI.js";import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-GRBnADeV.js";import"./slot-CyUd_LR4.js";import"./useRender-oz-3--eE.js";import"./useRenderElement-BMqBeobL.js";import"./Input-BWpe4M_c.js";import"./useIsoLayoutEffect-BFc0fVzT.js";import"./useTimeout-BBQymEmj.js";import"./useOnMount-DDNdZcNC.js";import"./useSetFieldFocused-vpQ6DKhP.js";import"./useBaseUiId-DGqih4xV.js";import"./reason-parts-DZjOfIx7.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B-WYrg0W.js";import"./search-c9SV0nhc.js";import"./createLucideIcon-DuQp4mt0.js";import"./popover-DYBQnZAO.js";/* empty css                 */import"./overlay-anchored-T5MBsLUs.js";import"./TooltipProvider-C5_60GmH.js";import"./ReactStore-CoYVv9W-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-vjcbC3Vq.js";import"./with-selector-D4gKcW_y.js";import"./FloatingRootStore-ev8v7zzF.js";import"./useOpenChangeComplete-8_2FpptF.js";import"./useAnimationFrame-D51Dap7G.js";import"./useTransitionStatus-BVZuZOle.js";import"./store-CTYNcLWf.js";import"./useValueAsRef-xzBFxz3Q.js";import"./safePolygon-D1J0rEKB.js";import"./useFocus-BmOpTAs9.js";import"./usePopupHandleStore-D53L32OC.js";import"./FloatingPortalLite-DTH5wfu0.js";import"./usePositioner-BiH-K8TK.js";import"./DirectionContext-DfNlpfU_.js";/* empty css                            */import"./PopoverPopup-CLaAloVf.js";import"./useButton-DmX1Tacp.js";import"./useTriggerFocusGuards-bRWcsg0W.js";import"./useOpenInteractionType-Djpn7YY9.js";import"./inertValue-CcXPAfmw.js";import"./useTriggerSwitchTransition-raJ-L0-N.js";import"./useAnchoredPopupScrollLock-DC-M0TC3.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CANSYYyI.js";import"./PreviewCardPopup-BTMwitND.js";import"./use-group-length-DfMnM0fO.js";import"./ProxyLoader-d4nwgTaz.js";import"./useTranslation-lcwFJqn8.js";import"./Typography-BM4Vkh-T.js";import"./tooltip-B5fO3Ezj.js";import"./x-DYBW5svR.js";import"./chevron-down-BdzXuVy3.js";import"./check-CS1AiAnR.js";import"./DirectionProvider-DN6tYJuO.js";import"./chevron-up-C0D1CiLW.js";import"./SelectSeparator-kl_xUC3f.js";import"./ListboxSeparator-CE2aFZ04.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-B-V1rsjm.js";import"./getPseudoElementBounds-Dr9GjRJ9.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-ByBplbD1.js";import"./CompositeList-CqRHrgo3.js";import"./useCompositeListItem-az_r8ML9.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DowS8cV1.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
