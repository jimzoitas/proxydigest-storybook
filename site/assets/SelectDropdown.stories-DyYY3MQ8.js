import{j as m,r as d}from"./iframe-C1Uw95A1.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-H1oUAQtF.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CYxkjfbK.js";import"./index-5uKgLwjo.js";import"./index-tgteNIpd.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BDzGHzrn.js";import"./overlay-events-CaWj3Dzw.js";import"./multi-search-select-CYrHqBje.js";import"./field-presentation-4IXZOhKN.js";import"./numeric-defaults-Cin2B-GS.js";import"./command-parts-BON8uNGz.js";import"./slot-BP4vkAEF.js";import"./useRender-9fAATvTv.js";import"./useRenderElement-BOUFbijY.js";import"./Input-BsMvpyeA.js";import"./useIsoLayoutEffect-DrDra11v.js";import"./useTimeout-X1k4Gz3G.js";import"./useOnMount-DED4UvvB.js";import"./useSetFieldFocused-DmUMuBtn.js";import"./useBaseUiId-BuWQ5Vuy.js";import"./reason-parts-Da4ugyFp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B4564Drt.js";import"./search-loB0_jHg.js";import"./createLucideIcon-Behdp28i.js";import"./popover-rBeuXEcR.js";/* empty css                 */import"./overlay-anchored-CEsx9h81.js";import"./TooltipProvider-D120D7IM.js";import"./ReactStore-dJDRFHGX.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D1xJF7LW.js";import"./with-selector-fInYX0zH.js";import"./FloatingRootStore-B-qBMgBz.js";import"./useOpenChangeComplete-DprqEofd.js";import"./useAnimationFrame-DjtJ4hrV.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-AQJM7ORl.js";import"./store-BlZp5kJd.js";import"./useValueAsRef-5KZFP1tu.js";import"./safePolygon-2RqHnO7V.js";import"./useFocus-DUI3qUGN.js";import"./usePopupHandleStore-ChY8HIIl.js";import"./FloatingPortalLite-CFdDWx0K.js";import"./usePositioner-D_b19J2T.js";import"./DirectionContext-D6dMjFm_.js";/* empty css                            */import"./PopoverPopup-CeNBkEf9.js";import"./useButton-BXGsF3da.js";import"./useTriggerFocusGuards-CUgCoOhb.js";import"./useOpenInteractionType-9C5GqBLe.js";import"./inertValue-DVYPDurk.js";import"./useTriggerSwitchTransition-CUVNWQcf.js";import"./useAnchoredPopupScrollLock-DkAJP2Bf.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Bs73zPdF.js";import"./PreviewCardPopup-Bnpw_e4b.js";import"./use-group-length-BPdGTRAY.js";import"./ProxyLoader-DsPz_XyL.js";import"./useTranslation-5OK_vfrg.js";import"./Typography-C4_sZ7c1.js";import"./tooltip-aiHuCi2_.js";import"./x-Cx08cQLX.js";import"./chevron-down-B99tFxzd.js";import"./check-Ce7k_zFk.js";import"./DirectionProvider-5rAio-8V.js";import"./chevron-up-Ck4Hjgak.js";import"./SelectSeparator-Xg4pnoqE.js";import"./ListboxSeparator-BXF2SJVz.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-B3qBPoFO.js";import"./getPseudoElementBounds-BrWefNlj.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-C-_OPSMq.js";import"./CompositeList-BPlJJpHB.js";import"./useCompositeListItem-CywxFNcW.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-JB0zlFLo.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
