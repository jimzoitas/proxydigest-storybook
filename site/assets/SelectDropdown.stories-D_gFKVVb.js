import{j as m,r as d}from"./iframe-DHcDB0YW.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-FpKrt1ZV.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-Dv2J6h78.js";import"./index-B1RUuqpb.js";import"./index-B82iKqUg.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-pBVSx_ve.js";import"./overlay-events-CRTom4RS.js";import"./multi-search-select-1xwIAG5t.js";import"./field-presentation-ayovLFqX.js";import"./numeric-defaults-Da8AK_45.js";import"./command-parts-CY9layMH.js";import"./slot-DIzRze-N.js";import"./useRender-BJlFxVMz.js";import"./useRenderElement-DOmKKNlb.js";import"./Input-skhbCtUJ.js";import"./useIsoLayoutEffect-BXm1TZes.js";import"./useTimeout-2Sep51aK.js";import"./useOnMount-q0Dh6xEj.js";import"./useSetFieldFocused-Fs8pf88D.js";import"./useBaseUiId-CYJ716ff.js";import"./reason-parts-CyKaMdPu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B_pZsCdI.js";import"./search-D5UeFvHS.js";import"./createLucideIcon-BasMycqt.js";import"./popover-D7VYTBT7.js";/* empty css                 */import"./overlay-anchored-DriC98L4.js";import"./TooltipProvider-B_4WuIfs.js";import"./ReactStore-Dguh_e7i.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D9xBgxJh.js";import"./with-selector-BcMimMEQ.js";import"./FloatingRootStore-BjwuT0jR.js";import"./useOpenChangeComplete-CTUAqlry.js";import"./useAnimationFrame-C13GG-rO.js";import"./useTransitionStatus-MXwWujfm.js";import"./store-_iBGVssZ.js";import"./useValueAsRef-DHE9X3Xf.js";import"./safePolygon-CP21T9_l.js";import"./useFocus-B2wLFbtG.js";import"./usePopupHandleStore-CK9vS8iT.js";import"./FloatingPortalLite-Ia80SNuw.js";import"./usePositioner-Dr3xMYiN.js";import"./DirectionContext-BsA0zXUG.js";/* empty css                            */import"./PopoverPopup-DzxPUOg5.js";import"./useButton-DWp3Zw9Y.js";import"./useTriggerFocusGuards-DRhJBKhk.js";import"./useOpenInteractionType-CJJwLZKo.js";import"./inertValue-jxQrE7sd.js";import"./useTriggerSwitchTransition-Dgyup_1x.js";import"./useAnchoredPopupScrollLock-BvRxezh5.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dv4ELNbK.js";import"./PreviewCardPopup-DUYPJ5P3.js";import"./use-group-length-DCUk0c6C.js";import"./ProxyLoader-flvbIOXk.js";import"./useTranslation-2rwJI-UD.js";import"./Typography-BblNJcEe.js";import"./tooltip-C1Ut_m1A.js";import"./x-x8CSuHN5.js";import"./chevron-down-uo6G8Z6v.js";import"./check-BCEkTAdQ.js";import"./DirectionProvider-Dl0f6ZDv.js";import"./chevron-up-CBIQlivx.js";import"./SelectSeparator-6i36BnYo.js";import"./ListboxSeparator-9q3iDbR7.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-6eABcNym.js";import"./getPseudoElementBounds-DYZq5D_e.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-QuWredSU.js";import"./CompositeList-vPDhSii-.js";import"./useCompositeListItem-D15fZ_PL.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DRwOc6uV.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
