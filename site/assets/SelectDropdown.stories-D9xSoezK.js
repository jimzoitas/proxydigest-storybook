import{j as m,r as d}from"./iframe-BWEHvRMn.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DEabA5u5.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CeV6b7Il.js";import"./index-K6pownrw.js";import"./index-CGv1dWdK.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DbJtFmfL.js";import"./overlay-events-BXVHk2XF.js";import"./multi-search-select-DBjzFo_Z.js";import"./field-presentation-ChQzO44a.js";import"./numeric-defaults-BpAJhb5R.js";import"./command-parts-C_0yZiCi.js";import"./slot-Cwwm5NYS.js";import"./useRender-DNg5l4o5.js";import"./useRenderElement-CH1figYU.js";import"./Input-DNPuO3nw.js";import"./useIsoLayoutEffect-CJ396Y24.js";import"./useTimeout-BV-kTsk2.js";import"./useOnMount-BlNlAGPn.js";import"./useLabelableId-C6tmYpWB.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-Bqnpak8l.js";import"./reason-parts-Bq4WW8h3.js";import"./useValueChanged-BOsXsbUw.js";import"./search-Bbf3kOWu.js";import"./createLucideIcon-CsZ8LYFG.js";import"./popover-D6x9SPWy.js";/* empty css                 */import"./overlay-anchored-CDl-VXMG.js";import"./TooltipProvider-TlgEAYWq.js";import"./ReactStore-jukd4yAi.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CeUJD32A.js";import"./with-selector-BYls5AuS.js";import"./FloatingRootStore-hHzgE4dP.js";import"./useOpenChangeComplete-uiw7drtD.js";import"./useAnimationFrame-D5Dy8Bfw.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Bo4Ut-04.js";import"./store-yj3R2quq.js";import"./useValueAsRef-D9QNQooP.js";import"./safePolygon-D7suSNws.js";import"./useFocus-cbfmnEbj.js";import"./usePopupHandleStore-CkAmfrP8.js";import"./FloatingPortalLite-C6UXPA20.js";import"./usePositioner-agdiNotM.js";import"./DirectionContext-DK6DKkOq.js";/* empty css                            */import"./PopoverPopup-uqY0P6c_.js";import"./useButton-CvQJ3rst.js";import"./useTriggerFocusGuards-B4jbzdEd.js";import"./useOpenInteractionType-CFn0DzvD.js";import"./inertValue-he1UHufa.js";import"./useTriggerSwitchTransition-D77eYa0l.js";import"./useAnchoredPopupScrollLock-bqPp27cn.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-n1bpeDO-.js";import"./PreviewCardPopup-Bo1bdijK.js";import"./use-group-length-VP1kHl5j.js";import"./ProxyLoader-DQh17-7K.js";import"./useTranslation-DgcFxiwA.js";import"./Typography-Dbh-IFbp.js";import"./tooltip-DrVke-RP.js";import"./x-DDbKbVYC.js";import"./chevron-down-Cwgx_jRD.js";import"./check-CFX2Idiv.js";import"./DirectionProvider-Br7ZjuAZ.js";import"./chevron-up-DyXUv3Y7.js";import"./SelectSeparator-CtL_Uvp6.js";import"./ListboxSeparator-DfSCsrWo.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-RxGKcGVO.js";import"./getPseudoElementBounds-BkQEM07r.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-B_ewWL3V.js";import"./CompositeList-BrpPSc00.js";import"./useCompositeListItem-Clx2CpeE.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CmjAQZGA.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
