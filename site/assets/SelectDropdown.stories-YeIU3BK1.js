import{j as m,r as d}from"./iframe-CSwKCiWt.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-GKuo2dBu.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CvEM77uy.js";import"./index-DH6ral8c.js";import"./index-DkKPD0Qc.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BI_bb3jP.js";import"./overlay-events-BCYgYueL.js";import"./multi-search-select-D8IPHHad.js";import"./field-presentation-D9wrM_vN.js";import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-D3JsDR3C.js";import"./slot-DRVc6_wo.js";import"./useRender-s_W4wpPB.js";import"./useRenderElement-kaOlvAuP.js";import"./Input-Dxnc_yON.js";import"./useIsoLayoutEffect-B70VYaf3.js";import"./useTimeout-BnTMAoa1.js";import"./useOnMount-CcmD3yUM.js";import"./useSetFieldFocused-BuVgqLxM.js";import"./useBaseUiId-DqpV9yvE.js";import"./reason-parts-Bq_EJ1Po.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CAb8i_Up.js";import"./search-BHSAbiHT.js";import"./createLucideIcon-BZC9mEID.js";import"./popover-TvjakliS.js";/* empty css                 */import"./overlay-anchored-C87AKvhu.js";import"./TooltipProvider-Dz88gdsC.js";import"./ReactStore-D0Jn7Jj9.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-zl6JG1AP.js";import"./with-selector-21yrGHp_.js";import"./FloatingRootStore-DD-hDvLi.js";import"./useOpenChangeComplete-D_4hoioE.js";import"./useAnimationFrame-B7hURQGq.js";import"./useTransitionStatus-6lOLz1jz.js";import"./store-B4TRBeOG.js";import"./useValueAsRef-DL5quo_L.js";import"./safePolygon-Ce55h_tB.js";import"./useFocus-Ccisrb92.js";import"./usePopupHandleStore-DeBamNjF.js";import"./FloatingPortalLite-C9n4Y8ae.js";import"./usePositioner-BU9IMmTE.js";import"./DirectionContext-DQIb4_vh.js";/* empty css                            */import"./PopoverPopup-nqciPSlk.js";import"./useButton-Dt-HHOtk.js";import"./useTriggerFocusGuards-BxE1dL5D.js";import"./useOpenInteractionType-Bkob4PZY.js";import"./inertValue-DppvVQVl.js";import"./useTriggerSwitchTransition-B14HcAuI.js";import"./useAnchoredPopupScrollLock-BCKxW6Ur.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DKE3qUU1.js";import"./PreviewCardPopup-uEqvltQB.js";import"./use-group-length-CxVXp8Md.js";import"./ProxyLoader-C0hyo1-d.js";import"./useTranslation-CLMz5yAZ.js";import"./Typography-GTzEYapO.js";import"./tooltip-DyMTG9ON.js";import"./x-BiE8t_tc.js";import"./chevron-down-D9O_he5n.js";import"./check-CycDgzMV.js";import"./DirectionProvider-8Bl7MhwF.js";import"./chevron-up-CylGOxjX.js";import"./SelectSeparator-cIBXcfAk.js";import"./ListboxSeparator-DwTYQVLA.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DEupQxzl.js";import"./getPseudoElementBounds-DzcwRxHF.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CSXYzyEr.js";import"./CompositeList-BVnyWW1g.js";import"./useCompositeListItem-BOwaGrVS.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-D44oO6Iw.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
