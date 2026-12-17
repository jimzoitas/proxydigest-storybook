import{j as m,r as d}from"./iframe-Tsz3BOw7.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-5MQN573A.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-ka3vM8AG.js";import"./index-C0CxQZbJ.js";import"./index-pHsHdOw1.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BK2LPT2l.js";import"./overlay-events-CA2dHOm2.js";import"./multi-search-select-id2jrB7r.js";import"./field-presentation-UQLp-bvi.js";import"./numeric-defaults-C4vUe1JI.js";import"./command-parts-ClLE11p0.js";import"./slot-obfhoaMW.js";import"./useRender-C8TUQO-L.js";import"./useRenderElement-BbCd1vm-.js";import"./Input-CxqffNQj.js";import"./useIsoLayoutEffect-B_YpnRto.js";import"./useTimeout-_J6mcVv4.js";import"./useOnMount-CIIQdyk_.js";import"./useSetFieldFocused-CPl_iUvt.js";import"./useBaseUiId-Cxw_7qiq.js";import"./reason-parts-BfeavavP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-GyeQSsL6.js";import"./search-CGP785Mx.js";import"./createLucideIcon-BvhwlY7g.js";import"./popover-DdJYly1b.js";/* empty css                 */import"./overlay-anchored-Dos-xnAC.js";import"./TooltipProvider-CzF3iW_r.js";import"./ReactStore-BOty-snv.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DgWQ7rGG.js";import"./with-selector-BFo4V6xr.js";import"./FloatingRootStore-6nKvB2g1.js";import"./useOpenChangeComplete-DOdduOGy.js";import"./useAnimationFrame-DOdk_pzn.js";import"./useTransitionStatus-GdEYdZ1o.js";import"./store-sIn0nS2x.js";import"./useValueAsRef-CndMdOGW.js";import"./safePolygon-DOjp4XDK.js";import"./useFocus-BtdqCX_g.js";import"./usePopupHandleStore-D13P7YC6.js";import"./FloatingPortalLite-CUFxe9Az.js";import"./usePositioner-Dv2uR0fQ.js";import"./DirectionContext-BwTMCTbf.js";/* empty css                            */import"./PopoverPopup-KOyz3g7s.js";import"./useButton-8UQxj3_f.js";import"./useTriggerFocusGuards-DbfiiCP0.js";import"./useOpenInteractionType-DyEBLcCA.js";import"./inertValue-C89UoxsQ.js";import"./useTriggerSwitchTransition-Cqvt8jnD.js";import"./useAnchoredPopupScrollLock-BGZD9jKT.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DwY2E2pg.js";import"./PreviewCardPopup-WcCf8ryk.js";import"./use-group-length-BWHmMVte.js";import"./ProxyLoader-K_LViWML.js";import"./useTranslation-Ctc1-IGg.js";import"./Typography-MAlpaoad.js";import"./tooltip-Di0DLECR.js";import"./x-BGMZNJZe.js";import"./chevron-down-yedwOhjP.js";import"./check-DDPFHK2t.js";import"./DirectionProvider-aFMiigGc.js";import"./chevron-up-BTUpbztZ.js";import"./SelectSeparator-BFtzXKW_.js";import"./ListboxSeparator-BlIJNk4V.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Crbd7CGw.js";import"./getPseudoElementBounds-jyWUumoR.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CWp9UupX.js";import"./CompositeList-ZHMjuPOc.js";import"./useCompositeListItem-DkKNI6Hh.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DFoqxss2.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
