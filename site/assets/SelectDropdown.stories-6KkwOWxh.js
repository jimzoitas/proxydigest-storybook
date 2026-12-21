import{j as m,r as d}from"./iframe-473M46_c.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-Cp1kGQnI.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BtbJ53Fo.js";import"./index-BVVHfLn_.js";import"./index-DhsfgeDh.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DtG226Z0.js";import"./overlay-events-BfMKLhac.js";import"./multi-search-select-D8ZlMRUL.js";import"./field-presentation-CjCi-iyF.js";import"./numeric-defaults-sbxQajHi.js";import"./command-parts-BMHEDzxx.js";import"./slot-sdR_fPxZ.js";import"./useRender-DC6iiNmO.js";import"./useRenderElement-D6w3pe3F.js";import"./Input-DfxYdzq3.js";import"./useIsoLayoutEffect-BYo7Nvzs.js";import"./useTimeout-D-xbTA-D.js";import"./useOnMount-qTRCISn7.js";import"./useSetFieldFocused-BLPJbTDe.js";import"./useBaseUiId-CHsVR87L.js";import"./reason-parts-Dn-mUsUm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DupmZjRG.js";import"./search-Bd1S3wKL.js";import"./createLucideIcon-BWvRca_2.js";import"./popover-3Jkqfw84.js";/* empty css                 */import"./overlay-anchored-diHCBmGe.js";import"./TooltipProvider-HLccSbUK.js";import"./ReactStore-CNlkUu0G.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DS7V8_rc.js";import"./with-selector-CF55ebrP.js";import"./FloatingRootStore-D9UYe6p-.js";import"./useOpenChangeComplete-Codd9COy.js";import"./useAnimationFrame-CIaZOEhJ.js";import"./useTransitionStatus-D7q-qPXt.js";import"./store-DKYcd1C5.js";import"./useValueAsRef-BTqmrD4b.js";import"./safePolygon-sKEdlSjv.js";import"./useFocus-Nv_Pu-Hw.js";import"./usePopupHandleStore-aLEM-kgI.js";import"./FloatingPortalLite-mwr5OuUb.js";import"./usePositioner-CGBDuagx.js";import"./DirectionContext-CHLIBynv.js";/* empty css                            */import"./PopoverPopup-B2JXyjGz.js";import"./useButton-C20_KlVT.js";import"./useTriggerFocusGuards-DsPZOKig.js";import"./useOpenInteractionType-Boz992ES.js";import"./inertValue-YXvUB7SR.js";import"./useTriggerSwitchTransition-Cpsv824o.js";import"./useAnchoredPopupScrollLock-V8ExjVhd.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BwiwQwam.js";import"./PreviewCardPopup-dVxybUcS.js";import"./use-group-length-BdBpmVoB.js";import"./ProxyLoader-C1hszEYZ.js";import"./useTranslation-IGoLVzQm.js";import"./Typography-CfmbGAUi.js";import"./tooltip-CBV_m_Ti.js";import"./x-CA17qf83.js";import"./chevron-down-Bi-156tg.js";import"./check-Dg74OEmH.js";import"./DirectionProvider-Uefk-SfB.js";import"./chevron-up-Bzt8Ao9G.js";import"./SelectSeparator-DUDPpwyW.js";import"./ListboxSeparator-CkHTWlBz.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DyTO4puS.js";import"./getPseudoElementBounds-DlrYHAH5.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CYsPA1D6.js";import"./CompositeList-DEkK2kMp.js";import"./useCompositeListItem-DgMvfa-a.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CfeHSPGT.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
