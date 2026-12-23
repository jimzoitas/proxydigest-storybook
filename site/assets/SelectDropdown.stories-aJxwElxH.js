import{j as m,r as d}from"./iframe-D7ecLITh.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-BfY6X4Bv.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CxnMoCaQ.js";import"./index-HZJ1lKLR.js";import"./index-CA8a-HDo.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CFWs_7pj.js";import"./overlay-events-C-Rd-Jqs.js";import"./multi-search-select-JZ8Bkf_1.js";import"./field-presentation-C9fCkQcb.js";import"./numeric-defaults-Da8AK_45.js";import"./command-parts-BThBEVmf.js";import"./slot-Ci8D48Q5.js";import"./useRender-BZL4CTuo.js";import"./useRenderElement-COqxEoAy.js";import"./Input-nf_xCDMi.js";import"./useIsoLayoutEffect-pwCGSsOl.js";import"./useTimeout-Dq9HftfN.js";import"./useOnMount-CcLGciUo.js";import"./useSetFieldFocused-KS-0np9d.js";import"./useBaseUiId-D-slDWIh.js";import"./reason-parts-CsFx4ohV.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-OFY3pa5G.js";import"./search-YstkZeUo.js";import"./createLucideIcon-DA5lIqZ3.js";import"./popover-Do083wvr.js";/* empty css                 */import"./overlay-anchored-CLLAL9SY.js";import"./TooltipProvider-CWfLPgti.js";import"./ReactStore-BQ0XEPwH.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D8Znl3ct.js";import"./with-selector-DNWrYQQx.js";import"./FloatingRootStore-CnbWzaiy.js";import"./useOpenChangeComplete-TnWe1FSH.js";import"./useAnimationFrame-B-M0PJfd.js";import"./useTransitionStatus-BofVJ6XF.js";import"./store-D-zqDfcA.js";import"./useValueAsRef-DWyCF8tY.js";import"./safePolygon-aIh6xfKH.js";import"./useFocus-EQY2KGGp.js";import"./usePopupHandleStore-BLPsp8lS.js";import"./FloatingPortalLite-DKTMJOe4.js";import"./usePositioner-BS3FXfxb.js";import"./DirectionContext-LABnY9jb.js";/* empty css                            */import"./PopoverPopup-CRt0gqSN.js";import"./useButton-CRZ_FgHV.js";import"./useTriggerFocusGuards-zzyteOEF.js";import"./useOpenInteractionType-BpFlbutO.js";import"./inertValue-BIqI39ot.js";import"./useTriggerSwitchTransition-B6yj-HC3.js";import"./useAnchoredPopupScrollLock-CqQsNn6L.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BnxHT6_I.js";import"./PreviewCardPopup-DG3CVvsf.js";import"./use-group-length-Hha8zmSx.js";import"./ProxyLoader-BIt_wdtC.js";import"./useTranslation-CRrBosxp.js";import"./Typography-B8UHHXKD.js";import"./tooltip-RS66i194.js";import"./x-C8RIeHXC.js";import"./chevron-down-tc1sEIjr.js";import"./check-CqCtNlm4.js";import"./DirectionProvider-Dif5jwT-.js";import"./chevron-up-CiZZn8hn.js";import"./SelectSeparator-BLttE5VK.js";import"./ListboxSeparator-BRm2lIhe.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-jYx4KNm_.js";import"./getPseudoElementBounds-ClJMMQhi.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DOTZ5cvY.js";import"./CompositeList-BVWJ3pvN.js";import"./useCompositeListItem-CL2HwsE4.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-Cd4yMy-w.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
