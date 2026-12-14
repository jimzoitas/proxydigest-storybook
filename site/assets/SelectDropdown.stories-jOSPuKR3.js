import{j as m,r as d}from"./iframe-Cp_sHRq3.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-vv6Rxf9D.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DhysohK4.js";import"./index-DzAoa-A8.js";import"./index-BEIb6dEt.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BEl8YwZX.js";import"./overlay-events-VGQeK2Be.js";import"./multi-search-select-C9jM8-0o.js";import"./field-presentation-PHIbecxR.js";import"./numeric-defaults-Cin2B-GS.js";import"./command-parts-CfXlE9gn.js";import"./slot-BFyHU8sF.js";import"./useRender-DTSzhKjJ.js";import"./useRenderElement-BLf1H7vI.js";import"./Input-DEO7yH8B.js";import"./useIsoLayoutEffect-BrSAgmqV.js";import"./useTimeout-CDglJLiK.js";import"./useOnMount-Co2MH6RN.js";import"./useSetFieldFocused-DQcTkZW7.js";import"./useBaseUiId-I7iAphPN.js";import"./reason-parts-OyOrnHTE.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-c_6qHEap.js";import"./search-DPipLT9i.js";import"./createLucideIcon-DLHfsfLR.js";import"./popover-BPpnKiBq.js";/* empty css                 */import"./overlay-anchored-D7oeUJrp.js";import"./TooltipProvider-DvSNB9kd.js";import"./ReactStore-ppjwMVST.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CbN2exqg.js";import"./with-selector-CTJvd00K.js";import"./FloatingRootStore-C5AEVfDp.js";import"./useOpenChangeComplete-D-P_4xD7.js";import"./useAnimationFrame-Bvg3N5kf.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CwLH58ti.js";import"./store-DV-dZYOu.js";import"./useValueAsRef-BI9jorix.js";import"./safePolygon-BJNTA7eB.js";import"./useFocus-CxGRqt1L.js";import"./usePopupHandleStore-JlAm-gD5.js";import"./FloatingPortalLite-BVdTHKrU.js";import"./usePositioner-BtZo0w7u.js";import"./DirectionContext-BVLYhRB5.js";/* empty css                            */import"./PopoverPopup-D_RyxegR.js";import"./useButton-BJyDTRDn.js";import"./useTriggerFocusGuards-BoflbTy-.js";import"./useOpenInteractionType-DINnVki6.js";import"./inertValue-fJAo3mFH.js";import"./useTriggerSwitchTransition-BP7jll65.js";import"./useAnchoredPopupScrollLock-0MrDCFrk.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CNb_3ac-.js";import"./PreviewCardPopup-B2J-nJ4R.js";import"./use-group-length-Dj36liTo.js";import"./ProxyLoader-BPp3JIqq.js";import"./useTranslation-bJ8zCvy9.js";import"./Typography-B78ukZiK.js";import"./tooltip-CY5ujJso.js";import"./x-7opR1ftB.js";import"./chevron-down-d3xmwFG8.js";import"./check-BWd6wJCs.js";import"./DirectionProvider-BmPxEFVJ.js";import"./chevron-up-DcSlFqh4.js";import"./SelectSeparator-C90_2EIu.js";import"./ListboxSeparator-DHJZcT95.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BNdYV6BB.js";import"./getPseudoElementBounds-DqspS2nn.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BrkbU1ZP.js";import"./CompositeList-BqjA8Yy1.js";import"./useCompositeListItem-BUHTgY36.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CKTSVwDE.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
