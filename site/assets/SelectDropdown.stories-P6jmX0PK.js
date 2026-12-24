import{j as m,r as d}from"./iframe-n_ScVHF3.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-B2JDvuBK.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DAvAvDCC.js";import"./index-DD8GbDvT.js";import"./index-DsqXYM8e.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-NOib7ehm.js";import"./overlay-events-dstkmn7W.js";import"./multi-search-select-B8jU61FE.js";import"./field-presentation-DbzsY3kL.js";import"./numeric-defaults-Da8AK_45.js";import"./command-parts-AUd937Uz.js";import"./slot-4DYAcWoG.js";import"./useRender-BZ3-OvAK.js";import"./useRenderElement-C7hcBxpO.js";import"./Input-CCW-8SoO.js";import"./useIsoLayoutEffect-BZKGYXe5.js";import"./useTimeout-BBcPGpJf.js";import"./useOnMount-Cw4jf3FR.js";import"./useSetFieldFocused-D8bygEfC.js";import"./useBaseUiId-Dpnpus15.js";import"./reason-parts-CNCo8mYi.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BKYJljo9.js";import"./search-DoQgQ21h.js";import"./createLucideIcon-D1HmzuNl.js";import"./popover-B2Us1aS3.js";/* empty css                 */import"./overlay-anchored-C9ZL9W_n.js";import"./TooltipProvider-ygT3PXNb.js";import"./ReactStore-Emwdxf2x.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-De-Ox9GT.js";import"./with-selector-BFSFTC8l.js";import"./FloatingRootStore-Cv85cgfB.js";import"./useOpenChangeComplete-D6-gflYs.js";import"./useAnimationFrame-D4Nu98MX.js";import"./useTransitionStatus-q_lChy1m.js";import"./store-C-uiUAqD.js";import"./useValueAsRef-HRq-obav.js";import"./safePolygon-BPzDueYI.js";import"./useFocus-B-_Q8PL8.js";import"./usePopupHandleStore-Dj-ePxuT.js";import"./FloatingPortalLite-CJu7IfXl.js";import"./usePositioner-BcXTW_Yl.js";import"./DirectionContext-IP5nSCl9.js";/* empty css                            */import"./PopoverPopup-C5EJwWEh.js";import"./useButton-DDFxKfLq.js";import"./useTriggerFocusGuards-qEAvnnB7.js";import"./useOpenInteractionType-Dx8Q7pf6.js";import"./inertValue-BMQK3D6v.js";import"./useTriggerSwitchTransition-D8DVCOUO.js";import"./useAnchoredPopupScrollLock-BoyVnyAk.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CNFrXcR5.js";import"./PreviewCardPopup-CEy6Vk43.js";import"./use-group-length-COr15W1t.js";import"./ProxyLoader-DbVR5REh.js";import"./useTranslation-DH7P2AVx.js";import"./Typography-i3GGS_l1.js";import"./tooltip-BcytRwcL.js";import"./x-BSDMqESt.js";import"./chevron-down-DZxOWalT.js";import"./check-CUiC3xyw.js";import"./DirectionProvider-XyZQk_CM.js";import"./chevron-up-CuD5K3jw.js";import"./SelectSeparator-C2aWLP9k.js";import"./ListboxSeparator-CZZhS3YN.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DzNxQxrt.js";import"./getPseudoElementBounds-C2eOWTug.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CX4hE-kk.js";import"./CompositeList-DdlzO2sn.js";import"./useCompositeListItem-CgFo8bk9.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DgWL0R8P.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
