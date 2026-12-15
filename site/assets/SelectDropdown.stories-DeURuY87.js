import{j as m,r as d}from"./iframe-fGB-zvpx.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-Rwck8RGg.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BeWgkQRb.js";import"./index-b50tLOK9.js";import"./index-ISsngAd-.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CHiwiQke.js";import"./overlay-events-CfEv_0a6.js";import"./multi-search-select-CxWucSF-.js";import"./field-presentation-BhZ9zU7S.js";import"./numeric-defaults-C8oNDY07.js";import"./command-parts-BuPxJDby.js";import"./slot-CHJTvB54.js";import"./useRender-BnkXIJki.js";import"./useRenderElement-CdGnls0R.js";import"./Input-CdSPX7uY.js";import"./useIsoLayoutEffect-7FqOw3na.js";import"./useTimeout-DiKvOeoz.js";import"./useOnMount-DOGDA9mL.js";import"./useSetFieldFocused-BZ0ddEmx.js";import"./useBaseUiId-DO3Ko0t0.js";import"./reason-parts-CmOINPiW.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BkQpcsRk.js";import"./search-txrR5M7O.js";import"./createLucideIcon-Dw-3MeJl.js";import"./popover-4w86Qqpo.js";/* empty css                 */import"./overlay-anchored-DhzWt9uS.js";import"./TooltipProvider-Bno8PfHx.js";import"./ReactStore-BHgUDUxV.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BAi_nTiy.js";import"./with-selector-Cxyy9U-a.js";import"./FloatingRootStore-ByuUm0qB.js";import"./useOpenChangeComplete-DRcXiP2t.js";import"./useAnimationFrame-qfMpzzIi.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-D2HGVIf0.js";import"./store-DyQPcUcX.js";import"./useValueAsRef-CcVC5gYQ.js";import"./safePolygon-DjsTR0Er.js";import"./useFocus-Bkq_s6j5.js";import"./usePopupHandleStore-5tlFx43W.js";import"./FloatingPortalLite-teBaMVlI.js";import"./usePositioner-D0---_eA.js";import"./DirectionContext-AQHfue0C.js";/* empty css                            */import"./PopoverPopup-Dfgniih9.js";import"./useButton-BvMrkGKj.js";import"./useTriggerFocusGuards-ldflM93s.js";import"./useOpenInteractionType-Dz3azjmE.js";import"./inertValue-cFTePzoF.js";import"./useTriggerSwitchTransition-Cok1XpS2.js";import"./useAnchoredPopupScrollLock-VY8vASk1.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-ZWHe_QFf.js";import"./PreviewCardPopup-BqMKVkuQ.js";import"./use-group-length-C8UvTkxS.js";import"./ProxyLoader-DYGsbkbG.js";import"./useTranslation-C7Fq8AaE.js";import"./Typography-DeVDba_8.js";import"./tooltip-CGHrK0ce.js";import"./x-DYtz6Ltq.js";import"./chevron-down-IxshVdp-.js";import"./check-BGrlKTXE.js";import"./DirectionProvider-BRohLrgc.js";import"./chevron-up-Cg-W6O4j.js";import"./SelectSeparator-Bl887YK-.js";import"./ListboxSeparator-DAl11ge8.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BY21fgyj.js";import"./getPseudoElementBounds-7K6U3In8.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DQ4gjAtU.js";import"./CompositeList-BXqsdmby.js";import"./useCompositeListItem-AVeLf3fH.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-BqAurxZ1.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
