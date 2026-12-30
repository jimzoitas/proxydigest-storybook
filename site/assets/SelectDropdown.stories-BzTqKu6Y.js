import{j as m,r as d}from"./iframe-C9X2rscR.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-D7TPmPKo.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BaKXmUts.js";import"./index-rqKAmDQC.js";import"./index-B5BZtPXg.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-Blv1_hnW.js";import"./overlay-events-WM2pYjXF.js";import"./multi-search-select-DQ7liIf4.js";import"./field-presentation-BoiXSKmO.js";import"./numeric-defaults-Da8AK_45.js";import"./command-parts-ll0Dyh-W.js";import"./slot-hnDq8bSo.js";import"./useRender-CT2J83i_.js";import"./useRenderElement-BF1zfwAb.js";import"./Input-C_3b0DVT.js";import"./useIsoLayoutEffect-BCaNLONu.js";import"./useTimeout-DYneosaP.js";import"./useOnMount-BiU4gdj1.js";import"./useSetFieldFocused-d9ppbI6g.js";import"./useBaseUiId-CaaBanrM.js";import"./reason-parts-DMWqSN9D.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-By-tcXQY.js";import"./search-DAphqM4o.js";import"./createLucideIcon-DcyWcAAE.js";import"./popover-eqyBpTs6.js";/* empty css                 */import"./overlay-anchored-D6iicc4R.js";import"./TooltipProvider-DBVuqlRE.js";import"./ReactStore-Ds1B4rqE.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C3QiaH1K.js";import"./with-selector-B8Dkk0Cf.js";import"./FloatingRootStore-QpSR1wqQ.js";import"./useOpenChangeComplete-BVy9QO2z.js";import"./useAnimationFrame-ByqeIwlU.js";import"./useTransitionStatus-DSUSpoRc.js";import"./store-DrBbQ5oQ.js";import"./useValueAsRef-BBHwHjBc.js";import"./safePolygon-ByWRx4ub.js";import"./useFocus-EIH8P9xA.js";import"./usePopupHandleStore-BpCHfbCx.js";import"./FloatingPortalLite-CJszSQCF.js";import"./usePositioner-D3dCigVI.js";import"./DirectionContext-gMVQnqdx.js";/* empty css                            */import"./PopoverPopup-zNh1yKgh.js";import"./useButton-B4Ehj8gX.js";import"./useTriggerFocusGuards-Dq20G9l7.js";import"./useOpenInteractionType-C3Au6N_Y.js";import"./inertValue-CFa0BrIc.js";import"./useTriggerSwitchTransition-BtrriDPy.js";import"./useAnchoredPopupScrollLock-BSOrfz2L.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CdxidW3-.js";import"./PreviewCardPopup-CARGrIJn.js";import"./use-group-length-t4skpaEG.js";import"./ProxyLoader-C5LjBH0p.js";import"./useTranslation-CPzIp2EM.js";import"./Typography-CIoHSal7.js";import"./tooltip-691rvJlC.js";import"./x-DX35tw06.js";import"./chevron-down-UJwWPucJ.js";import"./check-CmngqARK.js";import"./DirectionProvider-DjJakVSW.js";import"./chevron-up-pxXNPzNw.js";import"./SelectSeparator-BvNr15Ug.js";import"./ListboxSeparator-Dmy8ghQ5.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DWVCmhdN.js";import"./getPseudoElementBounds-PM6CGdBG.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DW3dtWk2.js";import"./CompositeList-jRvvzMAq.js";import"./useCompositeListItem-DEH9lsgY.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CBpDyGam.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
