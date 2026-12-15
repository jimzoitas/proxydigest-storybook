import{j as m,r as d}from"./iframe-CUHLA5n3.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DA1R8dJK.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BXPFxGpK.js";import"./index-B-bGIMrX.js";import"./index-DPIPaQ4b.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-Bor7Hx28.js";import"./overlay-events-CtzghA8O.js";import"./multi-search-select-DOT4IkRF.js";import"./field-presentation-Cix0AL0S.js";import"./numeric-defaults-BaDIK_fA.js";import"./command-parts-Z-6jHHAA.js";import"./slot-CCyN7NjP.js";import"./useRender-BqRDaO4H.js";import"./useRenderElement-BE7jofem.js";import"./Input-bytcg6m-.js";import"./useIsoLayoutEffect-BO2ESdjM.js";import"./useTimeout-DhqKD_6C.js";import"./useOnMount-CY5FIaQ3.js";import"./useSetFieldFocused-BG-xgBWM.js";import"./useBaseUiId-D5Z4rB7B.js";import"./reason-parts-CJH9feQU.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-qc7OSVBb.js";import"./search-MdAaQGU0.js";import"./createLucideIcon-DR1t2LB9.js";import"./popover-Cl-EPQsz.js";/* empty css                 */import"./overlay-anchored-CpJNjD6L.js";import"./TooltipProvider-DKVYU3eR.js";import"./ReactStore-C-0XVJ5A.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-4VCqnoc_.js";import"./with-selector-CDjEsok9.js";import"./FloatingRootStore-CCYtIsYD.js";import"./useOpenChangeComplete-N5270bBx.js";import"./useAnimationFrame-BLcQDv82.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Di8tVzIZ.js";import"./store-BeiOrnmn.js";import"./useValueAsRef-BsIQv08l.js";import"./safePolygon-8k7EsOXa.js";import"./useFocus-DPIb_trR.js";import"./usePopupHandleStore-B2ZbqY8z.js";import"./FloatingPortalLite-ug-csIqe.js";import"./usePositioner-B03p3FUt.js";import"./DirectionContext-CVS1QAYF.js";/* empty css                            */import"./PopoverPopup-DOAPjQd4.js";import"./useButton-DXYqfqRo.js";import"./useTriggerFocusGuards-Dk1Geq9E.js";import"./useOpenInteractionType-CESq9FT8.js";import"./inertValue-Capxxs-P.js";import"./useTriggerSwitchTransition-B5d-8pz5.js";import"./useAnchoredPopupScrollLock-UZ2OBV_7.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-F_2dbiZ6.js";import"./PreviewCardPopup-DQz3VBPA.js";import"./use-group-length-BTTaWZdx.js";import"./ProxyLoader-CDB6HnR4.js";import"./useTranslation-Bwk8ef2J.js";import"./Typography-akxoEqvz.js";import"./tooltip-WBLwBBF5.js";import"./x-FRIF4CFG.js";import"./chevron-down-DcoteXUe.js";import"./check-BUE_-PGu.js";import"./DirectionProvider-D5oUGpqk.js";import"./chevron-up-CwOLXVK4.js";import"./SelectSeparator-BGhX9b3e.js";import"./ListboxSeparator-BY_48xPM.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BtZMFxGl.js";import"./getPseudoElementBounds-BjNuHx-z.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-5JpthMSf.js";import"./CompositeList-DcfJGvy-.js";import"./useCompositeListItem-DiaebNfb.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CTUO5YM8.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    options: []
  }
}`,...p.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};const oo=["Playground","Selected","Disabled","PlainOptions","EmptyOptions","ChooseOption"];export{s as ChooseOption,a as Disabled,p as EmptyOptions,n as PlainOptions,r as Playground,i as Selected,oo as __namedExportsOrder,eo as default};
