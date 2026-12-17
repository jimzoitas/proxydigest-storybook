import{j as m,r as d}from"./iframe-BcOYpcWY.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-CXXs-3CH.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CgzGV5WJ.js";import"./index-BwTSj64y.js";import"./index-BWR1lI4J.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BwoufSKi.js";import"./overlay-events-C1DNGaNS.js";import"./multi-search-select-DEBv5bR6.js";import"./field-presentation-BisUi46R.js";import"./numeric-defaults-C4vUe1JI.js";import"./command-parts-B5_Qcx3G.js";import"./slot-BAbJCgMN.js";import"./useRender-B_pNanPG.js";import"./useRenderElement-DyMwniRW.js";import"./Input-S7Soqdfo.js";import"./useIsoLayoutEffect-BZQ-c3vJ.js";import"./useTimeout-8I7vJMK6.js";import"./useOnMount-DkTDPH5D.js";import"./useSetFieldFocused-C--XwkyH.js";import"./useBaseUiId-DGXb0Vn4.js";import"./reason-parts-Dvg5ymzG.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-EyebiAzX.js";import"./search-j5xeUIDf.js";import"./createLucideIcon-oqhuIa7W.js";import"./popover-DDvp-aAV.js";/* empty css                 */import"./overlay-anchored-C_3KL4WT.js";import"./TooltipProvider-C9aMKk2c.js";import"./ReactStore-Csl9-1MM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Bnar46uV.js";import"./with-selector-BZvk9BQk.js";import"./FloatingRootStore-Dd55KYar.js";import"./useOpenChangeComplete-CGuSsvzL.js";import"./useAnimationFrame-2IxUcZnP.js";import"./useTransitionStatus-BWwT8Lu0.js";import"./store-CUQHF11P.js";import"./useValueAsRef-CP3rzHTb.js";import"./safePolygon-ChhNc8au.js";import"./useFocus-BPCOkfeE.js";import"./usePopupHandleStore-B9fPA1iS.js";import"./FloatingPortalLite-Bn3bjLaF.js";import"./usePositioner-CabYmxpa.js";import"./DirectionContext-DZu-9df0.js";/* empty css                            */import"./PopoverPopup-BcZbu5_e.js";import"./useButton-3Uf1TgzP.js";import"./useTriggerFocusGuards-BxoGgs-p.js";import"./useOpenInteractionType-CB0BylrP.js";import"./inertValue-CkLEgfZU.js";import"./useTriggerSwitchTransition-Dwo1C9-W.js";import"./useAnchoredPopupScrollLock-BNk1e07L.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CPqUn6qk.js";import"./PreviewCardPopup-QQ4ed6ak.js";import"./use-group-length-CtuMnqDx.js";import"./ProxyLoader-CdXp1dAL.js";import"./useTranslation-CGgwn7Px.js";import"./Typography-Ck6k3G41.js";import"./tooltip-NDuPnaDe.js";import"./x-Cvz84nDN.js";import"./chevron-down-DnpFw_2s.js";import"./check-tLvhnelE.js";import"./DirectionProvider-MQWGLIGY.js";import"./chevron-up-CZMw7LmQ.js";import"./SelectSeparator-ow85SinS.js";import"./ListboxSeparator-DvonQSMv.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BI4SCaje.js";import"./getPseudoElementBounds-CulU_aIe.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-l6heBnMB.js";import"./CompositeList-MLxddMaW.js";import"./useCompositeListItem-CuTiWwBv.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-C84yF0AP.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
