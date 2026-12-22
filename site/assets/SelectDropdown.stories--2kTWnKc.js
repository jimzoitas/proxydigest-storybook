import{j as m,r as d}from"./iframe-BoFvwZ_z.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-Bsq-PBTz.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DOYfkZDc.js";import"./index-qocHUfK2.js";import"./index-C2Vl5HY8.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-Cn3I3LUg.js";import"./overlay-events-C0OC9oR1.js";import"./multi-search-select-DOhkFeOd.js";import"./field-presentation-CCIfLfRk.js";import"./numeric-defaults-sbxQajHi.js";import"./command-parts-CQ-3Mf8V.js";import"./slot-ktVhwQPs.js";import"./useRender-DTv5buBI.js";import"./useRenderElement-BlTF8QMs.js";import"./Input-D1s83s1c.js";import"./useIsoLayoutEffect-D9PLWPfG.js";import"./useTimeout-CgmL7EOZ.js";import"./useOnMount-Yhc9111a.js";import"./useSetFieldFocused-BcB8nATV.js";import"./useBaseUiId-Ban0aTrJ.js";import"./reason-parts-BrnBRUwd.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DA2Ri49U.js";import"./search-IpEnPoKQ.js";import"./createLucideIcon-w4K3RC7v.js";import"./popover-plvhEqhZ.js";/* empty css                 */import"./overlay-anchored-CuIth3TT.js";import"./TooltipProvider-27rC1S3r.js";import"./ReactStore-DKArfAZy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CgJka2z7.js";import"./with-selector-DjCCC1Jc.js";import"./FloatingRootStore-BGnDm86T.js";import"./useOpenChangeComplete-JHrhsJtC.js";import"./useAnimationFrame-S666-2mt.js";import"./useTransitionStatus-p027k2SE.js";import"./store-BSZ0lvNb.js";import"./useValueAsRef-CX3BV7-N.js";import"./safePolygon-CGEchP5e.js";import"./useFocus-B28qOwEh.js";import"./usePopupHandleStore-DGOw_r75.js";import"./FloatingPortalLite-DyhN4Td3.js";import"./usePositioner-Cd59otKf.js";import"./DirectionContext-BF8gwR1H.js";/* empty css                            */import"./PopoverPopup-CA2hBqFp.js";import"./useButton-BIpOFsOv.js";import"./useTriggerFocusGuards-D66S1Kb_.js";import"./useOpenInteractionType-CY0wWaJp.js";import"./inertValue-CaaieSYX.js";import"./useTriggerSwitchTransition-Crk-514w.js";import"./useAnchoredPopupScrollLock-wLolPHmy.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BLLYRHFw.js";import"./PreviewCardPopup-Bghm-2c_.js";import"./use-group-length-CQ2gO4Bk.js";import"./ProxyLoader-CugYQmDm.js";import"./useTranslation-S2ARtcfK.js";import"./Typography-Cl7ZeNJZ.js";import"./tooltip-1KA7VHxS.js";import"./x-uTz959Xy.js";import"./chevron-down-gOnvCANw.js";import"./check-Dy51aUtB.js";import"./DirectionProvider-CxAkPS65.js";import"./chevron-up-DXZP0VRw.js";import"./SelectSeparator-ho02l2Bl.js";import"./ListboxSeparator-BWkWErrc.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BMcCD8Hy.js";import"./getPseudoElementBounds-dP1JILtq.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CsTk4GVg.js";import"./CompositeList-DQPfbZ5x.js";import"./useCompositeListItem-DgMAAj7P.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-V99PX1w2.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
