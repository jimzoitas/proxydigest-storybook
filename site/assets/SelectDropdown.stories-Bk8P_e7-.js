import{j as m,r as d}from"./iframe-CiOPTJ9N.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-By7G4Otw.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DGdwlj5G.js";import"./index-B6PlyuTu.js";import"./index-C_lpPNCz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-Zsw7e5T_.js";import"./overlay-events-Dmzg8Sx9.js";import"./multi-search-select-EiO5PnEa.js";import"./field-presentation-DepAO42z.js";import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-B4fjjk54.js";import"./slot-CyqcBu2M.js";import"./useRender-Dakidp3i.js";import"./useRenderElement-4ppdMBZS.js";import"./Input-AEL7WDvD.js";import"./useIsoLayoutEffect-CI2ppurR.js";import"./useTimeout-mjuLVLGk.js";import"./useOnMount-Bb0TY2a1.js";import"./useSetFieldFocused-DUJbyfxH.js";import"./useBaseUiId-DdAjsaWa.js";import"./reason-parts-OgvL0qy-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C09HQ9i2.js";import"./search-BuHhlfUU.js";import"./createLucideIcon-ojCb-Uvu.js";import"./popover-B1TZ7W_w.js";/* empty css                 */import"./overlay-anchored-Dm_n13Un.js";import"./TooltipProvider-5efiVTpq.js";import"./ReactStore-OqrsHnO9.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-QmTP_9Kj.js";import"./with-selector-Byv5YUP5.js";import"./FloatingRootStore-YRIqWl-c.js";import"./useOpenChangeComplete-m3Xc4xOa.js";import"./useAnimationFrame-D7SiRsDd.js";import"./useTransitionStatus-i8vROly5.js";import"./store-BjRqyxrY.js";import"./useValueAsRef-BALTNBwG.js";import"./safePolygon-5cTcYmxi.js";import"./useFocus-kzquajmM.js";import"./usePopupHandleStore-DDA5toM2.js";import"./FloatingPortalLite-Dr3VmTUE.js";import"./usePositioner-DpMNeaQg.js";import"./DirectionContext-36r8GnfH.js";/* empty css                            */import"./PopoverPopup-CEQrhD7_.js";import"./useButton-xb0H-oM_.js";import"./useTriggerFocusGuards-DaR1805Q.js";import"./useOpenInteractionType-DDXmBm1g.js";import"./inertValue-D7-TYIoG.js";import"./useTriggerSwitchTransition-CfWzC023.js";import"./useAnchoredPopupScrollLock-ZqiGP_I1.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C_vbjM9m.js";import"./PreviewCardPopup-CBQqytEx.js";import"./use-group-length-Dke8F9uH.js";import"./ProxyLoader-DH0A1L4t.js";import"./useTranslation-LymzK3oI.js";import"./Typography-BWYZD7B5.js";import"./tooltip-B3xSk_8N.js";import"./x-BANXbbhS.js";import"./chevron-down-CkK83lwo.js";import"./check-BkgrxgKh.js";import"./DirectionProvider-DwdwAOUw.js";import"./chevron-up-C-2GRGD2.js";import"./SelectSeparator--n_mWMdz.js";import"./ListboxSeparator-CDyS-hYu.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CnrpnwCz.js";import"./getPseudoElementBounds-BWFrRKTn.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CVugtzMn.js";import"./CompositeList-CPlMh-nE.js";import"./useCompositeListItem-BDHB3BNR.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BOKX2y8d.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
