import{j as m,r as d}from"./iframe-CCD7yW7m.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BtCRZBLf.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DhYurAIm.js";import"./index-BVd_80gc.js";import"./index-EMCozEzO.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CPgnlxA6.js";import"./overlay-events-keLBN2t4.js";import"./multi-search-select-CF7G2_E9.js";import"./field-presentation-Ce0L8f-M.js";import"./numeric-defaults-Da8AK_45.js";import"./command-parts-BEHV6tRf.js";import"./slot-1crwLoVa.js";import"./useRender-edJbQRi8.js";import"./useRenderElement-C6JOu2sW.js";import"./Input-C0R08rPw.js";import"./useIsoLayoutEffect-DAwEiFTv.js";import"./useTimeout-CaNRHT8j.js";import"./useOnMount-CESId2e0.js";import"./useSetFieldFocused-ETXecELd.js";import"./useBaseUiId-CTilaqLr.js";import"./reason-parts-DLl43Bcy.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Derkazf3.js";import"./search-Cd-hT_70.js";import"./createLucideIcon-o2Gsw-4W.js";import"./popover-BpkAaALN.js";/* empty css                 */import"./overlay-anchored-CYdPgTjg.js";import"./TooltipProvider-Bvh9Iq_D.js";import"./ReactStore-DLRXfLhv.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D5IFsZ75.js";import"./with-selector-EIRVA5Bb.js";import"./FloatingRootStore-D_zeIpzC.js";import"./useOpenChangeComplete-DZOqWCdG.js";import"./useAnimationFrame-CmZA4fLQ.js";import"./useTransitionStatus-CfjW_Fn2.js";import"./store-DhkPVDBC.js";import"./useValueAsRef-wovJ5DUe.js";import"./safePolygon-Clyw6i1p.js";import"./useFocus-jAIr8oeA.js";import"./usePopupHandleStore-jJCzXYO7.js";import"./FloatingPortalLite-equ8SKcL.js";import"./usePositioner-C24Z4m0P.js";import"./DirectionContext-CdhVRKwb.js";/* empty css                            */import"./PopoverPopup-DIDw3M-k.js";import"./useButton-OgavLgYL.js";import"./useTriggerFocusGuards-Bo8-_koC.js";import"./useOpenInteractionType-7aXP3oEi.js";import"./inertValue-B61LVso7.js";import"./useTriggerSwitchTransition-DM6C0QQo.js";import"./useAnchoredPopupScrollLock-05ZaWAHO.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BwmsJEQW.js";import"./PreviewCardPopup-5XcLnhAw.js";import"./use-group-length-BLFH5KSC.js";import"./ProxyLoader-Crag4rCs.js";import"./useTranslation-CIZ4uD_l.js";import"./Typography-YCNrmvja.js";import"./tooltip-Bj3X-PJ2.js";import"./x-CXFn8myU.js";import"./chevron-down-DHG3gavN.js";import"./check-ICDU9aq8.js";import"./DirectionProvider-DqDFvveE.js";import"./chevron-up-CUnBHrUJ.js";import"./SelectSeparator-C5GgIP1C.js";import"./ListboxSeparator-BHLHLHpS.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-0Aobam8_.js";import"./getPseudoElementBounds-BFPV_cy4.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-COq0sLYD.js";import"./CompositeList-_0wN4VEJ.js";import"./useCompositeListItem-y6t22nN-.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-k0E7CIAG.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
