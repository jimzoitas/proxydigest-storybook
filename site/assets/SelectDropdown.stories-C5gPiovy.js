import{j as m,r as d}from"./iframe-BhTdOXay.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-B2y6kpwe.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-D5rINkn4.js";import"./index-DzfwPJdV.js";import"./index-CMlDtfUH.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-C44jYA9O.js";import"./overlay-events-DrIHnH8Q.js";import"./multi-search-select-JMN2fyuQ.js";import"./field-presentation-Cqj6iN63.js";import"./numeric-defaults-ob1_9KxY.js";import"./command-parts-CkpDDqnn.js";import"./slot-Gb0_Ysq7.js";import"./useRender-DPFrHNgR.js";import"./useRenderElement-Bt62cZ9x.js";import"./Input-B_mTfL-T.js";import"./useIsoLayoutEffect-C9zIA7pC.js";import"./useTimeout-Z6fnq025.js";import"./useOnMount-DhxQIUvQ.js";import"./useLabelableId-4IbTrsO5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-EgZJ7mry.js";import"./reason-parts-C80QYobX.js";import"./useValueChanged-DSZJ1gQS.js";import"./search-CQS4Rxgx.js";import"./createLucideIcon-CNLlmQGS.js";import"./popover-CrMZHyuJ.js";/* empty css                 */import"./overlay-anchored-CtUdkUUv.js";import"./TooltipProvider-DQ-pHRUR.js";import"./ReactStore-Cw2VHcQt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BVEqcn9x.js";import"./with-selector-DG45o2oZ.js";import"./FloatingRootStore-Ck48OMQw.js";import"./useOpenChangeComplete-BRYPtP3k.js";import"./useAnimationFrame-Pw_rBXOU.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DYy0cioq.js";import"./store-CNSgobkO.js";import"./useValueAsRef-CdE3VXAA.js";import"./safePolygon-2Cu5j1ul.js";import"./useFocus-C9mmEl9c.js";import"./usePopupHandleStore-CSpJo-8r.js";import"./FloatingPortalLite-DuWOgxci.js";import"./usePositioner-1uiI30TG.js";import"./DirectionContext-D4PhCBTN.js";/* empty css                            */import"./PopoverPopup-B8XpuQnB.js";import"./useButton-Ca47kTRb.js";import"./useTriggerFocusGuards-DGynlWKy.js";import"./useOpenInteractionType-DDMTQ3rG.js";import"./inertValue-DlDoBd2B.js";import"./useTriggerSwitchTransition-CHiA9Y2f.js";import"./useAnchoredPopupScrollLock-CoKh4zCa.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CQSg6Siy.js";import"./PreviewCardPopup-QVdFsUyU.js";import"./use-group-length-yAXaiClf.js";import"./ProxyLoader-Dpow46tE.js";import"./useTranslation-DI67iuQz.js";import"./Typography-CQw1YMjs.js";import"./tooltip-DC39MKgM.js";import"./x-CWHlucSh.js";import"./chevron-down-CbkasQi6.js";import"./check-CDFeIyWf.js";import"./DirectionProvider-Clgi0ttB.js";import"./chevron-up-Dz5I_ypx.js";import"./SelectSeparator-DS_WPS_V.js";import"./ListboxSeparator-BeCymcxI.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-XXrZPAbw.js";import"./getPseudoElementBounds-D7wYC12V.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DdjF_2fO.js";import"./CompositeList-B6nQ-XbJ.js";import"./useCompositeListItem-BPmTuZOm.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DQWAGx05.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
