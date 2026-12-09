import{j as m,r as d}from"./iframe-B7ew1KqZ.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-wAyZtARz.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CswULbZe.js";import"./index-CC7gbseE.js";import"./index-BzsjNb5y.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-B7vEOBK8.js";import"./overlay-events-DDuv0ecU.js";import"./multi-search-select-DVkGmMh1.js";import"./field-presentation-yXdeQccD.js";import"./numeric-defaults-CmUSL4q5.js";import"./command-parts-LEkaWhQg.js";import"./slot-Dn8icuH5.js";import"./useRender-BahDfjZA.js";import"./useRenderElement-D2uyA3TO.js";import"./Input-HPZBXB_b.js";import"./useIsoLayoutEffect-DJwqI4J5.js";import"./useTimeout-CfWdj98v.js";import"./useOnMount-DaL8K-Z9.js";import"./useLabelableId-DQZf3669.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-iw4CRLs5.js";import"./reason-parts-CIvHH7Kc.js";import"./useValueChanged-D1_4qTeX.js";import"./search-CrYIFP4f.js";import"./createLucideIcon-Ba4d2DuS.js";import"./popover-B1YrnT5O.js";/* empty css                 */import"./overlay-anchored-BX9_E4re.js";import"./TooltipProvider-By4ahqaY.js";import"./ReactStore-DpYD4_ve.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-Cn1KG03w.js";import"./with-selector-C3QkLdGR.js";import"./FloatingRootStore-Cs2LH6li.js";import"./useOpenChangeComplete-KpC2y6E3.js";import"./useAnimationFrame-BEuQZfdZ.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-D0ou-Zz-.js";import"./store-CSM1eWxG.js";import"./useValueAsRef-BQwSWYzE.js";import"./safePolygon-UTGOJ5b4.js";import"./useFocus-LvmSPLMz.js";import"./usePopupHandleStore-BiU2DMko.js";import"./FloatingPortalLite-B7slV6ZQ.js";import"./usePositioner-DenbNIYD.js";import"./DirectionContext-C5u2Ao2v.js";/* empty css                            */import"./PopoverPopup-CQQOlOLA.js";import"./useButton-pCuP0jwg.js";import"./useTriggerFocusGuards-aJ2Wfl3Z.js";import"./useOpenInteractionType-CvcVO_jK.js";import"./inertValue-D66w4CZ3.js";import"./useTriggerSwitchTransition-BFb0bCWa.js";import"./useAnchoredPopupScrollLock-DEa911Hm.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D7Al92qC.js";import"./PreviewCardPopup-CTUpFhxm.js";import"./use-group-length-CAIBN1-a.js";import"./ProxyLoader-Bt-QQxUI.js";import"./useTranslation-BH-o3AoQ.js";import"./Typography-BAXlrhUE.js";import"./tooltip-Dq8YUOKx.js";import"./x-DEYPxoLz.js";import"./chevron-down-B_fNjLty.js";import"./check-aJuQxJlx.js";import"./DirectionProvider-BbmyXfym.js";import"./chevron-up-BZybMoA7.js";import"./SelectSeparator-9xMId12R.js";import"./ListboxSeparator-D8fVd_SE.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BLNAja8R.js";import"./getPseudoElementBounds-DyeLsp6D.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CrL6DBQc.js";import"./CompositeList-CngaXiKR.js";import"./useCompositeListItem-DNFoTaKJ.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-C7CbdROo.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
