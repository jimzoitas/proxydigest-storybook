import{j as m,r as d}from"./iframe-C5hSGEMd.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BkthCnF3.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-FAREO2_H.js";import"./index-vjK8kq8c.js";import"./index-DyeoQha9.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-dfG98QUR.js";import"./overlay-events-B5uNlakC.js";import"./multi-search-select-cthZNFNc.js";import"./field-presentation-C8IKIw6Z.js";import"./numeric-defaults-BpAJhb5R.js";import"./command-parts-bDY7xyK7.js";import"./slot-2HwsrXjU.js";import"./useRender-D19_TQd8.js";import"./useRenderElement-91sbfstb.js";import"./Input-s8XD5UX-.js";import"./useIsoLayoutEffect-sf6Ri0Ko.js";import"./useTimeout-DG2CBzix.js";import"./useOnMount-BXKNotY5.js";import"./useLabelableId-DRAwUtRq.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DdbpgcLp.js";import"./reason-parts-DuWnTpOt.js";import"./useValueChanged-CwexUIyj.js";import"./search-BhdsriKb.js";import"./createLucideIcon-C-mYzgRz.js";import"./popover-6XrAOTU4.js";/* empty css                 */import"./overlay-anchored-BoBW_I4X.js";import"./TooltipProvider-BQ7woYMx.js";import"./ReactStore-ZmOVDXYN.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DgR67neW.js";import"./with-selector-BA9pvVkn.js";import"./FloatingRootStore-1LxXjCm2.js";import"./useOpenChangeComplete-Bb1ETHw5.js";import"./useAnimationFrame-DC8BapJk.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-bt27XNFw.js";import"./store-BdbGoYlY.js";import"./useValueAsRef-0coIDrWx.js";import"./safePolygon-DM3oE8uk.js";import"./useFocus-C2RIS6nG.js";import"./usePopupHandleStore-fLs6yxxb.js";import"./FloatingPortalLite-BzzZgH03.js";import"./usePositioner-DXi6UpkT.js";import"./DirectionContext-CtSI8MIl.js";/* empty css                            */import"./PopoverPopup-oCq594wR.js";import"./useButton-BrW_urCb.js";import"./useTriggerFocusGuards-D2bUOQUV.js";import"./useOpenInteractionType-td8pbZZB.js";import"./inertValue-CsRENXiM.js";import"./useTriggerSwitchTransition-9h5uRydJ.js";import"./useAnchoredPopupScrollLock-nZ4kqLD0.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D1JuoYcv.js";import"./PreviewCardPopup-CC7OOk0n.js";import"./use-group-length-CwMQg-P5.js";import"./ProxyLoader-DLXkff8B.js";import"./useTranslation-D0XTi9tA.js";import"./Typography-a7o780af.js";import"./tooltip-B-wYlXS1.js";import"./x-Ba9pZCqh.js";import"./chevron-down-B0ll_1fn.js";import"./check-B8E1LM_2.js";import"./DirectionProvider-4EJ0YdBV.js";import"./chevron-up-Cnsz8jxI.js";import"./SelectSeparator-DpJ1tN_7.js";import"./ListboxSeparator-COxGR4XJ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CLtUPRPb.js";import"./getPseudoElementBounds-BWm28YOK.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BfZNnjzL.js";import"./CompositeList-BgmNasc_.js";import"./useCompositeListItem-OysO2I_B.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BzrlfDYw.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
