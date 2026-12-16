import{j as m,r as d}from"./iframe-BrubTaL8.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-cFfkz_h3.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-r9mXLgls.js";import"./index-BYOGT22U.js";import"./index-B7xg0Png.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-D4x-axm-.js";import"./overlay-events-gxUIUOTz.js";import"./multi-search-select-BBVjMKCz.js";import"./field-presentation-d7YrYjj0.js";import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-BKeobKVC.js";import"./slot-BSicZg6k.js";import"./useRender-QVDTRp8E.js";import"./useRenderElement-CeePj39s.js";import"./Input-BfqPeUfE.js";import"./useIsoLayoutEffect-BNl-ed6I.js";import"./useTimeout-DuJySYIr.js";import"./useOnMount-Btkzxq5S.js";import"./useSetFieldFocused-DKi_v96G.js";import"./useBaseUiId-HimflKzK.js";import"./reason-parts-C9jRm6d3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BddzW3hZ.js";import"./search-Dhfi2mhu.js";import"./createLucideIcon-Bu2x5cpl.js";import"./popover-DH9-oYyr.js";/* empty css                 */import"./overlay-anchored-Cze_N25I.js";import"./TooltipProvider-91QuEQOr.js";import"./ReactStore-Ps-UWKrB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B9rFqith.js";import"./with-selector-DFqxk3FR.js";import"./FloatingRootStore-BbG_-Eiv.js";import"./useOpenChangeComplete-BFw_zrFx.js";import"./useAnimationFrame-Jz9wGPNK.js";import"./useTransitionStatus-DEyCjyk1.js";import"./store-DaWY83ZS.js";import"./useValueAsRef-DbIyIU0g.js";import"./safePolygon-kry6DhSZ.js";import"./useFocus-DePNnZcw.js";import"./usePopupHandleStore-B_mji-eE.js";import"./FloatingPortalLite-Dkk4UGAI.js";import"./usePositioner-CDWxFGvk.js";import"./DirectionContext-Bz-5iaJO.js";/* empty css                            */import"./PopoverPopup-NlVIkbvN.js";import"./useButton-BaD7nFHk.js";import"./useTriggerFocusGuards-C6e1WF-a.js";import"./useOpenInteractionType-D6RuaDa9.js";import"./inertValue-CUrIKAU6.js";import"./useTriggerSwitchTransition-D83xfk-p.js";import"./useAnchoredPopupScrollLock-DeJc0s-Y.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Crlr-Vub.js";import"./PreviewCardPopup-CTUpw3u4.js";import"./use-group-length-RMtMK-XH.js";import"./ProxyLoader-Cge4cdnJ.js";import"./useTranslation-BtSfbbd6.js";import"./Typography-DOqZRhVK.js";import"./tooltip-C9G5RguV.js";import"./x-BShuFO6g.js";import"./chevron-down-Dddocy1H.js";import"./check-DMny3qXd.js";import"./DirectionProvider-Dt48X_pE.js";import"./chevron-up-CBLnx_KO.js";import"./SelectSeparator-BiicpZFc.js";import"./ListboxSeparator-Dd61IsTV.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Djm1dHNd.js";import"./getPseudoElementBounds-D0mm8hGs.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CUsXm0yg.js";import"./CompositeList-Cc7TE_52.js";import"./useCompositeListItem-DBP0bstR.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DhNMydpf.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
