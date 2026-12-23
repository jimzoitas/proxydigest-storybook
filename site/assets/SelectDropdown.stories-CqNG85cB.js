import{j as m,r as d}from"./iframe-Dp9CunYc.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-LyNz_HGS.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CBfxuxBh.js";import"./index-BkFKpZNR.js";import"./index-CHo2YtzX.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-o6RGjE9m.js";import"./overlay-events-BkN6hwhP.js";import"./multi-search-select--PmQOJZ8.js";import"./field-presentation-C0Ca9pez.js";import"./numeric-defaults-Da8AK_45.js";import"./command-parts-DkKgImRX.js";import"./slot-dh2Ej-eE.js";import"./useRender-Cukr7Sc1.js";import"./useRenderElement-BMQS2B-O.js";import"./Input-BCbxXYw-.js";import"./useIsoLayoutEffect-QOxjTB-R.js";import"./useTimeout-CmSkCxUl.js";import"./useOnMount-CfUXkhXA.js";import"./useSetFieldFocused-BKaLimBJ.js";import"./useBaseUiId-DVRZtKqT.js";import"./reason-parts-DBE8CJDB.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Ue9AWlmU.js";import"./search-D-b4Ov_x.js";import"./createLucideIcon-DU9i4hvi.js";import"./popover-ByNOgouU.js";/* empty css                 */import"./overlay-anchored-UdNnidVc.js";import"./TooltipProvider-DSr-y5Sr.js";import"./ReactStore-BqCUYbdN.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DLbvVs2C.js";import"./with-selector-B96TrdsV.js";import"./FloatingRootStore-BCaye518.js";import"./useOpenChangeComplete-Xtsln21q.js";import"./useAnimationFrame-BuJhLcAI.js";import"./useTransitionStatus-DqvTOJn5.js";import"./store-CdYxoY1W.js";import"./useValueAsRef-CGJqoy0V.js";import"./safePolygon-tihxrnEv.js";import"./useFocus-BA4Wv5H9.js";import"./usePopupHandleStore-C1_iQK-d.js";import"./FloatingPortalLite-DWEGh3O_.js";import"./usePositioner-gE9mUoWB.js";import"./DirectionContext-BwWkOPBU.js";/* empty css                            */import"./PopoverPopup-CdYhZ0yJ.js";import"./useButton-BaklwHI2.js";import"./useTriggerFocusGuards-mPxyUTgm.js";import"./useOpenInteractionType-4VeHqc5Z.js";import"./inertValue-DmSPlSIX.js";import"./useTriggerSwitchTransition-BSakd58q.js";import"./useAnchoredPopupScrollLock-CyA_i-iN.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CLb7Wl5a.js";import"./PreviewCardPopup-LmueShCV.js";import"./use-group-length-DiOKlk78.js";import"./ProxyLoader-ClVloolF.js";import"./useTranslation-BwUfZA5U.js";import"./Typography-sfhfHZu9.js";import"./tooltip-BpZhuq_J.js";import"./x-BEBi45P6.js";import"./chevron-down-ZkBR3vRr.js";import"./check-DHNDAnMD.js";import"./DirectionProvider-CCPoOwVN.js";import"./chevron-up-DxiuAN9y.js";import"./SelectSeparator-DGF6dK7q.js";import"./ListboxSeparator-Do4LFKwr.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DTC6qiWK.js";import"./getPseudoElementBounds-DXhufggt.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DNuW1iff.js";import"./CompositeList-DtOTbQgy.js";import"./useCompositeListItem-C9rKeyov.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-C8FE3V6S.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
