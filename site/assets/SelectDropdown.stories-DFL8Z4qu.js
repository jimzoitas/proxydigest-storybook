import{j as m,r as d}from"./iframe-ItAp_0GE.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-xtK5tWQX.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-Bnd68Nv1.js";import"./index-DwHkVX_z.js";import"./index-a1qAhn8z.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-Bh4G-0DG.js";import"./overlay-events-BbqnMBMg.js";import"./multi-search-select-5KKLBto2.js";import"./field-presentation-DDbSSeh7.js";import"./numeric-defaults-C4vUe1JI.js";import"./command-parts-Cd5MroUL.js";import"./slot-qFaV1TeC.js";import"./useRender-DLr0Rr56.js";import"./useRenderElement-Bn2aFjBJ.js";import"./Input-BfTZr7CB.js";import"./useIsoLayoutEffect-DDWw1Ynz.js";import"./useTimeout-HbMWBegj.js";import"./useOnMount-CSTIfzBV.js";import"./useSetFieldFocused-Cwx36XQg.js";import"./useBaseUiId-DJH3ehLG.js";import"./reason-parts-B4kE8WSv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Dy7OycmT.js";import"./search-DRJAafO1.js";import"./createLucideIcon-DPHEKMmy.js";import"./popover-ChS8Jwtj.js";/* empty css                 */import"./overlay-anchored-DRtgPE3f.js";import"./TooltipProvider-CqPb6atu.js";import"./ReactStore-CbHnW586.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C1vYdHk2.js";import"./with-selector-esk-vWVb.js";import"./FloatingRootStore-Do060W3j.js";import"./useOpenChangeComplete-BtmmzuBr.js";import"./useAnimationFrame-UoUDdjKj.js";import"./useTransitionStatus-BRMdSh9N.js";import"./store-DfUcIsNa.js";import"./useValueAsRef-etF0Ctre.js";import"./safePolygon-DH__y3s7.js";import"./useFocus-BDSWA8Ze.js";import"./usePopupHandleStore-BiblOH6t.js";import"./FloatingPortalLite-oUjcyF5U.js";import"./usePositioner-CulWJLAt.js";import"./DirectionContext-HX-vnGY-.js";/* empty css                            */import"./PopoverPopup-DQdqp30F.js";import"./useButton-D2c_jmQQ.js";import"./useTriggerFocusGuards-fjs5z-nE.js";import"./useOpenInteractionType-YLeWiEP4.js";import"./inertValue-__NMJ7rU.js";import"./useTriggerSwitchTransition-B-y1a6MK.js";import"./useAnchoredPopupScrollLock-BBxBpI2V.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DSw-CUQV.js";import"./PreviewCardPopup-DTQNrjUC.js";import"./use-group-length-DEDinJJL.js";import"./ProxyLoader-BH5ftLzt.js";import"./useTranslation-CPYctFyU.js";import"./Typography-VOM2QRYM.js";import"./tooltip-B0yoG3Un.js";import"./x-Duovc5E8.js";import"./chevron-down-D1cpIePo.js";import"./check-DTuP8fu7.js";import"./DirectionProvider-YMagLeI8.js";import"./chevron-up-Vpd71WpM.js";import"./SelectSeparator-B84G_q2D.js";import"./ListboxSeparator-BXwAYRh_.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BQNJesl4.js";import"./getPseudoElementBounds-DDCK1hPh.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-49-wtue2.js";import"./CompositeList-CXbc7oVI.js";import"./useCompositeListItem-BGy67Hi8.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CA0aILvi.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
