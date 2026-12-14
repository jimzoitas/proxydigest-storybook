import{j as m,r as d}from"./iframe-dabBkAVH.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-D3wL9EqT.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-OeCR3Iup.js";import"./index-zawmmBQJ.js";import"./index--355l5Eh.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-B8FH0c0c.js";import"./overlay-events-CNet8Y6q.js";import"./multi-search-select-BFcn4BM-.js";import"./field-presentation-BucnWA29.js";import"./numeric-defaults-Cin2B-GS.js";import"./command-parts-BD6bJykY.js";import"./slot-aT0xSIxP.js";import"./useRender-DX09Giy5.js";import"./useRenderElement-rc2JF_xQ.js";import"./Input-c_pGnvma.js";import"./useIsoLayoutEffect-DgfjVeCV.js";import"./useTimeout-JezD2cwt.js";import"./useOnMount-C-SbQmne.js";import"./useSetFieldFocused-FJxEYvCV.js";import"./useBaseUiId-DJyKjdf_.js";import"./reason-parts-CCIHeiG3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DkgwSQeh.js";import"./search-D6T0G5Hs.js";import"./createLucideIcon-X_Lnu825.js";import"./popover-w3p1CjXJ.js";/* empty css                 */import"./overlay-anchored-BWzux67b.js";import"./TooltipProvider-CAOylTV4.js";import"./ReactStore-BZMU7m-I.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CiFF1gwA.js";import"./with-selector-BJpiqjkU.js";import"./FloatingRootStore-D7gMhtP2.js";import"./useOpenChangeComplete-C0tDuRvw.js";import"./useAnimationFrame-B_NLnW7h.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DQB0EswQ.js";import"./store-CBU86Uma.js";import"./useValueAsRef-DJPPZLDl.js";import"./safePolygon-DCTuNZTd.js";import"./useFocus-BWL9Y56d.js";import"./usePopupHandleStore-C_Dx6ZfT.js";import"./FloatingPortalLite-DIfnhDis.js";import"./usePositioner-f2iH6L6-.js";import"./DirectionContext-CLyMbx6z.js";/* empty css                            */import"./PopoverPopup-BDwQg9Qo.js";import"./useButton-CMdBFZvI.js";import"./useTriggerFocusGuards-KINf7j8W.js";import"./useOpenInteractionType-Oq8xleSm.js";import"./inertValue-BsQm4F06.js";import"./useTriggerSwitchTransition-DJuu6mYZ.js";import"./useAnchoredPopupScrollLock-BFk9gkDz.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DfgCjerw.js";import"./PreviewCardPopup-B5nqi3cV.js";import"./use-group-length-C8kIuvbP.js";import"./ProxyLoader-DP46gOp5.js";import"./useTranslation-DUHab8WI.js";import"./Typography-CjCCvOQV.js";import"./tooltip-DMp4_4aV.js";import"./x-BYBUsFWm.js";import"./chevron-down-C0l0B-7Z.js";import"./check-BHKTtaxE.js";import"./DirectionProvider-CVisoXK7.js";import"./chevron-up-DeYJt_uz.js";import"./SelectSeparator-JmxuiR6M.js";import"./ListboxSeparator-CneR13XH.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Cjb8joPd.js";import"./getPseudoElementBounds-B0yLTrmg.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-fzKcNREi.js";import"./CompositeList-BHWmwjDF.js";import"./useCompositeListItem-DwrxHhPt.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DpSOikDc.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
