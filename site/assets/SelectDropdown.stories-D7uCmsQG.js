import{j as m,r as d}from"./iframe-eRYvOw86.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BnjovFbx.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-D0_RwLHe.js";import"./index-pX3PtzFR.js";import"./index-Cut7TVVc.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-D28jqS93.js";import"./overlay-events-Jqxd6fdY.js";import"./multi-search-select-gnTmd0to.js";import"./field-presentation-T_VlYWmD.js";import"./numeric-defaults-Da8AK_45.js";import"./command-parts-D8uHN4ML.js";import"./slot-C7wnkz7d.js";import"./useRender-CsxgYUPR.js";import"./useRenderElement-vnBGb2Z-.js";import"./Input-DhIDLepN.js";import"./useIsoLayoutEffect-BQZ1XA5L.js";import"./useTimeout-DsJP0p7K.js";import"./useOnMount-ZHsuRraI.js";import"./useSetFieldFocused-DOp7jiMv.js";import"./useBaseUiId-BjyiwiDb.js";import"./reason-parts-BVRH_-Gm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DX_JfOQS.js";import"./search-1deIj8lX.js";import"./createLucideIcon-Bs1u60wE.js";import"./popover-BsLZ1XcF.js";/* empty css                 */import"./overlay-anchored-TaYj5xPM.js";import"./TooltipProvider-FewZ-dIl.js";import"./ReactStore-B28Qn3cC.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CgTEqoyK.js";import"./with-selector-BQugqNFU.js";import"./FloatingRootStore-B-zDFNG9.js";import"./useOpenChangeComplete-CuCfZQ_w.js";import"./useAnimationFrame-HZjBZgyl.js";import"./useTransitionStatus-R4AAsuWI.js";import"./store-DPNfrg8V.js";import"./useValueAsRef-LVfBWa3I.js";import"./safePolygon-DhmV_mLk.js";import"./useFocus-d4S-Bua9.js";import"./usePopupHandleStore-CTial31r.js";import"./FloatingPortalLite-VD2AYGWU.js";import"./usePositioner-B7_Ax7nQ.js";import"./DirectionContext-nbmJR6IC.js";/* empty css                            */import"./PopoverPopup-BC8_NNVX.js";import"./useButton-CamXUw3F.js";import"./useTriggerFocusGuards-BMFwRuDj.js";import"./useOpenInteractionType-eligYheW.js";import"./inertValue-gkMjGiqx.js";import"./useTriggerSwitchTransition-BUjXAMQy.js";import"./useAnchoredPopupScrollLock-BKQLPNbk.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D2Hf5Kdy.js";import"./PreviewCardPopup-D_YX-oe9.js";import"./use-group-length-DZIqjTFc.js";import"./ProxyLoader-CdYGhYlv.js";import"./useTranslation-DhxWwZQn.js";import"./Typography-CCAf-t-p.js";import"./tooltip-Be_QgU_P.js";import"./x-xHHy__qQ.js";import"./chevron-down-BSI7D47D.js";import"./check-DA-jlwii.js";import"./DirectionProvider-BvxeofwU.js";import"./chevron-up-D-WnaUcs.js";import"./SelectSeparator-DHAdsS9i.js";import"./ListboxSeparator-gfHyiLNK.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BsRZdy4-.js";import"./getPseudoElementBounds-dpKVgkdv.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-C__x6tzB.js";import"./CompositeList-3c8T0GBJ.js";import"./useCompositeListItem-DGNYRdpi.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-AqTudbS6.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
