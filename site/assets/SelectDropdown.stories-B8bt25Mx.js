import{j as m,r as d}from"./iframe-D0xNt0SJ.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-CSBsNk6l.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DUBaMr69.js";import"./index-DDD7mMC-.js";import"./index-Cy9N1Age.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-C-bMkl1s.js";import"./overlay-events-CfSTpcEX.js";import"./multi-search-select-F65sxXlu.js";import"./field-presentation-uojBt-Dz.js";import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-qQfINywe.js";import"./slot-D0Ack9VL.js";import"./useRender-cjxyjSJ3.js";import"./useRenderElement-D9GLNK89.js";import"./Input-DY_3TQkO.js";import"./useIsoLayoutEffect-C9Op6ngM.js";import"./useTimeout-BxdbtGE3.js";import"./useOnMount-CfbaswBk.js";import"./useSetFieldFocused-D-zhXdCj.js";import"./useBaseUiId-D16seD9D.js";import"./reason-parts-DmjD0NLx.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C1GUkxA2.js";import"./search-DMRx7ok5.js";import"./createLucideIcon-3e0SK1Ft.js";import"./popover-BoUiI44S.js";/* empty css                 */import"./overlay-anchored-CE20w1h1.js";import"./TooltipProvider-m1vHXRg0.js";import"./ReactStore-DAxdj1Np.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D7PrDDmj.js";import"./with-selector-DkOoq3Nq.js";import"./FloatingRootStore-BSdvZbaU.js";import"./useOpenChangeComplete-BmQXlqEK.js";import"./useAnimationFrame-CocdTabW.js";import"./useTransitionStatus-CsnvVUWz.js";import"./store-CZgHIwqD.js";import"./useValueAsRef-B-6A0nWU.js";import"./safePolygon-CbTg5juN.js";import"./useFocus-Cg5qDFwP.js";import"./usePopupHandleStore-jFTB02BH.js";import"./FloatingPortalLite-DghdrfOC.js";import"./usePositioner-kS5a9jJ9.js";import"./DirectionContext-BlAZe7wD.js";/* empty css                            */import"./PopoverPopup-CkBslgIQ.js";import"./useButton-CT0PrBrU.js";import"./useTriggerFocusGuards-C179kEnH.js";import"./useOpenInteractionType-C66DeriJ.js";import"./inertValue-Bl_EIbOx.js";import"./useTriggerSwitchTransition-DguB0DOP.js";import"./useAnchoredPopupScrollLock-DZL5kqMK.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-X9t0CG-9.js";import"./PreviewCardPopup-DOyTicIH.js";import"./use-group-length-3zXwb3Rv.js";import"./ProxyLoader-B3_wep7Y.js";import"./useTranslation-DKbPzRib.js";import"./Typography-DvLvV5ov.js";import"./tooltip-DW1Ms-ak.js";import"./x-yzmanGHo.js";import"./chevron-down-mC8WV0Wx.js";import"./check-C5MSZVn7.js";import"./DirectionProvider-X_ws4KD4.js";import"./chevron-up-D_QMwuWB.js";import"./SelectSeparator-rzNBFZHf.js";import"./ListboxSeparator-C6vboPZt.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-D1ay0L6N.js";import"./getPseudoElementBounds-ClA4ub2J.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BxIs8FWD.js";import"./CompositeList-CzX4kEZg.js";import"./useCompositeListItem-DO1jXbv6.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DJiSIo4e.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
