import{j as m,r as d}from"./iframe-CF2z4Ws0.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DqKfHItv.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-1UXpQfhl.js";import"./index-Ph_atVTc.js";import"./index-a-DXLTaZ.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BApjSmwu.js";import"./overlay-events-Do1GZ1fI.js";import"./multi-search-select-BMoj7oC3.js";import"./field-presentation-BmS4tNzt.js";import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-BujMIPs_.js";import"./slot-BrnL44dB.js";import"./useRender-BOSIaLtl.js";import"./useRenderElement-BVlZt_kw.js";import"./Input-BIUJ-kzY.js";import"./useIsoLayoutEffect-CGVigsOD.js";import"./useTimeout-B77OUowz.js";import"./useOnMount-DfKOv3SJ.js";import"./useSetFieldFocused-C4f9SbYg.js";import"./useBaseUiId-BkmxpZzc.js";import"./reason-parts-DpGyF_67.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-A7HEWwG-.js";import"./search-Ds3JeCUu.js";import"./createLucideIcon-DYnutoXH.js";import"./popover-CAslSUKX.js";/* empty css                 */import"./overlay-anchored-CJs44GiG.js";import"./TooltipProvider-CKyoN9BS.js";import"./ReactStore-Diz_9EPI.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Cjl83e0d.js";import"./with-selector-CWBhjIMH.js";import"./FloatingRootStore-CVbGQO-X.js";import"./useOpenChangeComplete-B2xS3UzN.js";import"./useAnimationFrame-L-HbKs6Q.js";import"./useTransitionStatus-dfgLb1Df.js";import"./store-DNZEgV7x.js";import"./useValueAsRef-tnYAwnbP.js";import"./safePolygon-CZmMmq8T.js";import"./useFocus-BjcPp8Oc.js";import"./usePopupHandleStore-DcLp69LB.js";import"./FloatingPortalLite-BrmeB071.js";import"./usePositioner-BNhB3pWF.js";import"./DirectionContext-DnvoCqye.js";/* empty css                            */import"./PopoverPopup-DjKfVe1c.js";import"./useButton-Dm-T6542.js";import"./useTriggerFocusGuards-n5K5El6C.js";import"./useOpenInteractionType-Bmta83N9.js";import"./inertValue-Dtvg3_Ul.js";import"./useTriggerSwitchTransition-Ckm5AsIR.js";import"./useAnchoredPopupScrollLock-D9zgCeLg.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DuPvxjTZ.js";import"./PreviewCardPopup-BLA_7h88.js";import"./use-group-length-HzJz2Bnm.js";import"./ProxyLoader-DwUMTa-p.js";import"./useTranslation-jjTlVt-8.js";import"./Typography-DgB_evzi.js";import"./tooltip-BIwR1ifu.js";import"./x-D9X5Qe8c.js";import"./chevron-down-MTVQdi5U.js";import"./check--yL32eQp.js";import"./DirectionProvider-DlVufiK2.js";import"./chevron-up-BsL91uvg.js";import"./SelectSeparator-DHQb4GI4.js";import"./ListboxSeparator-fNpAK-ib.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-B9LLP6Zh.js";import"./getPseudoElementBounds-vfopc-wu.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BT3ipwcr.js";import"./CompositeList-D1Vpa01x.js";import"./useCompositeListItem-CKQWPvhI.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-tlsKh2bg.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
