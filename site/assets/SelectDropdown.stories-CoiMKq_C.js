import{j as m,r as d}from"./iframe-CWT8Fsp-.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-B52-RV4E.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-Dh1QF_Hp.js";import"./index-DgmKe9t2.js";import"./index-CWXQirQB.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CdD33pwj.js";import"./overlay-events-C2v5YSm2.js";import"./multi-search-select-Da11ijvs.js";import"./field-presentation-DcgQTtcA.js";import"./numeric-defaults-Da8AK_45.js";import"./command-parts-CmAUwiVh.js";import"./slot-BEEJjsKr.js";import"./useRender-DtjCEldY.js";import"./useRenderElement-C-4xE0Tj.js";import"./Input-CWzu3Ove.js";import"./useIsoLayoutEffect-VsLsfPk5.js";import"./useTimeout-MgtvuwX8.js";import"./useOnMount-4Fe3eXBu.js";import"./useSetFieldFocused-Dh1Mk4bI.js";import"./useBaseUiId-CO02bo3d.js";import"./reason-parts-CWbMNCow.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-VsjMvpcE.js";import"./search-DYdXk0cQ.js";import"./createLucideIcon-C4HzpD4h.js";import"./popover-_GQ-dtL3.js";/* empty css                 */import"./overlay-anchored-Cd4lOIM_.js";import"./TooltipProvider-DUvlrGN9.js";import"./ReactStore-ynz4KxX4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BIpmqs2k.js";import"./with-selector-BIjRgZQ-.js";import"./FloatingRootStore-gQjdyyuN.js";import"./useOpenChangeComplete-VHPLWzMe.js";import"./useAnimationFrame-DQkhMjpF.js";import"./useTransitionStatus-BGHBi9tQ.js";import"./store-nevYmwNe.js";import"./useValueAsRef-DDcj5vKZ.js";import"./safePolygon-FcpdVg_Z.js";import"./useFocus-CigDy9W_.js";import"./usePopupHandleStore-Cgamlkr_.js";import"./FloatingPortalLite-C_hCUef9.js";import"./usePositioner-B_5HIfZd.js";import"./DirectionContext-D4Bhp0so.js";/* empty css                            */import"./PopoverPopup-D03DnROs.js";import"./useButton-GmnsL-s4.js";import"./useTriggerFocusGuards-BT5PwDdb.js";import"./useOpenInteractionType-5-ghL4X7.js";import"./inertValue-K5M7N8sp.js";import"./useTriggerSwitchTransition-DoLxlsVc.js";import"./useAnchoredPopupScrollLock-B9HpiL2C.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DcQBLkj3.js";import"./PreviewCardPopup-DSYZCEUI.js";import"./use-group-length-6pW5wUX0.js";import"./ProxyLoader-DdQZTT61.js";import"./useTranslation-CnIGzZmF.js";import"./Typography-DU0KqrRJ.js";import"./tooltip-BA6J54Cn.js";import"./x-DAm-tIxv.js";import"./chevron-down-BizF1Cs9.js";import"./check-DdJnLVrJ.js";import"./DirectionProvider-CDpB6nlf.js";import"./chevron-up-DkqSnDIu.js";import"./SelectSeparator-CWfeNfDA.js";import"./ListboxSeparator-BxhHug_r.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BnQv_GHH.js";import"./getPseudoElementBounds-CEbmCSwe.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-ZOF7ZzXg.js";import"./CompositeList-losIYe83.js";import"./useCompositeListItem-DWGyajHe.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-uY30UeVu.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
