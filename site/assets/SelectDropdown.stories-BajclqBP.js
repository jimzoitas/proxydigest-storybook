import{j as m,r as d}from"./iframe-CePv-lBW.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-D54GsYlU.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-ZrI1RFMH.js";import"./index-CRbCcA_c.js";import"./index-Cek0URo6.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DEqCZMsU.js";import"./overlay-events-CAiV9Psu.js";import"./multi-search-select-DcWSilN3.js";import"./field-presentation-BzneZHU2.js";import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-CcCfomr0.js";import"./slot-BvsdG_Xk.js";import"./useRender-iarS9i92.js";import"./useRenderElement-CMBnKgDV.js";import"./Input-BGmfcndh.js";import"./useIsoLayoutEffect-CUC3MhZW.js";import"./useTimeout-DPofB2XJ.js";import"./useOnMount-CWOdLxsK.js";import"./useSetFieldFocused-BzEkQ8LV.js";import"./useBaseUiId-CADWuBAL.js";import"./reason-parts-Bw5MM_FC.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-H0fOaYiV.js";import"./search-DNXxOdBY.js";import"./createLucideIcon-DiXqwjyw.js";import"./popover-g2oo4TZx.js";/* empty css                 */import"./overlay-anchored-CtqTdKoV.js";import"./TooltipProvider-BeFLOjhj.js";import"./ReactStore-_IAzJR7R.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Do5DmRqN.js";import"./with-selector-DLFMtdh2.js";import"./FloatingRootStore-BWfvgMIL.js";import"./useOpenChangeComplete-DXzu0P9L.js";import"./useAnimationFrame-CN-Wwo8Y.js";import"./useTransitionStatus-4LO6T39z.js";import"./store-Bp7sAq7b.js";import"./useValueAsRef-MDqLawUC.js";import"./safePolygon-BJMij-EF.js";import"./useFocus-BP7niCQN.js";import"./usePopupHandleStore-XoHhHvAM.js";import"./FloatingPortalLite-BIF49pNo.js";import"./usePositioner-BLHsC2T-.js";import"./DirectionContext-iQf1EVj6.js";/* empty css                            */import"./PopoverPopup-DcU7BjVa.js";import"./useButton-D8Q-0Sn6.js";import"./useTriggerFocusGuards-CMGFLQ58.js";import"./useOpenInteractionType-D0e4EEH0.js";import"./inertValue-H5k_05Lu.js";import"./useTriggerSwitchTransition-8egAHt7D.js";import"./useAnchoredPopupScrollLock-B0aARRJD.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DGtrrClq.js";import"./PreviewCardPopup-CF5jYWY_.js";import"./use-group-length-BCRbC7t7.js";import"./ProxyLoader-BoMsFata.js";import"./useTranslation-D0tu5PHh.js";import"./Typography-XosuXTXE.js";import"./tooltip-BpdliXiR.js";import"./x-NGnIr3j0.js";import"./chevron-down-DC81Za3x.js";import"./check-VoNny95e.js";import"./DirectionProvider-CjI7J5W5.js";import"./chevron-up-BTFJReYL.js";import"./SelectSeparator-VVa1HP0j.js";import"./ListboxSeparator-Ww1_l43l.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DOntP4aX.js";import"./getPseudoElementBounds-DC_wBzAi.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-gxsCN2tZ.js";import"./CompositeList-D0xMZE7u.js";import"./useCompositeListItem-B_g9J-wp.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DkVUtOQ1.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
