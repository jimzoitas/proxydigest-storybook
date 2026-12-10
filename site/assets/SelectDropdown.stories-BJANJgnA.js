import{j as m,r as d}from"./iframe-D52HIzNA.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BB03PhAc.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-Oy7LfFmC.js";import"./index-UBGslRZB.js";import"./index-C4sQyWl-.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CsrearLv.js";import"./overlay-events-BlWWV7jY.js";import"./multi-search-select-DkFbzc76.js";import"./field-presentation-C7OnC9n4.js";import"./numeric-defaults-CmUSL4q5.js";import"./command-parts-JjIolPTL.js";import"./slot-C5X5g4bu.js";import"./useRender-BznO1try.js";import"./useRenderElement-3P22fAui.js";import"./Input-BD0RLyQL.js";import"./useIsoLayoutEffect-A2kRieax.js";import"./useTimeout-BpXq7kct.js";import"./useOnMount-rNbKPzy4.js";import"./useLabelableId-gVeLlRqS.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BK4dNp5-.js";import"./reason-parts-BNGTHD7g.js";import"./useValueChanged-BdHyllZK.js";import"./search-DYT1kiXN.js";import"./createLucideIcon-5wMADCNS.js";import"./popover-BHOGpUgZ.js";/* empty css                 */import"./overlay-anchored-Bs34pb1Z.js";import"./TooltipProvider-XEd42Q9R.js";import"./ReactStore-CGFEybf3.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BC_cRVGU.js";import"./with-selector-C7sZOiS8.js";import"./FloatingRootStore-C6OqcoIE.js";import"./useOpenChangeComplete-k0Aat7aG.js";import"./useAnimationFrame-CZqsNbwH.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DcFHpfdx.js";import"./store-DPSiH-yg.js";import"./useValueAsRef-DF-bMjg5.js";import"./safePolygon-BQYilgtJ.js";import"./useFocus-D1DV0HPM.js";import"./usePopupHandleStore-lKBAt78W.js";import"./FloatingPortalLite-DWDg53cc.js";import"./usePositioner-ChNBaPSy.js";import"./DirectionContext-DslVTnxo.js";/* empty css                            */import"./PopoverPopup-Cre_jtzB.js";import"./useButton-SXOSi1lZ.js";import"./useTriggerFocusGuards-13AOvvkg.js";import"./useOpenInteractionType-mAH4Dv7C.js";import"./inertValue-B5_nbqQ5.js";import"./useTriggerSwitchTransition-LkCmisKy.js";import"./useAnchoredPopupScrollLock-CN_cBgHJ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DLugN4tM.js";import"./PreviewCardPopup-BvpX80ln.js";import"./use-group-length--kbu4hGF.js";import"./ProxyLoader-XJPzfU-U.js";import"./useTranslation-DUZATo2i.js";import"./Typography-D449g2Wp.js";import"./tooltip-gsx1-sDp.js";import"./x-Y2ithLdF.js";import"./chevron-down-DmGc2whG.js";import"./check-Vv99jh2x.js";import"./DirectionProvider-C1uBkuKa.js";import"./chevron-up-BiFdHVhi.js";import"./SelectSeparator-Br_ytPla.js";import"./ListboxSeparator-eENfp-kt.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DspEBZEO.js";import"./getPseudoElementBounds-CPph7EZ_.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BiQ5C132.js";import"./CompositeList-CgOzfJkF.js";import"./useCompositeListItem-DeeRpk8L.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CJzDozMG.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
