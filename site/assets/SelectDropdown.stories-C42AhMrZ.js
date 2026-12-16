import{j as m,r as d}from"./iframe-D8S5MNdX.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BlS0oPyz.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BJzXTCGv.js";import"./index-Dlpd8YPf.js";import"./index-C_FVbYJJ.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CQlLP6Zx.js";import"./overlay-events-B7sIa7Md.js";import"./multi-search-select-DmGZOa1U.js";import"./field-presentation-i2VCyvlc.js";import"./numeric-defaults-Vreoz46H.js";import"./command-parts-BJlXYIWH.js";import"./slot-Cofs0stV.js";import"./useRender-X-hlYvqE.js";import"./useRenderElement-COzqWbNh.js";import"./Input-DtsmlS6t.js";import"./useIsoLayoutEffect-RMdjXVwl.js";import"./useTimeout-DlcYvJKd.js";import"./useOnMount-CT5XZGJl.js";import"./useSetFieldFocused-B97VHa9N.js";import"./useBaseUiId-ClZODKae.js";import"./reason-parts--gFok32Y.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BEnagsRd.js";import"./search-5-ECjMmF.js";import"./createLucideIcon-oeGwHsPO.js";import"./popover-DJdOcqNg.js";/* empty css                 */import"./overlay-anchored-DYRI2X9G.js";import"./TooltipProvider-gV9zAD1Y.js";import"./ReactStore-khkqT1_0.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Cufv4lSD.js";import"./with-selector-COhsLUIH.js";import"./FloatingRootStore-DhPh9M3j.js";import"./useOpenChangeComplete-BzubxjV0.js";import"./useAnimationFrame-BnvT0hf7.js";import"./useTransitionStatus-C27r3pOF.js";import"./store-ZeiAhOKC.js";import"./useValueAsRef-CiANEltO.js";import"./safePolygon-DTFqDnNE.js";import"./useFocus-Dy4LHD6z.js";import"./usePopupHandleStore-DgSMiFui.js";import"./FloatingPortalLite-Bqq6kgSr.js";import"./usePositioner-BRiQex0C.js";import"./DirectionContext-Cqj0TBgg.js";/* empty css                            */import"./PopoverPopup-DvQKnWJN.js";import"./useButton-7e9uAYrm.js";import"./useTriggerFocusGuards-DEPTz5O0.js";import"./useOpenInteractionType-Bp-pZyD6.js";import"./inertValue-VfIKDnyX.js";import"./useTriggerSwitchTransition-DbVFltE3.js";import"./useAnchoredPopupScrollLock-B_ncxVpG.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C_FxD68v.js";import"./PreviewCardPopup-UIKty3Td.js";import"./use-group-length-BygPbMTr.js";import"./ProxyLoader-DlLI85xc.js";import"./useTranslation-D-FDuoWO.js";import"./Typography-CEcj413o.js";import"./tooltip-c6lExgy4.js";import"./x-Dc7k5RA2.js";import"./chevron-down-CdAELv-v.js";import"./check-BZWUpiSR.js";import"./DirectionProvider-whRdhnyR.js";import"./chevron-up-BmYN9Nu7.js";import"./SelectSeparator-IhnecPut.js";import"./ListboxSeparator-DKd4ZnJP.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DhXX2jOB.js";import"./getPseudoElementBounds-BJCMq_zb.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DjRDlqwr.js";import"./CompositeList-Bj2ds5jv.js";import"./useCompositeListItem-CeoZbpVz.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BG-bV03x.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
