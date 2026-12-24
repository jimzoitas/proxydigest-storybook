import{j as m,r as d}from"./iframe-5QSDXv4I.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BrqHy02L.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-C8ah_3Ip.js";import"./index-CVO9Hsgf.js";import"./index-DZLiKZ1P.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-Bgl0-RNo.js";import"./overlay-events-CMb4Guca.js";import"./multi-search-select-BYnV9z0N.js";import"./field-presentation-D-HiPOYZ.js";import"./numeric-defaults-Da8AK_45.js";import"./command-parts-WREVP8gW.js";import"./slot-BWY0TfhF.js";import"./useRender-K7g8eDsE.js";import"./useRenderElement-BSKaawJZ.js";import"./Input-BgLL59Wg.js";import"./useIsoLayoutEffect-DXNOcR2g.js";import"./useTimeout-DX0UUkDV.js";import"./useOnMount-BnGMAJpP.js";import"./useSetFieldFocused-2FjEcqVL.js";import"./useBaseUiId-CneiHNAg.js";import"./reason-parts-C0VYfhX_.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-HO2m8Cb4.js";import"./search-BkxBXYb8.js";import"./createLucideIcon-B0LATc6u.js";import"./popover-DSsIlHBP.js";/* empty css                 */import"./overlay-anchored-WhH_4kCi.js";import"./TooltipProvider-CzNRARRS.js";import"./ReactStore-CG0Y7ktm.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BqwbDGdv.js";import"./with-selector-C2UiKt2V.js";import"./FloatingRootStore-CzTdHmu1.js";import"./useOpenChangeComplete-CumvkbLi.js";import"./useAnimationFrame-S99RLuN1.js";import"./useTransitionStatus-BCFY-7cj.js";import"./store-Df40xXOE.js";import"./useValueAsRef-BqOXz-Sd.js";import"./safePolygon-DFt0-jeU.js";import"./useFocus-Cx3IuI7G.js";import"./usePopupHandleStore-BWFh4yVz.js";import"./FloatingPortalLite-DjvnnKzY.js";import"./usePositioner-Clise7ZY.js";import"./DirectionContext-D9IJpZG1.js";/* empty css                            */import"./PopoverPopup-DxpmreOk.js";import"./useButton-DGuC7t7a.js";import"./useTriggerFocusGuards-mDDtbcAp.js";import"./useOpenInteractionType-BDkGZGjB.js";import"./inertValue-2HIy9nI7.js";import"./useTriggerSwitchTransition-A2Y0Clku.js";import"./useAnchoredPopupScrollLock-DTax4CJX.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BlorhNqh.js";import"./PreviewCardPopup-C15F6Qtw.js";import"./use-group-length-CA0dKVMe.js";import"./ProxyLoader-3qTiF88t.js";import"./useTranslation-BQeVKSBp.js";import"./Typography-D7vHs3Bf.js";import"./tooltip-DBcfeD8m.js";import"./x-C-lyNFQo.js";import"./chevron-down-B0eP41hu.js";import"./check-CSsNGx78.js";import"./DirectionProvider-uTRwhpVE.js";import"./chevron-up-BVBThmvO.js";import"./SelectSeparator-zi7KGG5f.js";import"./ListboxSeparator-DXTMVDS9.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-m386SHpM.js";import"./getPseudoElementBounds-ClvYoggI.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-B55Hxtvb.js";import"./CompositeList-NhAm6nO8.js";import"./useCompositeListItem-D1GtVZc6.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CWx45GEM.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
