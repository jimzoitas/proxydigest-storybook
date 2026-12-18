import{j as m,r as d}from"./iframe-BsWaDHqt.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-Daf8-24_.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-TzAOGo1m.js";import"./index-DokLtWjg.js";import"./index-DCLdR4tR.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DEIPlSWz.js";import"./overlay-events-kHXsfohN.js";import"./multi-search-select-Cj7neDah.js";import"./field-presentation-DxRf8xOz.js";import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-C7LqG23g.js";import"./slot-BVJbOfSe.js";import"./useRender-CK7ouiCC.js";import"./useRenderElement-CvKsBIkS.js";import"./Input-BTDmGaIJ.js";import"./useIsoLayoutEffect-D8yGS0D4.js";import"./useTimeout-P-2zoOBN.js";import"./useOnMount-80rbhp9Y.js";import"./useSetFieldFocused-BxolmXdq.js";import"./useBaseUiId-DBUiQmlb.js";import"./reason-parts-DuLMboct.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Coqvi3_Q.js";import"./search-DTbiCDKB.js";import"./createLucideIcon-BwWV958F.js";import"./popover-slSVPtuk.js";/* empty css                 */import"./overlay-anchored-BE6CyFPT.js";import"./TooltipProvider-DrVKTXAq.js";import"./ReactStore-BZREs-q4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BHp_Fndy.js";import"./with-selector-D63AQ2dE.js";import"./FloatingRootStore-vwZhWK0l.js";import"./useOpenChangeComplete-CydM2L56.js";import"./useAnimationFrame-Cho3v70D.js";import"./useTransitionStatus-D8NKz7cX.js";import"./store-CDd-jmt-.js";import"./useValueAsRef-C9f1SXAP.js";import"./safePolygon-BfUCPz2V.js";import"./useFocus-DlhggLb5.js";import"./usePopupHandleStore-DnL5LCl_.js";import"./FloatingPortalLite-CWv7SJL4.js";import"./usePositioner-UbG21dYw.js";import"./DirectionContext-BntDsCmm.js";/* empty css                            */import"./PopoverPopup-BZEuB2eL.js";import"./useButton-CSbK7IT3.js";import"./useTriggerFocusGuards-BIVFRsnt.js";import"./useOpenInteractionType-CQWpJFJw.js";import"./inertValue-luyojy8A.js";import"./useTriggerSwitchTransition-wNZG1PAF.js";import"./useAnchoredPopupScrollLock-DdkZOW0v.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CxH35gsu.js";import"./PreviewCardPopup-BekGOHQL.js";import"./use-group-length-y44E6DHu.js";import"./ProxyLoader-BshCUjak.js";import"./useTranslation-BTCJqoWu.js";import"./Typography-C6Q3mWO8.js";import"./tooltip-DPp55mlx.js";import"./x-BH94DT2E.js";import"./chevron-down-DS2vjJ2I.js";import"./check-Cj_xftQU.js";import"./DirectionProvider-CaH691Q3.js";import"./chevron-up-DBWBGSZD.js";import"./SelectSeparator-CAseR09Z.js";import"./ListboxSeparator-DTRn9tCJ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Ha97C00z.js";import"./getPseudoElementBounds-CqN28glv.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DmBzCkjY.js";import"./CompositeList-hAHtTOt3.js";import"./useCompositeListItem-EW1xUIq6.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DrQuHWkh.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
