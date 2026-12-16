import{j as m,r as d}from"./iframe-CS3kSfm4.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-CbD3r1zA.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-Cm8d3Dra.js";import"./index-9EZoFpgR.js";import"./index-_S8MUjfu.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-D7qoyL_c.js";import"./overlay-events-CSO3FRi6.js";import"./multi-search-select-DEYP1llt.js";import"./field-presentation-DWdNWV2V.js";import"./numeric-defaults-Vreoz46H.js";import"./command-parts-yS78lfEY.js";import"./slot-Cd-cLtZu.js";import"./useRender-Dq9xfSSj.js";import"./useRenderElement-9gsvmruX.js";import"./Input-Ba_E1r1_.js";import"./useIsoLayoutEffect-BxyFeXel.js";import"./useTimeout-Ctqf9_Zz.js";import"./useOnMount-CxZ_zbKU.js";import"./useSetFieldFocused-DeZBMq1-.js";import"./useBaseUiId-GI3z-vzD.js";import"./reason-parts-BmLHy4pd.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-ebpmlmrM.js";import"./search-iUHvMgzs.js";import"./createLucideIcon-BkL0hUNu.js";import"./popover-zfksCVww.js";/* empty css                 */import"./overlay-anchored-DyyWbOPv.js";import"./TooltipProvider-CS-3e1d1.js";import"./ReactStore-ptmNBKyU.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Dnk8TNoh.js";import"./with-selector-BPtE8txf.js";import"./FloatingRootStore-Cig8HuzD.js";import"./useOpenChangeComplete-XPl8W6Kt.js";import"./useAnimationFrame-D2iwu7vL.js";import"./useTransitionStatus--zUaM00B.js";import"./store-CoeZZcVH.js";import"./useValueAsRef-D4chax2g.js";import"./safePolygon-Ckjulq_G.js";import"./useFocus-DNougcQA.js";import"./usePopupHandleStore-C1p3y1cE.js";import"./FloatingPortalLite-sjtz-LV5.js";import"./usePositioner-CwHUaWLd.js";import"./DirectionContext-D40uWz50.js";/* empty css                            */import"./PopoverPopup-B3OteTKc.js";import"./useButton-YFNugRXZ.js";import"./useTriggerFocusGuards-CL0daRWy.js";import"./useOpenInteractionType-BLvY8nYy.js";import"./inertValue-D5e2zPU-.js";import"./useTriggerSwitchTransition-BncI4-2Q.js";import"./useAnchoredPopupScrollLock-blMh5-qA.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Ccjs9Nvu.js";import"./PreviewCardPopup-COWpZ-IT.js";import"./use-group-length-C4yz3Iw7.js";import"./ProxyLoader-C2e2moZz.js";import"./useTranslation-DhwjXgYw.js";import"./Typography-D10fRI7e.js";import"./tooltip-C_IZ1Uph.js";import"./x-UEjtzJwO.js";import"./chevron-down-BZr1e4RO.js";import"./check-CXtEHDRh.js";import"./DirectionProvider-BGNfPi3-.js";import"./chevron-up-CADtgh1x.js";import"./SelectSeparator-Ba1s82GW.js";import"./ListboxSeparator-CZNVDXpZ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BwYzAGV1.js";import"./getPseudoElementBounds-rgYURuuG.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-u-XekpNt.js";import"./CompositeList-CxyW8QXU.js";import"./useCompositeListItem-qhgxsH18.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-DzVVK5ER.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
