import{j as m,r as d}from"./iframe-BYpAoB9D.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-DX5dWcBk.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-D0qGADYV.js";import"./index-D8IHKqZS.js";import"./index-B6Y45I1G.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-Dk8pkd2q.js";import"./overlay-events-CvKlJ7Ym.js";import"./multi-search-select-BR7Z4RFC.js";import"./field-presentation-CHw41Xsx.js";import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-D7yaWRZI.js";import"./slot-xtass3z_.js";import"./useRender-Dd6tTl_H.js";import"./useRenderElement-GpeqIV8F.js";import"./Input-Bjljaftq.js";import"./useIsoLayoutEffect-BgAPoJvs.js";import"./useTimeout-BPuS_Jw8.js";import"./useOnMount-D-0M1rid.js";import"./useSetFieldFocused-BSsp_F6m.js";import"./useBaseUiId-BGvFe0E5.js";import"./reason-parts-Bh8lrvnU.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BiZbaImI.js";import"./search-D59EBx6b.js";import"./createLucideIcon-CMvDxk2H.js";import"./popover-CFm8u9NX.js";/* empty css                 */import"./overlay-anchored-DrdENzYl.js";import"./TooltipProvider-D24wITvS.js";import"./ReactStore-mhlZQ2k5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BrWcsBHw.js";import"./with-selector-DDN2ZIsQ.js";import"./FloatingRootStore-B9jB5erW.js";import"./useOpenChangeComplete-D6qufJF8.js";import"./useAnimationFrame-DNqlo5CN.js";import"./useTransitionStatus-DDpov-BE.js";import"./store-BNlEwhbk.js";import"./useValueAsRef-DIUZOM9e.js";import"./safePolygon-De41rPVJ.js";import"./useFocus-CiAX7x6t.js";import"./usePopupHandleStore-DvPPeho2.js";import"./FloatingPortalLite-Dgffz7TE.js";import"./usePositioner-BWLEuXhN.js";import"./DirectionContext-Bt79W3cO.js";/* empty css                            */import"./PopoverPopup-CaTpeImv.js";import"./useButton-CHKdSRLE.js";import"./useTriggerFocusGuards-CUPmmxSq.js";import"./useOpenInteractionType-CC_KUCIM.js";import"./inertValue-BaW1TAh7.js";import"./useTriggerSwitchTransition-CUk6wegO.js";import"./useAnchoredPopupScrollLock-DRYgCJiO.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-LhSaLax2.js";import"./PreviewCardPopup-DxFQ_5QA.js";import"./use-group-length--0HPIOMn.js";import"./ProxyLoader-C1PwR6XT.js";import"./useTranslation-LPpS4SLI.js";import"./Typography-Bc1LM3N3.js";import"./tooltip-qg-oJqFL.js";import"./x-oyyJF-lw.js";import"./chevron-down-BXd6jel1.js";import"./check-2j4T2NeR.js";import"./DirectionProvider-h7xPnPXa.js";import"./chevron-up-7Jv6IDyI.js";import"./SelectSeparator-ChEpDyBL.js";import"./ListboxSeparator-Cl7iy1Ry.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-YbCs8Dlr.js";import"./getPseudoElementBounds-DQYEgo9s.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BN-byAH4.js";import"./CompositeList-Bdr6PP7m.js";import"./useCompositeListItem-C2AZfixZ.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CfqKdxHx.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
