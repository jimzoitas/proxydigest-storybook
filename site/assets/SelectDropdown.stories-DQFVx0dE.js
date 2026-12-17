import{j as m,r as d}from"./iframe-C4V9yRnO.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-B3zLOOCu.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-4N0Jvt0N.js";import"./index-CFIP3LCa.js";import"./index-Cx6cGbhr.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DVIT3tda.js";import"./overlay-events-BVxotUJd.js";import"./multi-search-select-Bvaq438T.js";import"./field-presentation-B_j4X3Mp.js";import"./numeric-defaults-C4vUe1JI.js";import"./command-parts-B44oetiN.js";import"./slot-CKFn18-b.js";import"./useRender-DWUVDDdM.js";import"./useRenderElement-FEQBGL5D.js";import"./Input-BC7nCQLp.js";import"./useIsoLayoutEffect-B28sS3cI.js";import"./useTimeout-2Dq8fKRL.js";import"./useOnMount-DvDvUKAs.js";import"./useSetFieldFocused-BvFEaapl.js";import"./useBaseUiId-Dezkdn4m.js";import"./reason-parts-BkO3B60O.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C4xodncD.js";import"./search-XsRMEfWH.js";import"./createLucideIcon-DZwQi5_d.js";import"./popover-IsOb4G7B.js";/* empty css                 */import"./overlay-anchored-CaJTdsl6.js";import"./TooltipProvider-u40Ki0PR.js";import"./ReactStore-Dzi2Supb.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-52KSVElc.js";import"./with-selector-XGnYtpro.js";import"./FloatingRootStore-JnUW8WPs.js";import"./useOpenChangeComplete-BeQb96bu.js";import"./useAnimationFrame-o2qo8exw.js";import"./useTransitionStatus-DTQV8O5s.js";import"./store-Dzn1r6Cz.js";import"./useValueAsRef-GnOBNLFW.js";import"./safePolygon-CeRbI8po.js";import"./useFocus-nX8G6yHI.js";import"./usePopupHandleStore-9j5dnaMP.js";import"./FloatingPortalLite-7vfjWydI.js";import"./usePositioner-BZg9rt6R.js";import"./DirectionContext-BfpfRhh6.js";/* empty css                            */import"./PopoverPopup-DBXkSHV7.js";import"./useButton-f5UCe-Ac.js";import"./useTriggerFocusGuards-ydBEGwxs.js";import"./useOpenInteractionType-P-H-hwIo.js";import"./inertValue-BR4sSMBf.js";import"./useTriggerSwitchTransition-CFFAqNNO.js";import"./useAnchoredPopupScrollLock-B3dZpOlk.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DwtZHv33.js";import"./PreviewCardPopup-B7VEynL2.js";import"./use-group-length-ERSUCEWr.js";import"./ProxyLoader-RUOHX6tE.js";import"./useTranslation-hO19uZ_D.js";import"./Typography-DU8bl7gH.js";import"./tooltip-Bh9rxmIc.js";import"./x-D5SnrpmM.js";import"./chevron-down-DViyBw_E.js";import"./check-B4JW2pEm.js";import"./DirectionProvider-VjmzoYtq.js";import"./chevron-up-Q17oFznk.js";import"./SelectSeparator-DCOc0Ek9.js";import"./ListboxSeparator-D6D9xkPJ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DzVvfyrM.js";import"./getPseudoElementBounds-CJu0uYM1.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-0KF9KJc3.js";import"./CompositeList-BsVcxIBo.js";import"./useCompositeListItem-Cb09FeGg.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-ZaOzx_tR.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
