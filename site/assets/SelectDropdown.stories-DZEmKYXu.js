import{j as m,r as d}from"./iframe-Do6wR9px.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BwfvORRx.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-BohUNDLk.js";import"./index-5uq8aM0c.js";import"./index-CwveWABQ.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-ChKN7ypB.js";import"./overlay-events-B0Ip21jA.js";import"./multi-search-select-CoXaLEVo.js";import"./field-presentation-DHaVELFd.js";import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-DMBFj0ld.js";import"./slot-BGq2uubj.js";import"./useRender-BJ-7AyyC.js";import"./useRenderElement-DuwmxAOI.js";import"./Input-1ycRmz-i.js";import"./useIsoLayoutEffect-BlxX8FXE.js";import"./useTimeout-DqwDp3JN.js";import"./useOnMount-C09pZT3V.js";import"./useSetFieldFocused-BhXbTbDz.js";import"./useBaseUiId-CvthjnWY.js";import"./reason-parts-Cj-xqvic.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-klhZQKXS.js";import"./search-DtPOgnqp.js";import"./createLucideIcon-D9t0PjYw.js";import"./popover-CrG8hWAz.js";/* empty css                 */import"./overlay-anchored-Cg1x-CFE.js";import"./TooltipProvider-BB1A1XrZ.js";import"./ReactStore-C0jyCGU_.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DJA63h5F.js";import"./with-selector-DcOvkI7q.js";import"./FloatingRootStore-BwTkfi12.js";import"./useOpenChangeComplete-D8yBsJiY.js";import"./useAnimationFrame-C6dyqjbi.js";import"./useTransitionStatus-Bb1SU8Ep.js";import"./store-vwyBCppj.js";import"./useValueAsRef-BtgWDiKF.js";import"./safePolygon-DBsEEcPD.js";import"./useFocus-2db_ntNK.js";import"./usePopupHandleStore-BbUYRJWO.js";import"./FloatingPortalLite-Bs9zxX_7.js";import"./usePositioner-C4jytKRQ.js";import"./DirectionContext-CtASsVIb.js";/* empty css                            */import"./PopoverPopup-BxOJDVkE.js";import"./useButton-D1zZzXhi.js";import"./useTriggerFocusGuards-CkcY15QX.js";import"./useOpenInteractionType-BfSMlkJk.js";import"./inertValue-DdZ7nkyu.js";import"./useTriggerSwitchTransition-GBNm7M6c.js";import"./useAnchoredPopupScrollLock-CUbK0Z-v.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-9aRbrtte.js";import"./PreviewCardPopup-DSGBYY5n.js";import"./use-group-length-9_XhDpVK.js";import"./ProxyLoader-D2b4zeES.js";import"./useTranslation-CTEWgD5H.js";import"./Typography-D8nObJ29.js";import"./tooltip-Yvx4nQIj.js";import"./x-DuXyqQvU.js";import"./chevron-down-CE6-yUrd.js";import"./check-BAtlRCo1.js";import"./DirectionProvider-CB4y7g7D.js";import"./chevron-up-CFAg55rD.js";import"./SelectSeparator-DqjgYgii.js";import"./ListboxSeparator-DAoZjNyV.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-u83PrBwA.js";import"./getPseudoElementBounds-Ca3bThBo.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-g__T3K_N.js";import"./CompositeList-DPNNWsqS.js";import"./useCompositeListItem-DG8tJFke.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-C6ZTjYFF.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
