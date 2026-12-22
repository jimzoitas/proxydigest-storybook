import{j as m,r as d}from"./iframe-RWLuQ0a3.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-Dv-H1A9e.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-Bl9PKMef.js";import"./index-DCoMgvT_.js";import"./index-2-WZalbS.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CvWMKnQU.js";import"./overlay-events-BIbcdnra.js";import"./multi-search-select-zXt6BDBR.js";import"./field-presentation-DafEaY9M.js";import"./numeric-defaults-sbxQajHi.js";import"./command-parts-Cq9KXTF8.js";import"./slot-BtbxlknV.js";import"./useRender-D5bMo02X.js";import"./useRenderElement-D4yMunA_.js";import"./Input-DqJbXKZL.js";import"./useIsoLayoutEffect-CyikaVzG.js";import"./useTimeout-C7OGoksD.js";import"./useOnMount-4UcIsMnh.js";import"./useSetFieldFocused-Dy9xqa5N.js";import"./useBaseUiId-DaUpx7IG.js";import"./reason-parts-zY6kwNI0.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BEz-nwWe.js";import"./search-CxIFzvxo.js";import"./createLucideIcon-D8Rx1YoL.js";import"./popover-BqyFIaLU.js";/* empty css                 */import"./overlay-anchored-DXuAvzT7.js";import"./TooltipProvider-D6yFP6_I.js";import"./ReactStore-CySpTapN.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D3YI_77A.js";import"./with-selector-UKznGIJp.js";import"./FloatingRootStore-WWJMNVBy.js";import"./useOpenChangeComplete-BZc_Q-hf.js";import"./useAnimationFrame-GGA6eLII.js";import"./useTransitionStatus-BXeJyxnv.js";import"./store-C-9ZqDRu.js";import"./useValueAsRef-CIn9AVQq.js";import"./safePolygon-BUmBwIyO.js";import"./useFocus-KudqZVOb.js";import"./usePopupHandleStore-Cjpfynhp.js";import"./FloatingPortalLite-De2rWjGr.js";import"./usePositioner-DybfV0wY.js";import"./DirectionContext-DMf1X8QK.js";/* empty css                            */import"./PopoverPopup-VeFtKVor.js";import"./useButton-BS8EdsUW.js";import"./useTriggerFocusGuards-DTmVUTsO.js";import"./useOpenInteractionType-C6udeged.js";import"./inertValue-Bkgh00qA.js";import"./useTriggerSwitchTransition-D4IpNOaf.js";import"./useAnchoredPopupScrollLock-3-UMa2mi.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DTU8s9Bl.js";import"./PreviewCardPopup-0W2J7HkK.js";import"./use-group-length-BgS8fp5M.js";import"./ProxyLoader-CvzPvbuW.js";import"./useTranslation-BHoEoM33.js";import"./Typography-UiscVTYV.js";import"./tooltip-gXAr_FTL.js";import"./x-DNN7cdsT.js";import"./chevron-down-B5J7DHtD.js";import"./check-vfaEXLfJ.js";import"./DirectionProvider-BVn1aWZm.js";import"./chevron-up-D9ZrCaVc.js";import"./SelectSeparator-CHXRGA7_.js";import"./ListboxSeparator-BjTdPn5F.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Cj9oefif.js";import"./getPseudoElementBounds-Szci7COF.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BnwYZ2Gy.js";import"./CompositeList-BLlwvJvc.js";import"./useCompositeListItem-B0ggrWfF.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-xOeCZVvP.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
