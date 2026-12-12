import{j as m,r as d}from"./iframe-C0FoCR23.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-3pmhk5tT.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-QaxyPsht.js";import"./index-tTU760mz.js";import"./index-BPI728ZT.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BUaBVQi6.js";import"./overlay-events-IRfI-WCh.js";import"./multi-search-select-CtN1PZb2.js";import"./field-presentation-DU98w2y4.js";import"./numeric-defaults-RYMSUR0g.js";import"./command-parts-DybNW01Y.js";import"./slot-qEagNQNu.js";import"./useRender-CHekLByJ.js";import"./useRenderElement-LdMBvxG8.js";import"./Input-CB5zzjEF.js";import"./useIsoLayoutEffect-9Cz8U2Jd.js";import"./useTimeout-f5oL63Jw.js";import"./useOnMount-CjDUf5-J.js";import"./useSetFieldFocused-DPP5jq6G.js";import"./useBaseUiId-rxctyMXS.js";import"./reason-parts-i4KFnwWP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DCuN7M9F.js";import"./search-DxCY78fT.js";import"./createLucideIcon-BP6UKf71.js";import"./popover-BD4IM8WC.js";/* empty css                 */import"./overlay-anchored-vvuTOg2T.js";import"./TooltipProvider-ojRlM9Jc.js";import"./ReactStore-C0Bt12Mg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D6ZIvLhH.js";import"./with-selector-CRj0LiTC.js";import"./FloatingRootStore-D6L7QTWB.js";import"./useOpenChangeComplete-tTqqSdGP.js";import"./useAnimationFrame-DckN7Ta8.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-ChjcFEAw.js";import"./store-DWB34Ue3.js";import"./useValueAsRef-BZPVKsRP.js";import"./safePolygon-OefaWxfa.js";import"./useFocus-Tw_aDOyg.js";import"./usePopupHandleStore-DSxjXeZP.js";import"./FloatingPortalLite-DGZvxhR_.js";import"./usePositioner-fwCiRTTv.js";import"./DirectionContext-ZGFRAgLY.js";/* empty css                            */import"./PopoverPopup-MKl54pH4.js";import"./useButton-B8ldOkwA.js";import"./useTriggerFocusGuards-0mqDESPO.js";import"./useOpenInteractionType-CVIWsn84.js";import"./inertValue-BNwmayEt.js";import"./useTriggerSwitchTransition-Bd2D0eGd.js";import"./useAnchoredPopupScrollLock-DuNs-rIv.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C3P40KXp.js";import"./PreviewCardPopup-AkOXIcyn.js";import"./use-group-length-_PFebIDN.js";import"./ProxyLoader-BhObwAsx.js";import"./useTranslation-C0DSir4d.js";import"./Typography-C5NXKEjp.js";import"./tooltip-8VSpfvKf.js";import"./x-CZxCILb6.js";import"./chevron-down-C7kpSwJp.js";import"./check-C6awMkdt.js";import"./DirectionProvider-C44YbXqe.js";import"./chevron-up-CwDGy9AL.js";import"./SelectSeparator-DSyaR_ml.js";import"./ListboxSeparator-BS3xgoTK.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DIziqihj.js";import"./getPseudoElementBounds-CGNswzXg.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-eceANoXl.js";import"./CompositeList-BbPzFpdR.js";import"./useCompositeListItem-COcl45DI.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DksbFtR4.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    options: []
  }
}`,...p.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};const oo=["Playground","Selected","Disabled","PlainOptions","EmptyOptions","ChooseOption"];export{s as ChooseOption,a as Disabled,p as EmptyOptions,n as PlainOptions,r as Playground,i as Selected,oo as __namedExportsOrder,eo as default};
