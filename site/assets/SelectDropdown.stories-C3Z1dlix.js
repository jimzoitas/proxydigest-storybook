import{j as m,r as d}from"./iframe-K1R4CZVx.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-Z_ka54LP.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CjZXatzH.js";import"./index-CT-DsFpN.js";import"./index-BoTPHO1j.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-NJQ5qqy2.js";import"./overlay-events-DFs8v9tP.js";import"./multi-search-select-wONYtI8t.js";import"./field-presentation-B3OAdzBH.js";import"./numeric-defaults-Da8AK_45.js";import"./command-parts-B6zbVntU.js";import"./slot-JIvDKbzA.js";import"./useRender-D6xiNMxE.js";import"./useRenderElement-BopUc8DD.js";import"./Input-DDPGtl8Y.js";import"./useIsoLayoutEffect-Ui0tavza.js";import"./useTimeout-BP4C7i29.js";import"./useOnMount-BUqiGc4H.js";import"./useSetFieldFocused-CjlYDFNE.js";import"./useBaseUiId-D75qQ82V.js";import"./reason-parts-D8LWbB_E.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BcrdzY64.js";import"./search-BJLFySwG.js";import"./createLucideIcon-DRdgpoQP.js";import"./popover-Cx4CUNJ6.js";/* empty css                 */import"./overlay-anchored-Rfux7jdZ.js";import"./TooltipProvider-BkWTmBDB.js";import"./ReactStore-s7IYDL4T.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B1o38HnF.js";import"./with-selector-DoKHu1VW.js";import"./FloatingRootStore-BO5FXFvi.js";import"./useOpenChangeComplete-C4KXyQrK.js";import"./useAnimationFrame-D2IQmd1c.js";import"./useTransitionStatus-DRYyZ2Ur.js";import"./store-DmcBanQr.js";import"./useValueAsRef-Dxr83XH1.js";import"./safePolygon-BskZebMG.js";import"./useFocus-kfjoOp4B.js";import"./usePopupHandleStore-BwcIJwNQ.js";import"./FloatingPortalLite-CnjvBG62.js";import"./usePositioner-CzVWhKvX.js";import"./DirectionContext-DqzhWl7E.js";/* empty css                            */import"./PopoverPopup-BdwOkUbG.js";import"./useButton-BPGCWeRx.js";import"./useTriggerFocusGuards-D3iYFLqb.js";import"./useOpenInteractionType-B0GAi7Zl.js";import"./inertValue-3rF6Ztgn.js";import"./useTriggerSwitchTransition-Q_8cg3Lr.js";import"./useAnchoredPopupScrollLock-Dy5AfkCK.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CTI7WWQ1.js";import"./PreviewCardPopup-dinPpaHl.js";import"./use-group-length-6QHbYk1r.js";import"./ProxyLoader-C6S42x07.js";import"./useTranslation-C7A0Txgo.js";import"./Typography-C3cS7yWr.js";import"./tooltip-lfFEhDCz.js";import"./x-zBVZhFMx.js";import"./chevron-down-BJ-pexiZ.js";import"./check-DI-BZSO8.js";import"./DirectionProvider-hqbMp0gP.js";import"./chevron-up-BewVb0lP.js";import"./SelectSeparator-isLpFWbW.js";import"./ListboxSeparator-DrCGZ3bg.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-0FZp_6kT.js";import"./getPseudoElementBounds-N28VFh8U.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-CNpiXIOI.js";import"./CompositeList-DW5fDfls.js";import"./useCompositeListItem-DConrr6K.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CvEHEEx4.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
