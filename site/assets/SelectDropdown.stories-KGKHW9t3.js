import{j as m,r as d}from"./iframe-L_L2jDLU.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-C-j7oZfi.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CcsoXElT.js";import"./index-CkpXmN27.js";import"./index-D8isEvQF.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DbIURd1H.js";import"./overlay-events-jVNqGyee.js";import"./multi-search-select-B9HqgAV6.js";import"./field-presentation-Cnf0Q-Q6.js";import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-Dx0JywiL.js";import"./slot-B3Bc07TE.js";import"./useRender-BQnDswR6.js";import"./useRenderElement-DJTwnJG3.js";import"./Input-KetWD093.js";import"./useIsoLayoutEffect-DudL6L7p.js";import"./useTimeout-CTK5VUh6.js";import"./useOnMount-C93hZwRJ.js";import"./useSetFieldFocused-D5bJ8qRW.js";import"./useBaseUiId-CqgZ9cq7.js";import"./reason-parts-BFabCsQ4.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Crn8AXog.js";import"./search-rDGc0oSU.js";import"./createLucideIcon-MQepE6jg.js";import"./popover-CdQqNoWB.js";/* empty css                 */import"./overlay-anchored-Czha3hFN.js";import"./TooltipProvider-4S1DLq09.js";import"./ReactStore-ClU2J9MC.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-V3gwwIIl.js";import"./with-selector-DT8BpbQ9.js";import"./FloatingRootStore-D7d9KgFx.js";import"./useOpenChangeComplete-ClKrWuQK.js";import"./useAnimationFrame-CDKjiY5B.js";import"./useTransitionStatus-BXD3_2Qy.js";import"./store-BsRTqaQg.js";import"./useValueAsRef-Bsdll4pw.js";import"./safePolygon-BcJYc9AJ.js";import"./useFocus-Dl_CV-TL.js";import"./usePopupHandleStore-BSjdl8b6.js";import"./FloatingPortalLite-CX3dkGp2.js";import"./usePositioner-Dccozv9n.js";import"./DirectionContext-DhMZjkDG.js";/* empty css                            */import"./PopoverPopup-B8x0Ih70.js";import"./useButton-DY9ayhLi.js";import"./useTriggerFocusGuards-ChLuYOrv.js";import"./useOpenInteractionType-D7oSuBMe.js";import"./inertValue-xg_hMeF3.js";import"./useTriggerSwitchTransition-BsCgQalg.js";import"./useAnchoredPopupScrollLock-BU91oswK.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D2rG8O0u.js";import"./PreviewCardPopup-4xQNSgId.js";import"./use-group-length-BJVcRQ3C.js";import"./ProxyLoader-C_vOp7I-.js";import"./useTranslation-C7aTMyrC.js";import"./Typography-D2zDk9CP.js";import"./tooltip-D6UtKiqT.js";import"./x-BJgO5GTf.js";import"./chevron-down-B_vWzhL8.js";import"./check--5rsf0vQ.js";import"./DirectionProvider-q-sxaWvM.js";import"./chevron-up-g3v6OO3K.js";import"./SelectSeparator-Dbtexdii.js";import"./ListboxSeparator-OpZN0KwB.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CZMrpmhb.js";import"./getPseudoElementBounds-DEytlkmm.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CIgO5IV3.js";import"./CompositeList-Ca6s0Z_9.js";import"./useCompositeListItem-C5QhXbgq.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CadQUo2k.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
