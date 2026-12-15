import{j as m,r as d}from"./iframe-Dy0HJEfK.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-C3b2uUDA.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CzZ7gUWZ.js";import"./index-t8yarmUK.js";import"./index-COZFvgRz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DDU8MfJP.js";import"./overlay-events-BrH1c_i9.js";import"./multi-search-select-D9vjvimY.js";import"./field-presentation-BUe_7Avm.js";import"./numeric-defaults-Cin2B-GS.js";import"./command-parts-oTwwik_I.js";import"./slot-BkrVtX9R.js";import"./useRender-Dp2HFBDv.js";import"./useRenderElement-B0MWwh5Y.js";import"./Input-DLKfDMsp.js";import"./useIsoLayoutEffect-D04SNEy9.js";import"./useTimeout-DsX1w8tw.js";import"./useOnMount-DuQyQp5Q.js";import"./useSetFieldFocused-DDQ9_vCV.js";import"./useBaseUiId-D29YLuz9.js";import"./reason-parts-ClNXJpRT.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-D2jE_97s.js";import"./search-BJjN5tVL.js";import"./createLucideIcon-BdSMfhIF.js";import"./popover-C4PoEO4r.js";/* empty css                 */import"./overlay-anchored-CY3a1TQF.js";import"./TooltipProvider-BfEqdejl.js";import"./ReactStore-DETg7Riq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DWk8koQ4.js";import"./with-selector-DthGAVoj.js";import"./FloatingRootStore-DGfnr8vB.js";import"./useOpenChangeComplete-CFy-A2Jf.js";import"./useAnimationFrame-C8y0bZVs.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DPT6hmZ8.js";import"./store-BhFhvF61.js";import"./useValueAsRef-CsaJrdyT.js";import"./safePolygon-Bsae66-r.js";import"./useFocus-DXHG88Kp.js";import"./usePopupHandleStore-BmwKwgXs.js";import"./FloatingPortalLite-Cix6Rrpj.js";import"./usePositioner-Bnuqqu42.js";import"./DirectionContext-DBQ4fUTE.js";/* empty css                            */import"./PopoverPopup-Cw1CIkMC.js";import"./useButton-CLHA4EzI.js";import"./useTriggerFocusGuards-Dc-8dlNY.js";import"./useOpenInteractionType-FMfe129J.js";import"./inertValue-J4x5TwRb.js";import"./useTriggerSwitchTransition-CY4YOdfe.js";import"./useAnchoredPopupScrollLock-BgUWTsI2.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C-pyS153.js";import"./PreviewCardPopup-CfJXVwyq.js";import"./use-group-length-CGP5YPBf.js";import"./ProxyLoader-q89jCvKc.js";import"./useTranslation-BNIfAXyl.js";import"./Typography-DFI6U7o5.js";import"./tooltip-DVBQkWqh.js";import"./x-Bdh701he.js";import"./chevron-down-Djpa4UD-.js";import"./check-mFs9e010.js";import"./DirectionProvider-DvUyQdtI.js";import"./chevron-up-B6V0YUfV.js";import"./SelectSeparator-C3-Q3qbK.js";import"./ListboxSeparator-B_3jAz6V.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-B1HwtzTe.js";import"./getPseudoElementBounds-ln4cc58h.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-EtnEeqVG.js";import"./CompositeList-BQqAutJI.js";import"./useCompositeListItem-BFfgZxXN.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-CHmeOblZ.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
