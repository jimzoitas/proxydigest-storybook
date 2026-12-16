import{j as m,r as d}from"./iframe-IrDTGiWi.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DIWr_dne.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DBQnkdA5.js";import"./index-CS9r_v_1.js";import"./index-D6et2Ewu.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-AMzLCYgW.js";import"./overlay-events-CQ7q02wP.js";import"./multi-search-select-BdYRlqYJ.js";import"./field-presentation-hbujTT78.js";import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-CK_JbxNf.js";import"./slot-DVk4Api8.js";import"./useRender-DPN7cyCy.js";import"./useRenderElement-CPCQbTbF.js";import"./Input-Bph5XGEu.js";import"./useIsoLayoutEffect-AihMj8VP.js";import"./useTimeout-BgI6cLjt.js";import"./useOnMount-Dflp9aT-.js";import"./useSetFieldFocused-DA72ME_U.js";import"./useBaseUiId-BFHsJs3M.js";import"./reason-parts-bZI5Q683.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BOG0-026.js";import"./search-DH-vXBye.js";import"./createLucideIcon-CDeiKUBa.js";import"./popover-08mcTCM4.js";/* empty css                 */import"./overlay-anchored-BG0hUrp3.js";import"./TooltipProvider-BUjVtlIx.js";import"./ReactStore-DYGbkr1B.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DK07hTNQ.js";import"./with-selector-BAjighfD.js";import"./FloatingRootStore-BBL8cxwe.js";import"./useOpenChangeComplete-Bh1BeCL1.js";import"./useAnimationFrame-DMVsKf-k.js";import"./useTransitionStatus-BW4SZMFc.js";import"./store-C1iqk8lW.js";import"./useValueAsRef-CX8Ga49Y.js";import"./safePolygon-znpFOq1d.js";import"./useFocus-ChT9OXDI.js";import"./usePopupHandleStore-DnbHAuSM.js";import"./FloatingPortalLite-BJiu6RnC.js";import"./usePositioner-DywVRy8_.js";import"./DirectionContext-C60_knaI.js";/* empty css                            */import"./PopoverPopup-DDFBVt3y.js";import"./useButton-CXhKe4zg.js";import"./useTriggerFocusGuards-DyiL0Llu.js";import"./useOpenInteractionType-BM37SVmV.js";import"./inertValue-BEwELs3w.js";import"./useTriggerSwitchTransition-D2dtmrI1.js";import"./useAnchoredPopupScrollLock-DNqjXG5z.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C5NyGTv8.js";import"./PreviewCardPopup-924Jksgt.js";import"./use-group-length-TqeqneAS.js";import"./ProxyLoader-D7N7yX69.js";import"./useTranslation-BgA_nCQG.js";import"./Typography-zaTf61Lo.js";import"./tooltip-BdaN2Jru.js";import"./x-DSRiWklO.js";import"./chevron-down-DGSnAI0u.js";import"./check-Dk8m_sYN.js";import"./DirectionProvider-DlBtykIp.js";import"./chevron-up-CLetxjby.js";import"./SelectSeparator-BK3G_MtF.js";import"./ListboxSeparator-hdnxuyf-.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-ulFlMTAJ.js";import"./getPseudoElementBounds-DYD3GKeX.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-ajQdHTfS.js";import"./CompositeList-DRjlYxS8.js";import"./useCompositeListItem-B6NzK_Gi.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-uRf08vFZ.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
