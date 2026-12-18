import{j as m,r as d}from"./iframe-CXnYhzz-.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-CbDso6xz.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CwJw9j6m.js";import"./index-CucM2qYI.js";import"./index-YuZ1QWHi.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-Y-tSewCi.js";import"./overlay-events-tjfmcksQ.js";import"./multi-search-select-B6bgzJzD.js";import"./field-presentation-C9_QNKkb.js";import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-3yM55vT1.js";import"./slot-BHSgueMH.js";import"./useRender-C2galfSA.js";import"./useRenderElement-Dr5eVdm1.js";import"./Input-DjezLZF-.js";import"./useIsoLayoutEffect-C2zTAI1Z.js";import"./useTimeout-Cm_JTzde.js";import"./useOnMount-ChrU6pbd.js";import"./useSetFieldFocused-DJKg8fH-.js";import"./useBaseUiId-CwdNTltm.js";import"./reason-parts-DeAuPcXp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Cx0bcIEQ.js";import"./search-WurTZv5k.js";import"./createLucideIcon-DlduBTWi.js";import"./popover-CdPejQGr.js";/* empty css                 */import"./overlay-anchored-CNHmLH8b.js";import"./TooltipProvider-DfCIxUwc.js";import"./ReactStore-Lb_2LgTF.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BZQocEW7.js";import"./with-selector-DND4qNyM.js";import"./FloatingRootStore-DIRl0Hfn.js";import"./useOpenChangeComplete-S_M_kr6C.js";import"./useAnimationFrame-C65UwOjl.js";import"./useTransitionStatus-DCO4wjXq.js";import"./store-Di4aUFHs.js";import"./useValueAsRef-CTPp68Ji.js";import"./safePolygon-D4xhceQI.js";import"./useFocus-C8WyOw4Q.js";import"./usePopupHandleStore-gpmOtGW4.js";import"./FloatingPortalLite-DJDfzpSJ.js";import"./usePositioner-CiZw8Cca.js";import"./DirectionContext-BmDSbdTo.js";/* empty css                            */import"./PopoverPopup-B0O2_HF3.js";import"./useButton-BkTd7prG.js";import"./useTriggerFocusGuards-jRsG18VH.js";import"./useOpenInteractionType-srpQxkY6.js";import"./inertValue-y9d9UcLJ.js";import"./useTriggerSwitchTransition-BLmzNrKC.js";import"./useAnchoredPopupScrollLock-DeKl3dJ3.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DUUBlrte.js";import"./PreviewCardPopup-Du-K0j3v.js";import"./use-group-length-DtO7fGJA.js";import"./ProxyLoader-C4RNaVGN.js";import"./useTranslation-C7AthG-0.js";import"./Typography-DmJH6Zfg.js";import"./tooltip-Cns0moP2.js";import"./x-BhNt1yox.js";import"./chevron-down-DZ1QHSZa.js";import"./check-C49iJ12K.js";import"./DirectionProvider-CquglQrg.js";import"./chevron-up-DaxLJKCq.js";import"./SelectSeparator-uHQbZuTb.js";import"./ListboxSeparator-VStC1kxk.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DjtWN8Nt.js";import"./getPseudoElementBounds-DahvqH87.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-Dfw3F2ei.js";import"./CompositeList-D6Pga0ls.js";import"./useCompositeListItem-BZWEvmZg.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DOwkrrZA.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
