import{j as m,r as d}from"./iframe-jmFQHutx.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-Bffr0TTa.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-D7j1tt0e.js";import"./index-UvRuwxXL.js";import"./index-0BKDRGN-.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BNRd0ZkX.js";import"./overlay-events-B-AZ1aSp.js";import"./multi-search-select-Dz8kqR4c.js";import"./field-presentation-DEc5tFAb.js";import"./numeric-defaults-sbxQajHi.js";import"./command-parts-Dd9ygGF7.js";import"./slot-BvoIJTwq.js";import"./useRender-D0-s_E1H.js";import"./useRenderElement-CODTPGFq.js";import"./Input-UtKbvT1E.js";import"./useIsoLayoutEffect-DxMMwgsQ.js";import"./useTimeout-uj98EjGm.js";import"./useOnMount-BVhOm4G9.js";import"./useSetFieldFocused-DXkXt9z3.js";import"./useBaseUiId-UPVEREkw.js";import"./reason-parts-C4xdeIMg.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-MlLv9_v_.js";import"./search-oy1VlOJ3.js";import"./createLucideIcon-BLXKHNAn.js";import"./popover-BuftcNpH.js";/* empty css                 */import"./overlay-anchored-BYNZFAc3.js";import"./TooltipProvider-CHsisWLV.js";import"./ReactStore-aMHUcP0b.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CNq6Nyv2.js";import"./with-selector-CV_3rQAX.js";import"./FloatingRootStore-2MDOTQOu.js";import"./useOpenChangeComplete-anrUjw-F.js";import"./useAnimationFrame-B0kBdADZ.js";import"./useTransitionStatus-D-d_mqDE.js";import"./store-f1GVzL2E.js";import"./useValueAsRef-_g8ywxdU.js";import"./safePolygon-C5KIVaV9.js";import"./useFocus-P14a6kOn.js";import"./usePopupHandleStore-fCalczXA.js";import"./FloatingPortalLite-CnNppex3.js";import"./usePositioner-BFYZgE4-.js";import"./DirectionContext-e1VoS9gl.js";/* empty css                            */import"./PopoverPopup-CPBoeoQ4.js";import"./useButton-CKbX4LAa.js";import"./useTriggerFocusGuards-BK7loaC1.js";import"./useOpenInteractionType-D9L-CpfJ.js";import"./inertValue-D13Impme.js";import"./useTriggerSwitchTransition-3PXLLpUs.js";import"./useAnchoredPopupScrollLock-Dm7HHpuF.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CDKOGhme.js";import"./PreviewCardPopup-JPhME3Dj.js";import"./use-group-length-qKvR2b3w.js";import"./ProxyLoader-CJhlgH5F.js";import"./useTranslation-BHVtm6mE.js";import"./Typography-BxNE5e6T.js";import"./tooltip-CC_fao8G.js";import"./x-CYwVcXBG.js";import"./chevron-down-BzDg-wOm.js";import"./check-diDaertG.js";import"./DirectionProvider-srIwu7Rk.js";import"./chevron-up-CAmho6w4.js";import"./SelectSeparator-CgsIsLyi.js";import"./ListboxSeparator-BWQhHKHP.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BkHtcEU_.js";import"./getPseudoElementBounds-B0Kfg-ky.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BKjnkyBV.js";import"./CompositeList-DDOLSJx2.js";import"./useCompositeListItem-BnOp8J4K.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BPAxe3m8.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
