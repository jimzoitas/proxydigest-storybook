import{j as m,r as d}from"./iframe-DNGbE1LD.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-Da5RE9hE.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-C5vMBu3T.js";import"./index-B22kCPBp.js";import"./index-DPFjA0pr.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BnzVM2ch.js";import"./overlay-events-CHNE-1Qt.js";import"./multi-search-select-BHPh7ZrN.js";import"./field-presentation-yKTJOgQW.js";import"./numeric-defaults-C4vUe1JI.js";import"./command-parts-BepnkrQ8.js";import"./slot-BnEy1-2Q.js";import"./useRender-s5bscHHD.js";import"./useRenderElement-BU5eSnX0.js";import"./Input-D99_Ss88.js";import"./useIsoLayoutEffect-BKkh4FrF.js";import"./useTimeout-g5d6-SBu.js";import"./useOnMount-COy-Y2DG.js";import"./useSetFieldFocused-CxkpxAr-.js";import"./useBaseUiId-C4ffB2c5.js";import"./reason-parts-TrAE7qLO.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Dd8WnPO7.js";import"./search-BEse3ZA-.js";import"./createLucideIcon-CG0royjr.js";import"./popover-BRATDf2j.js";/* empty css                 */import"./overlay-anchored-CrZ7G3cu.js";import"./TooltipProvider-BPc0bhb2.js";import"./ReactStore-D6HwXnDo.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D07FUeZw.js";import"./with-selector-BoAQouZ1.js";import"./FloatingRootStore-C3hxUQw-.js";import"./useOpenChangeComplete-Cp1Bf1og.js";import"./useAnimationFrame-phmEvV0_.js";import"./useTransitionStatus-CtQ-HSPu.js";import"./store-DA_P7tTn.js";import"./useValueAsRef-CjDRhE-R.js";import"./safePolygon-Bu-vTm4Z.js";import"./useFocus-CzswGqjN.js";import"./usePopupHandleStore-DiMQnzMs.js";import"./FloatingPortalLite-CO2HQfSb.js";import"./usePositioner-CV3pICWF.js";import"./DirectionContext-uT4LEA0a.js";/* empty css                            */import"./PopoverPopup-CQFJmjuL.js";import"./useButton-DRxfknKv.js";import"./useTriggerFocusGuards-DrhNAPRK.js";import"./useOpenInteractionType-Sutm94Zu.js";import"./inertValue-D5oyfrrI.js";import"./useTriggerSwitchTransition-BXtNQRQr.js";import"./useAnchoredPopupScrollLock-D7sC2kZk.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-N28Ly9GM.js";import"./PreviewCardPopup-CpQJUzmd.js";import"./use-group-length-OHNp3Ow_.js";import"./ProxyLoader-DFlxoPoB.js";import"./useTranslation-B7OMbHwO.js";import"./Typography-SjhDWDhP.js";import"./tooltip-DGZla_UZ.js";import"./x-D_1YO2qy.js";import"./chevron-down-DH2YOu58.js";import"./check-DRilzqbI.js";import"./DirectionProvider-ILtS1oGE.js";import"./chevron-up-CgBdFYFi.js";import"./SelectSeparator-_XhsK3nP.js";import"./ListboxSeparator-5TqdTlrT.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BSkPUjc4.js";import"./getPseudoElementBounds-o1NO96lI.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-B3Joyvh_.js";import"./CompositeList-BDntkHgD.js";import"./useCompositeListItem-k5nP5fcs.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-7_PeOHE1.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
